# 001 – Job Creation Spec (`/jobs/new` + `POST /api/job-posts`)
**버전:** 1.0  
**작성일:** YYYY-MM-DD  
**작성자:** cha  

---

## 1. 목적

이 문서는 DewDew MVP에서 **구인글 등록 기능**의 동작을 정의한다.

- 화면: `/jobs/new`
- API: `POST /api/job-posts`
- 목표: 한국인 사업주가 Ktown 기준으로 빠르게 구인글을 등록할 수 있게 한다.

---

## 2. 입력 필드 정의 (Form → Server)

### 2.1 폼 필드 (클라이언트)

- `title` (string, 필수)
  - 설명: 구인글 제목
  - 제약: 최대 100자
- `description` (string, 필수)
  - 설명: 상세 설명(업무 내용, 시간, 조건 등)
  - 제약: 최소 10자
- `wage` (string, 선택)
  - 예: `"${17}/hr"`, `"월 3000불"`, `"협의"`
- `location` (string, 선택)
  - 예: `"Koreatown, LA"`, `"LA Downtown"` 등

### 2.2 서버 측 필드 (DB 레벨)

- `employer_id` (int, 필수)
  - 설명: `users.id` 참조
  - MVP에서는 **하드코딩 1** 사용  
    → 추후 Auth 연동 시 `session.user.id`로 대체
- `status` (string, 필수, 기본값 `'open'`)
  - 사용 값: `'open' | 'closed' | 'draft'`
  - MVP에서는 생성 시 항상 `'open'`

---

## 3. 입력 정규화 (Normalization)

서버는 요청을 받을 때 다음 규칙을 적용한다.

- `title`, `description`, `wage`, `location`:
  - 모두 `.trim()` 적용
- `wage`, `location`:
  - `.trim()` 후 빈 문자열(`""`)이면 `null`로 저장
- `description`:
  - 줄바꿈은 유지한다 (문단 표현용)

---

## 4. 검증 규칙 (Server-side Validation)

### 4.1 존재 여부 (Required)

- `title`:
  - 비어 있으면 안 됨 (`null`, `undefined`, 빈 문자열, 공백만 입력 모두 실패)
- `description`:
  - 비어 있으면 안 됨

### 4.2 길이 (Length)

- `title`:
  - 1자 이상, 100자 이하
- `description`:
  - 10자 이상

### 4.3 타입 (Type)

- `wage`, `location`:
  - 있을 경우 문자열이어야 함
- `employer_id`:
  - 정수형

### 4.4 검증 실패 시

- HTTP 상태 코드: `400 Bad Request`
- 응답 형식:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "field": "title",
    "message": "Title is required."
  }
}
