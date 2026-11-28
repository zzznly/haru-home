.PHONY: up down server app api-client

up:            ## 로컬 Postgres 실행
	docker compose -f infra/docker-compose.yml up -d

down:          ## 로컬 Postgres 중지
	docker compose -f infra/docker-compose.yml down

server:        ## 서버 실행
	cd server && ./gradlew bootRun

app:           ## 앱 실행
	cd app && flutter run

api-client:    ## 서버 스펙(openapi.yaml)으로 Dart 클라이언트 생성 — 1주차에 채운다
	@echo "TODO: springdoc 설정 후 채우기"
