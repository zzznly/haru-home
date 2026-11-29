# HaruHome

가족의 할 일과 집 정보를 한곳에 모으고, 누가 얼마나 했는지 실시간으로 보여 주는 앱.

- `server/` — Kotlin · Spring Boot (MVC) · JPA · PostgreSQL + pgvector
- `app/` — Flutter · Bloc
- `infra/` — Docker Compose, Caddy 설정
- `docs/` — ERD, 설계 결정(ADR), 실시간 이벤트 형식

## 로컬 실행

```bash
make up        # Postgres 실행
make server    # 서버 실행 (http://localhost:8080)
make app       # 앱 실행
```

## 버전 (프로젝트 생성 시점에 고정)

| 영역 | 버전 |
| --- | --- |
| Java | 21 (가상 스레드) |
| Kotlin | 2.4.21 |
| Spring Boot | 4.2.0 |
| Gradle | 9.9.2 (wrapper) |
| PostgreSQL | 16 + pgvector (`pgvector/pgvector:pg16`) |
| Flutter | 3.47.2 (Dart 3.13.2) |
| go_router | 18.1.4 |

## 테스트

```bash
cd server && ./gradlew test      # Docker 가 떠 있어야 한다 (Testcontainers)
cd app && flutter analyze && flutter test
```

## 배포

`main` 에 푸시하면 GitHub Actions 가 테스트 → 이미지 빌드(GHCR) → 서버 배포 → 헬스체크를 한다.
헬스체크가 실패하면 직전 이미지 태그로 되돌린다. 배포된 커밋은 `/actuator/info` 의 `build.commit` 에서 확인한다.

- 서버 구성: `infra/docker-compose.prod.yml`, `infra/Caddyfile`, `infra/deploy.sh` → 서버의 `/opt/haruhome/`
- 서버의 `/opt/haruhome/.env` 는 `infra/.env.example` 을 복사해 직접 채운다 (저장소에 올리지 않는다)
- GitHub 시크릿: `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`

## 문서

- [ERD](docs/erd.md)
- [설계 결정](docs/adr/)
- [실시간 이벤트 형식](docs/events.md)
