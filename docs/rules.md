좋아.
지금까지 우리가 정한 **Global 규칙 + DewDew Workspace 규칙**을
실제로 프로젝트 내부에서 사용 가능한 형태로 **정식 문서화(rules.md)** 해줄게.

이 문서는 그대로
`~/dewdew-monorepo/docs/rules.md`
파일로 저장하면 된다.

나는 아래 내용을 **그대로 복사하여 VSCode에서 rules.md로 저장할 수 있게** 최적의 Markdown 형태로 정리했다.

---

# 📘 DewDew 개발 규범 1.0

**문서 버전:** 1.0
**작성일:** YYYY-MM-DD
**작성자:** cha

---

# 1. 목적

이 문서는 DewDew 프로젝트(Next.js + PostgreSQL + WSL2 + 모노레포 구조)를 개발·운영하는 데 필요한
**통일된 규칙(Global & Workspace Rules)** 을 정의한다.

이 규칙은 다음 목적을 가진다:

* 개발 속도 및 품질 일관성 유지
* 보안/환경 변수/DB 혼란 방지
* 재개발 없이 확장 가능한 구조 유지
* 1인 개발 + AI 협업 환경 최적화

---

# 2. Global Rules (모든 프로젝트 공통 규칙)

## 2.1 운영(Operations)

* 개발 운영 환경은 **Windows 11 + WSL2(Ubuntu-22.04)** 조합을 표준으로 사용한다.
* VS Code는 항상 **WSL Remote** 방식으로 연다.
  (`code .` 명령으로 WSL 경로 내에서 실행)
* 기본 쉘은 `bash`를 사용하며, 자주 사용하는 명령은 `~/.bashrc`에 alias로 관리한다.
* 작업 루틴: **2시간 집중 + 15분 휴식 구조**

  * 90분 개발
  * 15분 테스트·리팩터링
  * 15분 기록(노트·ToDo 업데이트)
  * 휴식 15분

---

## 2.2 보안(Security)

* 비밀번호, API 키, OAuth 키 등 **민감한 정보는 절대 Git에 커밋하지 않는다.**
* `.env*` 파일은 Git에서 항상 제외한다.
* 모든 시크릿 정보는 **환경 변수**로만 관리한다.
* DB 연결은 기본적으로 **localhost + 비밀번호 인증**을 사용한다.
* Web3/지갑/토큰 관련 작업은 반드시 **소액 테스트 후 운영 반영**한다.

---

## 2.3 코드 스타일(Code Style)

* 사용 언어:

  * 웹/백엔드: **TypeScript + Next.js(App Router)**
  * 자동화: **Python**
* Prettier + ESLint를 사용하여 형식을 자동화한다.
* 새 파일 작성 시 **역할 설명 주석**을 최상단에 명시한다.
* 기능은 항상 “작은 단위로” 개발하여 독립적인 테스트가 가능하게 한다.

---

## 2.4 데이터베이스(DB)

* 중요한 데이터는 항상 **PostgreSQL**에 저장한다.
  SQLite는 실험용 또는 PWA 오프라인 캐싱에서만 사용한다.
* 테이블 구조 변경 전, 문서 또는 메모에 필드/타입/제약 조건을 먼저 정리한다.
* 모든 DDL(SQL)은 파일로 남긴다.
  예: `docs/sql/001_create_users.sql`

---

## 2.5 환경 변수(.env)

* 모든 민감한 값은 `process.env.*` 로만 접근한다.
* 파일 구분:

  * `.env.local` → 로컬 개발용
  * `.env.example` → 템플릿용(값 미포함)
* `.env.local` 파일은 개인 클라우드나 암호화 메모로 백업한다.

---

# 3. Workspace Rules (DewDew 모노레포 전용)

## 3.1 디렉토리 구조 (Monorepo)

루트 구조:

```
dewdew-monorepo/
 ├─ apps/
 │   ├─ web/        # Next.js PWA (Main App)
 │   └─ mobile/     # React Native/Expo (Future)
 ├─ packages/
 │   └─ db/         # 공통 DB 모듈 (Future)
 ├─ scripts/        # Python/Node 자동화 스크립트
 └─ docs/           # 문서 (PRD, Rules, SQL 등)
```

규칙:

* 모든 애플리케이션은 **apps/** 아래에서만 유지한다.
* 공통 로직은 **packages/** 로 이동할 준비를 해둔다.

---

## 3.2 프로젝트 시작 규칙

### Windows에서 시작

```
dewdew.bat
→ VSCode + WSL2 터미널 자동 활성화
```

### WSL2 개발 명령

웹 서버 실행:

```
devweb   # 또는 cd apps/web && pnpm dev
```

DB 콘솔:

```
psql -h localhost -U dewdew -d dewdew_dev
```

---

## 3.3 보안(Security: DewDew 전용)

* `users` 테이블의 `password_hash`는 **반드시 해시 저장(bcrypt/argon2)**.
* Google OAuth 계정은 `password_hash='OAUTH_GOOGLE'`로 표시.
* 로그인하지 않은 유저는 `/jobs/new`, `/me` 에 접근 불가.
* 앞으로 역할/권한이 필요하면 `role` 컬럼을 추가할 수 있다.

---

## 3.4 코드 구조 (Next.js)

### 페이지 구조(App Router)

```
app/
 ├─ page.tsx               # 홈
 ├─ auth/
 │   ├─ login/
 │   └─ register/
 ├─ jobs/
 │   ├─ page.tsx
 │   ├─ new/
 │   └─ [id]/
 └─ me/
```

### API 구조

Next.js App Router API 패턴:

```
app/api/auth/login/route.ts
app/api/auth/register/route.ts
app/api/job-posts/route.ts
```

규칙:

* **모든 API는 route.ts 방식만 사용한다.**
* API Validations는 기본적으로 서버에서 최소한으로 실행한다.

---

## 3.5 DB 규칙 (PostgreSQL + DewDew)

### DB 기본 설정

* DB 이름: `dewdew_dev`
* 유저: `dewdew`

### 핵심 테이블

* `users` (이미 생성)
* `job_posts` (다음 순서)
* `job_applications` (추후)
* `business_profiles` (추후)

### DDL 관리

* 테이블 생성/수정 시 반드시 SQL 파일 저장:

  ```
  docs/sql/001_create_users.sql
  docs/sql/002_create_job_posts.sql
  ```

---

## 3.6 환경 변수(DewDew 전용)

### apps/web/.env.local

```
DATABASE_URL=...
AUTH_SECRET=...
NEXTAUTH_URL=http://localhost:3000

GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
```

### apps/web/.env.example

```
DATABASE_URL=
AUTH_SECRET=
NEXTAUTH_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

규칙:

* `.env.local` → 절대 커밋 금지
* `.env.example` → 팀/협업을 위한 구조 공유용

---

# 4. 문서 관리 규칙

* 모든 개발 관련 문서는 `docs/` 아래에 Markdown 형태로 기록한다.
* 문서 종류:

  * `rules.md` (본 문서)
  * `prd_mvp.md` (MVP 기능 명세)
  * `sql/*.sql` (DB DDL)
  * `api/*.md` (API 명세)
* 문서는 기능이 바뀔 때 “업데이트 히스토리”로 버전 관리한다.

---

# 5. 변경 관리(Change Log)

* 개발 규범 변경 시 다음 형식으로 기록한다:

```
## [1.0.1] - YYYY-MM-DD
- 규칙 업데이트 내용
```

---

# 6. 종료

이 규칙은 DewDew 서비스의 품질, 확장성, 보안, 유지보수성을 위한
**“개발 표준 1.0”**이며,
서비스가 커질 때마다 단계별로 업데이트할 수 있다.

---

# 🔥 완료됐어

이 문서는 그대로 복사해서:

```
~/dewdew-monorepo/docs/rules.md
```

로 저장하면 **우리 회사 개발 규범 1.0**이 공식 완성입니다.

원하면 다음도 만들어드릴 수 있어요:

* `prd_mvp.md` (MVP 기능 명세 1.0)
* `api/auth_register.md` (회원가입 API 설계문서)
* `api/job_posts.md` (구인글 API 설계문서)
* `db_schema_v1.md` (DB 전체 스키마 설계)

