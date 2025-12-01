 002 – Authentication Spec (`/auth` + `/api/auth`)
**버전:** 1.0
**작성일:** 2025-11-29
**작성자:** cha
---
## 1. 목적
사용자(사업주)가 회원가입 및 로그인을 통해 서비스를 이용할 수 있게 한다.
- **Register**: ID/PW 기반 회원가입
- **Login**: ID/PW 또는 Google OAuth 로그인
- **Session**: NextAuth.js (JWT) 사용
---
## 2. 데이터베이스 스키마 (Users)
이미 `scripts/schema.sql`에 정의됨:
- `id` (PK)
- `login_id` (Unique, Nullable for OAuth)
- `email` (Unique)
- `password_hash` (Nullable for OAuth)
- `nickname`
- `phone`
- `created_at`
---
## 3. API 스펙
### 3.1 회원가입 (`POST /api/auth/register`)
- **Body**:
  - `login_id` (string, 6~20자, 영문+숫자)
  - `password` (string, min 8자)
  - `nickname` (string, 2~10자)
  - `email` (string, email format)
  - `phone` (string, optional)
- **Validation**:
  - `login_id`, `email` 중복 체크
  - 비밀번호 복잡성 체크 (MVP: 길이만)
- **Process**:
  - 비밀번호 해싱 (`bcrypt` or `argon2`)
  - DB Insert
- **Response**:
  - Success: `{ success: true, userId: ... }`
  - Error: `{ success: false, error: { code: 'DUPLICATE_ID', ... } }`
### 3.2 로그인 (NextAuth)
- **Credentials Provider**:
  - `login_id` + `password`
  - 검증: DB 조회 -> 비밀번호 비교 (`bcrypt.compare`)
  - 성공 시 JWT 토큰 발급
- **Google Provider**:
  - Google OAuth 연동
  - 성공 시 DB `users` 테이블에 `upsert` (Email 기준)
---
## 4. UI 스펙
### 4.1 회원가입 (`/auth/register`)
- 입력 폼: ID, PW, PW확인, 닉네임, 이메일, 전화번호
- 실시간 유효성 검사 (가능하면)
- "가입하기" 버튼 -> API 호출 -> 성공 시 로그인 페이지로 이동
### 4.2 로그인 (`/auth/login`)
- 입력 폼: ID, PW
- "로그인" 버튼 -> NextAuth `signIn('credentials')`
- "Google로 로그인" 버튼 -> NextAuth `signIn('google')`
---
## 5. 보안 요구사항
- 비밀번호는 절대 평문 저장 금지
- API Route 보호: Middleware 또는 Session Check