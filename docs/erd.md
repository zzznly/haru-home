# ERD

> 0단계에서 직접 그린다. 테이블 14개의 관계와 아래 결정을 채운다.

## 테이블

1주: `app_user` `refresh_token` `household` `membership`
2주: `category` `task` `task_occurrence`
3주: `activity_event` `job`
4주: `note` `embedding` `assistant_message`
+3일: `notification` `device_token`

## 관계

(여기에 그림 또는 Mermaid erDiagram)

## 설계 질문

1. 한 사용자가 여러 집에 속할 수 있는가?
2. 할 일의 담당자는 `app_user` 인가 `membership` 인가? 멤버가 나가면?
3. 반복 할 일을 완료하면 어느 테이블의 어떤 행이 바뀌는가?
4. 분담 비율은 어떤 테이블을 읽어 계산하는가? 가중치를 바꿔도 지난 기록이 유지되는가?
5. 메모를 수정하면 `embedding` 에는 무슨 일이 일어나는가?
