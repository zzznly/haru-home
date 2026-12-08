# HaruHome

가족의 할 일과 집 정보를 한곳에 모으고, 누가 얼마나 했는지 보여 주는 앱.
앱을 열면 채팅이 나오고, 할 일 추가와 조회, 기록 검색을 비서 '하루'에게 말로 한다.

- `server/` — Python · FastAPI · SQLAlchemy · Alembic · PostgreSQL + pgvector
- `app/` — React Native (Expo) · TypeScript
- `infra/` — Docker Compose, Caddy 설정
- `docs/` — ERD, 설계 결정(ADR)

## 로컬 실행

준비물: Docker, [uv](https://docs.astral.sh/uv/), Node 24.

```bash
make up        # Postgres 실행
make server    # 마이그레이션 적용 후 서버 실행 (http://localhost:8090, API 문서는 /docs)
make app       # 앱 실행 (Expo)
```

## 버전 (프로젝트 생성 시점에 고정)

| 영역 | 버전 |
| --- | --- |
| Python | 3.15 (`server/.python-version`) |
| uv | 0.13.12 |
| FastAPI | 0.165 |
| SQLAlchemy · Alembic | 2.1 · 1.20 |
| PostgreSQL | 16 + pgvector (`pgvector/pgvector:pg16`) |
| Node | 24 |
| Expo SDK · React Native | 58 · 0.88 |
| React · TypeScript | 19.3 · 6.0 |

정확한 버전은 `server/uv.lock` 과 `app/package-lock.json` 에 잠겨 있다.

## 테스트

```bash
make test      # 서버(ruff, pytest) + 앱(lint, tsc, jest)
```

서버 테스트는 Postgres 컨테이너를 직접 띄우므로 Docker 가 떠 있어야 한다.

## API 계약

```bash
make api-types # server/openapi.json 과 app/src/core/api/schema.d.ts 를 다시 만든다
```

두 파일은 커밋한다. CI 가 `openapi.json` 이 코드와 맞는지 확인한다.

## 배포

`main` 에 푸시하면 GitHub Actions 가 테스트 → 이미지 빌드(GHCR) → 서버 배포 → 헬스체크를 한다.
컨테이너가 뜰 때 `alembic upgrade head` 로 마이그레이션을 적용한다.
헬스체크가 실패하면 직전 이미지 태그로 되돌린다. 배포된 커밋은 `/health` 의 `commit` 에서 확인한다.

- 서버 구성: `infra/docker-compose.prod.yml`, `infra/Caddyfile`, `infra/deploy.sh` → 서버의 `/opt/haruhome/`
- 서버의 `/opt/haruhome/.env` 는 `infra/.env.example` 을 복사해 직접 채운다 (저장소에 올리지 않는다)
- GitHub 시크릿: `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`

## 문서

- [ERD](docs/erd.md)
- [설계 결정](docs/adr/)
