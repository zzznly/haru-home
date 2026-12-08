.PHONY: up down server app test api-types

up:            ## 로컬 Postgres 실행
	docker compose -f infra/docker-compose.yml up -d

down:          ## 로컬 Postgres 중지
	docker compose -f infra/docker-compose.yml down

server:        ## 마이그레이션 적용 후 서버 실행 (http://localhost:8090)
	cd server && uv run alembic upgrade head && uv run uvicorn app.main:app --reload --port 8090

app:           ## 앱 실행
	cd app && npx expo start

test:          ## 서버 · 앱 검사 전부
	cd server && uv run ruff check . && uv run ruff format --check . && uv run pytest
	cd app && npm run lint && npm run typecheck && npm test

api-types:     ## 서버 스펙(openapi.json)을 내보내고 앱의 TypeScript 타입을 다시 만든다
	cd server && uv run python -m scripts.export_openapi
	cd app && npm run api-types
