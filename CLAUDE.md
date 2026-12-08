# HaruHome — AI 작업 규칙

이 파일은 AI 에이전트가 이 저장소에서 작업할 때 따르는 규칙이다.
1주차 기준 구현(로그인 · 가구)이 끝나면 그 구조를 여기에 구체적으로 적는다.

## 저장소 구조

- `server/` Python · FastAPI · SQLAlchemy 2.0 · Alembic · PostgreSQL + pgvector (uv · Ruff · pytest)
- `app/` React Native (Expo) · TypeScript · Expo Router
- `infra/` Docker Compose, Caddy
- `docs/` ERD, ADR

## 작업 순서 (피처 하나)

1. 이 피처의 API를 먼저 정한다 (라우터 시그니처와 Pydantic 스키마).
2. Alembic 마이그레이션 → 서비스 로직 → 테스트.
3. `make api-types` 로 `server/openapi.json` 과 `app/src/core/api/schema.d.ts` 를 갱신한다. 생성된 파일은 손으로 고치지 않는다.
4. API 함수 → 훅 → 화면.
5. 한 번에 화면 하나, API 하나만 다룬다.

## 서버 규칙

- 모듈은 도메인 단위(`app/<도메인>/`). 안에서 `router → service → repository` 방향으로만 의존한다.
- 가구에 속한 데이터를 다루는 모든 API는 공통 멤버십 의존성을 거친다. 멤버가 아니면 404.
- 모든 조회에 `household_id` 조건을 건다. 벡터 검색도 포함.
- 요청 하나에 DB 세션 하나. 커밋은 서비스 함수 단위로 하고, 어디서 시작하고 끝나는지 코드에 드러나게 한다.
- LLM이 만든 변경은 바로 저장하지 않는다. `pending_action` 에 보류로 두고 사용자가 승인해야 반영한다.
- LLM 프레임워크를 쓰지 않는다. 공급자 SDK를 직접 호출한다.
- 스키마 변경은 새 Alembic 리비전으로만. 기존 리비전 파일은 고치지 않는다.
- 핵심 로직(권한 검사, 분담 계산, 동시 완료 방지, 보류 후 확인 저장)은 실제 Postgres 컨테이너에서 도는 pytest 가 있어야 한다. LLM 호출은 가짜 응답으로 대체한다.
- 의존성은 `uv add` 로만 바꾼다. 커밋 전 `uv run ruff check .` 와 `uv run ruff format .`.

## 앱 규칙

- 화면 파일은 `src/app/`(Expo Router), 나머지는 `src/features/<기능>/{api,hooks,components}` 와 `src/core/`.
- 화면은 상태를 그리기만 한다. 서버 호출은 기능별 API 함수와 훅이 맡는다.
- 서버에서 온 데이터는 TanStack Query, 화면에만 있는 상태는 useState 나 Zustand. 서버 데이터를 스토어에 복사하지 않는다.
- 화면마다 로딩 · 성공 · 빈 상태 · 실패 네 가지를 구분해 그린다.
- 쿼리 키는 가구 ID로 시작한다.
- 색 · 글자 · 간격은 `src/core/theme` 의 토큰만 쓴다. 화면에 색 값을 직접 쓰지 않는다.
- Expo 패키지는 `npx expo install` 로 추가한다. Expo API는 `app/AGENTS.md` 의 안내대로 버전에 맞는 문서를 확인하고 쓴다.

## 하지 않는 것

- 비밀값(.env, 키 파일)을 커밋하지 않는다.
- 요청받지 않은 리팩터링이나 라이브러리 추가를 하지 않는다.
- 테스트를 통과시키려고 테스트를 지우거나 약하게 만들지 않는다.
- 회사 코드, 데이터, 프롬프트를 가져오지 않는다.

## 사람이 직접 짜는 부분 (AI는 리뷰만)

- 서버: ERD와 마이그레이션 · 권한 검사 · JWT 흐름 · 트랜잭션 경계 · 동시 완료 방지 · 분담 집계 · 도구 호출 설계와 프롬프트 · 보류 후 확인 저장 · 검색 단계와 근거 판정 · 평가 문장 세트 · 테스트 시나리오
- 앱: 폴더 구조 · 상태 관리 규칙 · 기준 화면 4개(1-1 로그인, 2-1 오늘, 2-2 할 일 폼, 3-1 채팅 홈) · 토큰 갱신 · 공통 오류 처리
