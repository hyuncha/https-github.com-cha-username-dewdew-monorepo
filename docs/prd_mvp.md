좋아.
지금 우리가 구축하고 있는 DewDew MVP(90일 출시 목표)를 기준으로
**정식 문서 형태의 PRD(Product Requirements Document) – MVP 기능 명세 1.0**을 만들어줄게.

이 문서는 개발자, 디자이너, 비즈니스 모두가
“MVP에 반드시 포함돼야 할 기능”을 한눈에 볼 수 있도록 구성된다.

아래 내용을 그대로 복사해서 저장하면 된다:

```
~/dewdew-monorepo/docs/prd_mvp.md
```

---

# 📘 DewDew MVP 기능 명세서 (PRD v1.0)

**문서 버전:** 1.0
**작성일:** 2025-11-30
**작성자:** cha
**대상:** 개발(1인 개발 + AI), 설계, 운영

---

# 1. 개요

DewDew MVP는 **Ktown(90005) 기반의 구인·구직 매칭 플랫폼**이며,
한국인 사업주 ↔ Latino 노동자 사이의 **언어 장벽·속도·신뢰 문제**를 해결하는 것이 목표다.

MVP는 90일 안에 출시 가능해야 하며,
**핵심 가치 제공**에 집중한다:

* 빠른 인력 연결
* 언어 자동 번역
* 모바일 중심 UI
* 계정/로그인 시스템
* 기본적인 구인 게시 기능

Web3(DDC), Short Video, Business Pages 등 확장 기능은 MVP 이후 단계로 한다.

---

# 2. MVP 목표 (Success Metrics)

### 2.1 정량 목표(90일 내)

1. **50명** 이상 사용자 가입
2. **30개** 구인글 등록
3. **10개 이상** 실제 매칭
4. **DAU 15명 이상**
5. **구인글 조회 500회 이상**

---

# 3. KPT (Keep / Problem / Try)

### 3.1 Keep (지켜야 할 것)

* Ktown 기반 집중 (핵심 타깃 좁히기)
* 전화번호/SMS 중심의 단순 연락 방식
* 다국어(ko/en/es) 자동 번역
* 빠른 개발 속도(범위 최소화)

### 3.2 Problem (해결해야 할 문제)

* Craigslist는 노후화 + 스팸 많음
* 언어 장벽(한국어 ↔ 영어 ↔ 스페인어)
* Korean 사업주들이 일할 사람을 빨리 못 구함
* Latino 노동자들은 믿을 만한 일자리 찾기 어려움

### 3.3 Try (MVP에서 시도할 것)

* 모바일-first UI
* 자동 번역 붙인 구인글/프로필
* 로그인(이메일/Google OAuth)
* 간단한 구인글 등록/검색

---

# 4. 주요 사용자 시나리오 (User Scenarios)

### 4.1 한국인 사업주

* 빠르게 사람을 구해야 함
* 한국어로만 글 작성 가능
* 간단한 리스트에서 바로 연락하고 싶음 (WhatsApp/SMS)

### 4.2 Latino 노동자

* 일자리 리스트를 쉽고 빠르게 보고 싶음
* 스페인어/영어로 읽기 원함
* 전화/SMS로 바로 연락하고 싶음

---

# 5. MVP 기능 범위 (Scope)

MVP에 포함되는 기능만 다음과 같음.

---

# 6. 기능 명세 (Features)

---

## 6.1 인증/계정 (Auth)

### 기능 1) 회원가입 (Email + Password)

**API:** `/api/auth/register`
**UI:** `/auth/register`

* login_id
* nickname
* last_name / first_name
* email
* phone
* password → bcrypt 해시 저장
* is_subscribed (뉴스레터 동의)
* language (ko 기본)

**유효성 검증**

* login_id: 영문+숫자 6~20자
* nickname: 한글/영문/숫자
* email: UNIQUE
* phone: OPTIONAL

---

### 기능 2) 로그인 (Email or login_id + Password)

**API:** `/api/auth/login`
**UI:** `/auth/login`

* JWT 기반 세션
* 로그인 실패 시 `login_fail_count` 증가
* 마지막 로그인 시간 업데이트

---

### 기능 3) Google OAuth 로그인

**API:** NextAuth
**UI:** `/auth/login`

* Google 로그인 성공 시:

  * users 테이블에 upsert
  * email_verified = true
  * password_hash = 'OAUTH_GOOGLE'
* 기존 계정 연결 처리

---

## 6.2 사용자 프로필

**UI:** `/me`

* 내 정보 조회
* 프로필 수정(이름/전화번호/언어)
* 로그인 ID & 닉네임 수정 불가 (MVP 기준)

---

## 6.3 구인 게시글 (Job Posts)

### 기능 4) 구인글 목록 보기

**URL:** `/jobs`
**API:** `GET /api/job-posts`

필드:

* title
* description
* wage
* location
* created_at
* employer_name (users.nickname)
* 번역된 description (자동 생성)

검색:

* 키워드 검색(title/desc)
* 필터(지역)

정렬:

* 최신순

---

### 기능 5) 구인글 상세 보기

**URL:** `/jobs/[id]`
**API:** `GET /api/job-posts/:id`

* 전체 내용 표시
* 자동 번역 결과 표시(ko/en/es)
* 연락 버튼(SMS/전화/WhatsApp)

---

### 기능 6) 구인글 등록

**URL:** `/jobs/new`
**API:** `POST /api/job-posts`

필드:

* title (필수)
* description (필수)
* wage (선택)
* location (선택)
* employer_id (세션에서 가져옴)

---

## 6.4 언어 자동 번역 (Translation Layer)

### 기능 7) 자동 번역 API

**API:** 내부 유틸: `/lib/translate.ts`

* 번역 대상: title/description
* 지원 언어:

  * ko → en, es
  * en → ko, es
  * es → en, ko

MVP에서는 **무료 OpenAI API / Google Translate API** 중 하나 사용
(비용 고려해 캐싱 가능)

---

# 7. 비기능 요구사항 (NFR)

## 7.1 성능

* 목록 로딩 1.5s 이하
* 번역 API는 글 작성 시 1회만 호출
* SSR 기반 렌더링으로 초기 속도 확보

## 7.2 보안

* 비밀번호는 bcrypt 해시만 저장
* environment variables는 `.env.local`로만 관리
* 세션은 JWT 기반
* API rate limit (MVP 이후 추가 가능)

## 7.3 접근성

* 모바일 화면 최적화
* 글자 크기 16px 이상
* 버튼 누르기 편한 UI

---

# 8. 데이터베이스 스키마 (요약)

## 8.1 users 테이블

(이미 생성 완료)

## 8.2 job_posts 테이블 (MVP)

```sql
CREATE TABLE job_posts (
  id BIGSERIAL PRIMARY KEY,
  employer_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  description_en TEXT,
  description_es TEXT,
  wage VARCHAR(50),
  location VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

# 9. API 설계 요약

| 기능           | 메서드        | 엔드포인트                   |
| ------------ | ---------- | ----------------------- |
| 회원가입         | POST       | /api/auth/register      |
| 로그인          | POST       | /api/auth/login         |
| Google OAuth | (NextAuth) | /api/auth/[...nextauth] |
| 구인 목록 조회     | GET        | /api/job-posts          |
| 구인 상세        | GET        | /api/job-posts/:id      |
| 구인 등록        | POST       | /api/job-posts          |

---

# 10. MVP 제외 항목 (Out of Scope)

아래 기능은 MVP에 포함되지 않는다:

* Short Video 구인글
* DDC Web3 리워드/포인트
* Business Mini Pages
* 서비스 예약/결제
* 채팅 기능
* 리뷰/평점 시스템
* 알림 시스템
* 구직자 프로필
* 커뮤니티 게시판
* 관리자 콘솔 고도화

---

# 11. 타임라인 (90일 요약)

* **0~7일**: 환경 준비, DB, users 테이블, auth API
* **2주차**: Google OAuth + 로그인·회원가입 UI
* **3~4주차**: job_posts 테이블 + 목록·등록·상세
* **5주차**: 번역 API 연결 + UI 정리
* **6~8주차**: 반응형 모바일 UI + 성능 튜닝
* **9~12주차**: 테스트 → 버그 수정 → MVP 배포

---

# 12. 완료 기준 (MVP Definition of Done)

* 회원가입/로그인 가능
* Google OAuth 로그인 가능
* 구인글 등록 가능
* 구인글 목록 조회 가능
* 상세 조회 가능
* 자동 번역 작동
* 모바일 UI 정상 동작
* PostgreSQL DB 정상 연결
* .env 관리 구조 적용

---

# 🔥 끝 — DewDew MVP PRD v1.0 완성

이 문서를 `~/dewdew-monorepo/docs/prd_mvp.md` 로 저장하면
프로젝트의 “공식 MVP 명세서”가 된다.

---

## 다음 단계로 갈까요?

A) `job_posts` 테이블 SQL 생성
B) “회원가입 API” 상세 설계
C) “구인글 등록 API” 상세 설계
D) “구인글 목록 UI” 레이아웃 설계
E) NextAuth 설정 시작

