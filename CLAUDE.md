# HaruHome — AI 작업 규칙

이 파일은 AI 에이전트가 이 저장소에서 작업할 때 따르는 규칙이다.
1주차 기준 구현(로그인 · 가구)이 끝나면 그 구조를 여기에 구체적으로 적는다.

## 저장소 구조

- `server/` Kotlin · Spring Boot (Web MVC) · JPA · Flyway · PostgreSQL + pgvector
- `app/` Flutter · flutter_bloc · go_router · dio
- `infra/` Docker Compose, Caddy
- `docs/` ERD, ADR, 이벤트 형식

## 작업 순서 (피처 하나)

1. 이 피처의 API를 먼저 정한다 (컨트롤러 시그니처와 DTO).
2. Flyway 마이그레이션 → 도메인 로직 → 테스트.
3. `openapi.yaml` 갱신 → Dart 클라이언트 재생성. 생성된 코드는 손으로 고치지 않는다.
4. Repository → Bloc → 화면.
5. 한 번에 화면 하나, API 하나만 다룬다.

## 서버 규칙

- 패키지는 도메인 단위. 안에서 `api → application → domain → infra` 방향으로만 의존한다.
- 가구에 속한 데이터를 다루는 모든 API는 공통 멤버십 검사를 거친다. 멤버가 아니면 404.
- 모든 조회에 `household_id` 조건을 건다. 벡터 검색도 포함.
- 외부 호출(LLM, FCM)은 트랜잭션 안에서 하지 않는다. `job` 큐를 거친다.
- 실시간 이벤트는 커밋 후에 발행한다.
- 스키마 변경은 새 Flyway 파일로만. 기존 마이그레이션 파일은 고치지 않는다.
- 핵심 로직(부담 지수, 회차 생성, 권한, 큐)은 Testcontainers 테스트가 있어야 한다.

## 앱 규칙

- `features/<기능>/{data,bloc,view}` 구조.
- 화면은 상태를 그리기만 한다. 서버 호출은 Repository, 상태 변화는 Bloc/Cubit.
- 상태는 `initial / loading / success / failure` 를 구분하는 불변 클래스.
- 색 · 글자 · 간격은 `core/theme` 의 토큰만 쓴다. 화면에 색 값을 직접 쓰지 않는다.

## 하지 않는 것

- 비밀값(.env, 키 파일)을 커밋하지 않는다.
- 요청받지 않은 리팩터링이나 라이브러리 추가를 하지 않는다.
- 테스트를 통과시키려고 테스트를 지우거나 약하게 만들지 않는다.

## 사람이 직접 짜는 부분 (AI는 리뷰만)

ERD · 반복 회차와 부담 지수 · 커밋 후 이벤트와 실시간 전파 · 작업 큐 · 비서의 도구 호출/벡터 검색 구조
