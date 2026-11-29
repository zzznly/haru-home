#!/usr/bin/env bash
# 서버에서 실행된다: ./deploy.sh <새 이미지 태그>
# 새 태그로 올리고, 헬스체크가 실패하면 직전 태그로 되돌린다.
set -euo pipefail

cd "$(dirname "$0")"
NEW_TAG="$1"
TAG_FILE=.app_tag
PREV_TAG="$(cat "$TAG_FILE" 2>/dev/null || true)"
COMPOSE="docker compose -f docker-compose.prod.yml --env-file .env"

up() {
  APP_TAG="$1" $COMPOSE pull app
  APP_TAG="$1" $COMPOSE up -d
}

healthy() {
  for _ in $(seq 1 30); do
    if curl -fsS http://127.0.0.1:8080/actuator/health | grep -q '"status":"UP"'; then
      return 0
    fi
    sleep 3
  done
  return 1
}

up "$NEW_TAG"
if healthy; then
  echo "$NEW_TAG" > "$TAG_FILE"
  curl -fsS http://127.0.0.1:8080/actuator/info; echo
  docker image prune -f > /dev/null
  exit 0
fi

echo "헬스체크 실패: $NEW_TAG" >&2
APP_TAG="$NEW_TAG" $COMPOSE logs --tail 80 app >&2 || true
if [ -n "$PREV_TAG" ]; then
  echo "이전 태그로 되돌린다: $PREV_TAG" >&2
  up "$PREV_TAG"
fi
exit 1
