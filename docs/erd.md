# ERD

> 1차(12월) 테이블 16개는 컬럼 · 제약까지, 2차 이후 테이블은 상자와 관계선만 그렸다.(초안) <br/>
> "설계 결정"의 각 항목은 직접 검토해서 확정하고 `docs/adr/` 로 옮긴다.

<br/>

## 공통 규칙

1. 기본 키는 모두 `uuid id`.
2. 가구에 속한 테이블은 모두 `household_id` 를 갖는다. 모든 조회에 이 조건을 건다.
3. 시각은 `timestamptz`(UTC). 가구 시간대는 `household.timezone`.
4. 멤버는 삭제하지 않고 `membership.status = 'left'`.
5. 금액은 원 단위 `bigint` (가계부, 3단계).
6. 반복 할 일은 규칙(`task_rule`)과 회차(`task`)로 나눈다. `task.rule_id` 는 처음부터 둔다.
7. 분담 가중치는 `category.weight`, 예상 소요는 `task.effort_min`.

<br/>

## 1차 테이블 (컬럼까지)

[Mermaid Chart에서 ERD 보기 (링크)](https://mermaid.ai/d/8978b778-e3a1-4f94-bf51-d25da39af0e0)

![1차 테이블 ERD](./haruhome-erd-1.png)

```mermaid
erDiagram
    app_user ||--o{ refresh_token : "로그인 기기"
    app_user ||--o{ terms_agreement : "약관 동의"
    app_user ||--o{ membership : "가구 참여"
    app_user ||--o{ chat : "내 채팅"

    household ||--o{ membership : "멤버"
    household ||--o{ invite : "초대 코드"
    household ||--o{ category : "카테고리"
    household ||--o{ task : "할 일"
    household ||--o{ event : "일정"
    household ||--o{ note : "메모"
    household ||--o{ care_subject : "돌봄 대상"
    household ||--o{ change_log : "변경 기록"
    household ||--o{ chat : "채팅이 속한 집"

    membership ||--o{ invite : "발급"
    membership |o--o{ task : "담당"
    membership |o--o{ task : "완료"
    membership ||--o{ event_participant : "참여"
    membership ||--o{ note : "작성"
    membership ||--o{ care_record : "기록"
    membership ||--o{ change_log : "변경한 사람"

    category |o--o{ task : "분류"
    care_subject |o--o{ task : "대상"
    care_subject ||--o{ care_record : "타임라인"
    event ||--o{ event_participant : "참여자"
    chat ||--o{ assistant_message : "메시지"

    app_user {
        uuid id PK
        text email UK "NULL 허용 (탈퇴 시 비움)"
        text password_hash "NULL 허용 (카카오만 쓰는 계정)"
        text kakao_id UK "NULL 허용"
        text name "NULL 허용 (탈퇴 시 비움)"
        text status "active | deleted"
        timestamptz created_at
        timestamptz deleted_at "NULL 허용"
    }

    refresh_token {
        uuid id PK
        uuid user_id FK
        uuid family_id "같은 로그인에서 이어진 토큰 묶음"
        text token_hash UK
        timestamptz expires_at
        timestamptz revoked_at "NULL 허용"
        timestamptz created_at
    }

    terms_agreement {
        uuid id PK
        uuid user_id FK
        text type "terms | privacy | age14 | ai_processing | marketing"
        text version
        timestamptz agreed_at
    }

    household {
        uuid id PK
        text name
        text timezone "기본 Asia/Seoul"
        uuid created_by FK "app_user, NULL 허용"
        timestamptz created_at
        timestamptz deleted_at "NULL 허용"
    }

    membership {
        uuid id PK
        uuid household_id FK
        uuid user_id FK
        text role "admin | member"
        text nickname "호칭 (엄마, 아빠 등)"
        text color
        text status "active | left"
        timestamptz joined_at
        timestamptz left_at "NULL 허용"
    }

    invite {
        uuid id PK
        uuid household_id FK
        uuid created_by FK "membership"
        text code UK
        timestamptz expires_at
        uuid used_by FK "membership, NULL 허용"
        timestamptz used_at "NULL 허용"
        timestamptz created_at
    }

    category {
        uuid id PK
        uuid household_id FK
        text name
        numeric weight "기본 1.0"
        boolean counts_in_balance "기본 true"
        int sort_order
        timestamptz archived_at "NULL 허용"
    }

    task {
        uuid id PK
        uuid household_id FK
        uuid rule_id FK "task_rule, NULL 허용 (2차)"
        uuid category_id FK "NULL 허용"
        uuid care_subject_id FK "NULL 허용"
        text title
        text memo "NULL 허용"
        uuid assignee_id FK "membership, NULL = 미배정"
        int effort_min "기본 10"
        timestamptz due_at "NULL 허용"
        text status "open | done"
        uuid completed_by FK "membership, NULL 허용"
        timestamptz completed_at "NULL 허용"
        numeric completed_weight "완료 시점의 category.weight"
        text completion_memo "NULL 허용"
        uuid created_by FK "membership"
        text created_via "manual | assistant"
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at "NULL 허용 (지움 표시)"
    }

    event {
        uuid id PK
        uuid household_id FK
        text title
        timestamptz starts_at
        timestamptz ends_at "NULL 허용"
        boolean all_day
        int remind_before_min "NULL 허용"
        text memo "NULL 허용"
        uuid created_by FK "membership"
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at "NULL 허용"
    }

    event_participant {
        uuid id PK
        uuid household_id FK
        uuid event_id FK
        uuid membership_id FK
    }

    note {
        uuid id PK
        uuid household_id FK
        text title
        text category "wifi | contact | manual | etc"
        text body
        boolean pinned
        boolean ai_visible "기본 true"
        uuid created_by FK "membership"
        uuid updated_by FK "membership"
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at "NULL 허용"
    }

    care_subject {
        uuid id PK
        uuid household_id FK
        text kind "child | pet | elder | plant"
        text name
        timestamptz archived_at "NULL 허용"
    }

    care_record {
        uuid id PK
        uuid household_id FK
        uuid subject_id FK
        text kind "hospital | medicine | meal | walk | etc"
        text memo "NULL 허용"
        timestamptz occurred_at
        uuid recorded_by FK "membership"
        timestamptz created_at
    }

    change_log {
        uuid id PK
        uuid household_id FK
        uuid actor_id FK "membership"
        text entity "task | event | note | care_record"
        uuid entity_id
        text action "create | update | delete | complete | uncomplete"
        jsonb before "NULL 허용"
        jsonb after "NULL 허용"
        text via "manual | assistant"
        uuid batch_id "한 번에 바뀐 여러 건의 묶음, NULL 허용"
        timestamptz created_at
    }

    chat {
        uuid id PK
        uuid user_id FK
        uuid household_id FK
        text title "NULL 허용"
        boolean pinned
        timestamptz created_at
        timestamptz updated_at
    }

    assistant_message {
        uuid id PK
        uuid chat_id FK
        text role "user | assistant"
        text content
        jsonb cards "NULL 허용 (1단계부터 사용)"
        timestamptz created_at
    }
```

<br/>

### 제약과 인덱스

| 테이블 | UNIQUE · CHECK | 인덱스 | FK 삭제 시 |
| --- | --- | --- | --- |
| `app_user` | `email`, `kakao_id` 각각 UNIQUE. 둘 중 하나는 있어야 함(활성 계정) | — | — |
| `refresh_token` | `token_hash` UNIQUE | `(user_id)`, `(family_id)` | `user_id` CASCADE |
| `terms_agreement` | `(user_id, type, version)` UNIQUE | — | `user_id` CASCADE |
| `membership` | `(household_id, user_id)` UNIQUE. 가구당 활성 관리자 1명: `(household_id) WHERE role='admin' AND status='active'` 부분 UNIQUE | `(user_id)` | `household_id` CASCADE, `user_id` RESTRICT |
| `invite` | `code` UNIQUE | `(household_id)` | `household_id` CASCADE |
| `category` | `(household_id, name)` UNIQUE | — | `household_id` CASCADE |
| `task` | `status='done'` 이면 `completed_by`, `completed_at` 이 있어야 함(CHECK) | `(household_id, due_at) WHERE deleted_at IS NULL`, `(household_id, completed_at) WHERE status='done'`, `(assignee_id)` | `category_id` · `care_subject_id` · `rule_id` SET NULL, 사람 FK RESTRICT |
| `event` | `ends_at >= starts_at` (CHECK) | `(household_id, starts_at)` | `household_id` CASCADE |
| `event_participant` | `(event_id, membership_id)` UNIQUE | `(membership_id)` | `event_id` CASCADE |
| `note` | — | `(household_id, pinned, updated_at)` | `household_id` CASCADE |
| `care_record` | — | `(subject_id, occurred_at DESC)` | `subject_id` CASCADE |
| `change_log` | — | `(household_id, entity, entity_id)`, `(batch_id)` | `household_id` CASCADE |
| `chat` | — | `(user_id, updated_at DESC)` | `user_id` CASCADE |
| `assistant_message` | — | `(chat_id, created_at)` | `chat_id` CASCADE |

`membership` 을 가리키는 사람 FK(`assignee_id`, `completed_by`, `created_by`, `recorded_by`, `actor_id` 등)는 모두 RESTRICT 다. `membership` 은 지우지 않으므로 실제로 막히는 일은 없다.

<br/>
<br/>

## 전체 관계 (2차 이후 포함)

2차 이후 테이블은 컬럼을 정하지 않았다. 만드는 주에 채운다.

```mermaid
erDiagram
    app_user ||--o{ membership : ""
    household ||--o{ membership : ""
    household ||--o{ category : ""
    household ||--o{ task : ""
    household ||--o{ event : ""
    household ||--o{ note : ""
    household ||--o{ care_subject : ""
    care_subject ||--o{ care_record : ""
    app_user ||--o{ chat : ""
    chat ||--o{ assistant_message : ""

    %% 2차 (1월)
    household ||--o{ task_rule : "반복 규칙"
    category |o--o{ task_rule : ""
    task_rule |o--o{ task : "회차"
    membership ||--o{ notification : "알림"
    membership ||--o{ notification_setting : "리마인더 · 조용한 시간"
    app_user ||--o{ device_token : "푸시 토큰"
    app_user ||--o{ export_job : "내 데이터 받기"
    app_user ||--o{ account_deletion_request : "웹 삭제 요청"
    app_user ||--o{ chat_folder : "채팅 폴더"
    chat_folder |o--o{ chat : ""

    %% 하루 (1단계)
    assistant_message ||--o{ pending_action : "보류된 변경"
    assistant_message ||--o{ answer_feedback : "좋아요 · 신고"
    app_user ||--o{ llm_call : "호출 로그"
    membership ||--o| assistant_setting : "참고 범위 · 보관 기간"

    %% 기록 검색 · 평가 (2단계)
    household ||--o{ embedding : "메모 · 기록 · 할 일 조각"
    eval_run ||--o{ eval_result : ""

    %% 리포트 · 가계부 (3단계)
    household ||--o{ weekly_report : ""
    household ||--o{ expense : ""
    household ||--o{ budget : ""
    household ||--o{ month_close : ""
    task |o--o{ expense : "완료 → 지출"
    membership ||--o{ expense : "낸 사람"
```

2차에 기존 테이블에 더해지는 컬럼

- `note.secret_cipher` (민감 값 암호문)
- `chat.folder_id` (`chat_folder` 로 가는 FK, NULL 허용)
- `task.remind_at` (리마인더 시각. `event.remind_before_min` 과 맞출지 그때 정한다)

<br/>
<br/>

## 설계 결정

초안에서 고른 값이다. 다른 선택지와 함께 적었으니 확정하거나 바꾼다.

| # | 질문 | 초안의 선택 | 이유 | 다른 선택지 |
| --- | --- | --- | --- | --- |
| 1 | 사람을 가리키는 FK는 `app_user` 인가 `membership` 인가? | `membership` | 탈퇴하면 `app_user` 의 개인 정보는 지워지지만 `membership` 은 `left` 로 남아 "나간 멤버" 표시가 된다. FK만으로 같은 가구 사람임이 보장된다 | `app_user` 를 가리키고 서비스에서 가구 소속을 검사 |
| 2 | 한 사용자가 여러 집에 속할 수 있는가? | 스키마는 허용, 앱은 한 집만 | `(household_id, user_id)` UNIQUE 만 둔다. 집 나가고 다른 집에 들어가는 흐름이 자연스럽다 | `user_id` UNIQUE 로 한 집만 허용 |
| 3 | 탈퇴한 `app_user` 행은? | 행은 남기고 개인 정보를 비운다 | `membership.user_id` 가 깨지지 않는다 | 행을 지우고 `membership.user_id` 를 NULL 허용 |
| 4 | 비밀번호 해시 위치 | `app_user.password_hash` | 로그인 수단이 둘뿐이라 테이블을 나눌 만큼 복잡하지 않다 | `auth_identity(user_id, provider, subject, secret_hash)` 로 분리 |
| 5 | 리프레시 토큰 재사용 감지 | `family_id` + `revoked_at` | 이미 폐기된 토큰이 다시 오면 같은 `family_id` 를 전부 폐기한다 | `revoked_at` 만 두고 해당 토큰만 거부 |
| 6 | 가구당 관리자 한 명 | DB 부분 UNIQUE 인덱스 | 관리자 넘기기에서 동시 요청이 와도 둘이 되지 않는다 | 서비스 코드에서만 검사 |
| 7 | 초대 코드 | 한 번 쓰면 끝 (`used_by`, `used_at`) | 12장 테스트 "사용된 초대 코드 거부"에 맞췄다 | 가구 공용 코드, 만료 전까지 여러 명 사용 |
| 8 | 일정 참여자 | `event_participant` 테이블 | `membership` FK를 걸 수 있다 | `event.participants uuid[]` |
| 9 | 가중치를 바꿔도 지난 분담이 유지되는가? | 유지 (`task.completed_weight`) | 완료할 때 그 시점의 `category.weight` 를 복사한다. 분담은 `task` 만 읽어 계산한다 | 항상 현재 `category.weight` 로 계산 |
| 10 | 할 일을 지우면? | 지움 표시 (`deleted_at`) | 실행 취소와 `change_log` 가 가리킬 행이 남는다 | 행 삭제 후 `change_log.before` 로 복원 |
| 11 | 여러 건을 한 번에 되돌리기 | `change_log.batch_id` | 하루의 확인 카드 하나가 여러 행을 바꿀 때 묶는다 | 건마다 따로 되돌리기 |
| 12 | 채팅에 `household_id` 를 두는가? | 둔다 | 집을 나가면 그 집에 대한 대화를 구분해 지울 수 있다 | `user_id` 만 둔다 |

<br/>

### 분담 비율 계산

```sql
SELECT completed_by,
       SUM(completed_weight * effort_min) AS score
FROM task
WHERE household_id = :hid
  AND status = 'done'
  AND deleted_at IS NULL
  AND completed_at >= :week_start AND completed_at < :week_end
  AND (category_id IS NULL
       OR category_id IN (SELECT id FROM category WHERE counts_in_balance))
GROUP BY completed_by;
```

멤버별 `score` 를 전체 합으로 나눈 값이 분담 비율이다. `:week_start` 와 `:week_end` 는 `household.timezone` 기준 월요일 0시를 UTC로 바꾼 값이다.

<br/>

### 동시 완료 방지

```sql
UPDATE task
SET status = 'done', completed_by = :mid, completed_at = now(),
    completed_weight = :weight
WHERE id = :id AND household_id = :hid AND status = 'open'
RETURNING id;
```

돌아온 행이 없으면 이미 다른 사람이 완료한 것이다.

<br/>
<br/>

## 아직 정하지 않은 것

- `task.effort_min` 의 기본값 10분은 임의로 넣었다.
- `note.category`, `care_subject.kind`, `care_record.kind` 의 값 목록은 화면을 보고 확정한다.
- `terms_agreement.type` 목록은 L-1 약관 화면의 항목과 맞춘다.
- 돌봄 기록의 반복(매일 약 먹이기 등)은 넣지 않았다. `task` + `care_subject_id` 로 표현할지 정한다.
- 가구를 만들 때 기본 카테고리를 몇 개 넣을지.
- 2차 이후 테이블의 컬럼.
