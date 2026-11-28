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

## 문서

- [ERD](docs/erd.md)
- [설계 결정](docs/adr/)
- [실시간 이벤트 형식](docs/events.md)
