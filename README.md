# WIMB Landing Page

카카오페이 결제가 연동된 **WIMB Founding Creator** 예약 페이지입니다.

스택: **Next.js 16 · React 18 · Tailwind CSS · TypeScript · Supabase · KakaoPay**

---

## 결제 플로우

```
사용자 이메일 입력
      ↓
POST /api/kakaopay/ready
  └─ Supabase에 예약 저장 (status: pending)
  └─ 카카오페이 ready API 호출 → TID 발급
  └─ 카카오페이 결제 URL 반환
      ↓
카카오페이 결제 페이지 (카카오페이 서버)
      ↓
결제 완료 → /payment/success?pg_token=...&order_id=...
      ↓
POST /api/kakaopay/approve
  └─ DB에서 TID 조회
  └─ 카카오페이 approve API 호출 → 결제 확정
  └─ DB status → "paid"
      ↓
결제 완료 화면
```

---

## 1. 로컬 실행

```bash
# 1. 의존성 설치
npm install

# 2. 환경 변수 설정
cp .env.local.example .env.local
# .env.local 파일을 열어 값 입력

# 3. 개발 서버 실행
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인

---

## 2. 카카오페이 설정

### 카카오페이 비즈 가입 및 CID 발급

1. [카카오페이 비즈니스](https://business.kakao.com) → 파트너 신청
2. 개인사업자 서류 제출 및 심사 완료
3. 개발자센터 → 내 앱 → 앱 키에서 `Secret Key` 발급
4. 결제 상품 등록 → `CID` 발급

### .env.local 에 추가

```env
# 테스트 단계
KAKAOPAY_CID=TC0ONETIME
KAKAOPAY_SECRET_KEY=DEV_YOUR_SECRET_KEY_HERE

# 실제 운영 (심사 승인 후 교체)
KAKAOPAY_CID=실제_CID
KAKAOPAY_SECRET_KEY=실제_SECRET_KEY
```

### 카카오페이 API 인증 방식

이 프로젝트는 **신규 API** 기준입니다:
- 엔드포인트: `https://open-api.kakaopay.com`
- 헤더: `Authorization: SECRET_KEY {secret_key}`

구 API(레거시)를 써야 한다면 `src/pages/api/kakaopay/ready.ts` 와 `approve.ts` 에서:
- URL → `https://kapi.kakao.com/v1/payment/ready`
- 헤더 → `Authorization: KakaoAK {admin_key}`

---

## 3. Supabase 설정

카카오페이 TID 저장에 Supabase가 필요합니다.

### 테이블 생성 SQL

Supabase 프로젝트 → SQL Editor 에서 실행:

```sql
create table waitlist (
  id               uuid primary key default gen_random_uuid(),
  email            text not null unique,
  name             text,
  type             text not null default 'founding_creator',
  amount           integer not null default 6900,
  currency         text not null default 'KRW',
  payment_provider text not null default 'kakaopay',
  payment_status   text not null default 'pending'
                   check (payment_status in ('pending','paid','canceled','failed')),
  kakao_tid        text,
  source           text not null default 'wimb_landing_page',
  created_at       timestamptz not null default now(),
  updated_at       timestamptz
);

-- Row Level Security (선택 권장)
alter table waitlist enable row level security;
create policy "Server insert only" on waitlist for insert with check (true);
create policy "Server update only" on waitlist for update using (true);
```

### .env.local 에 추가

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_TABLE_NAME=waitlist
```

---

## 4. Vercel 배포

1. 이 폴더를 GitHub repo에 푸시
2. [vercel.com](https://vercel.com) → New Project → repo 선택
3. **Environment Variables** 에 `.env.local.example` 의 항목 추가
4. `NEXT_PUBLIC_BASE_URL` 을 실제 Vercel URL로 변경 (예: `https://wimb.vercel.app`)
5. Deploy

---

## 5. 결제 결과 페이지

| URL | 설명 |
|---|---|
| `/payment/success` | 결제 완료 → approve API 자동 호출 |
| `/payment/cancel` | 사용자가 결제 취소 |
| `/payment/fail` | 결제 실패 |

---

## 파일 구조

```
src/
  components/
    BrandPanel.tsx         — 오른쪽 다크 브랜드 패널
    FormPanel.tsx          — 왼쪽 화이트 폼 (카카오페이 연동)
    WimbLogo.tsx           — WIMB 로고
  lib/
    supabase.ts            — Supabase 클라이언트 + 타입
  pages/
    index.tsx              — 메인 페이지
    payment/
      success.tsx          — 결제 완료 페이지
      cancel.tsx           — 결제 취소 페이지
      fail.tsx             — 결제 실패 페이지
    api/
      kakaopay/
        ready.ts           — 카카오페이 결제 준비 (POST)
        approve.ts         — 카카오페이 결제 승인 (POST)
      submit.ts            — 기본 폼 저장 (폴백용)
```

---

## 환경 변수 레퍼런스

| 변수 | 필수 | 설명 |
|---|---|---|
| `KAKAOPAY_CID` | 카카오페이 사용 시 | 결제 CID (테스트: TC0ONETIME) |
| `KAKAOPAY_SECRET_KEY` | 카카오페이 사용 시 | 카카오페이 Secret Key |
| `NEXT_PUBLIC_BASE_URL` | 예 | 사이트 도메인 (결제 콜백 URL용) |
| `NEXT_PUBLIC_SUPABASE_URL` | 권장 | Supabase 프로젝트 URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 권장 | Supabase anon 키 |
| `SUPABASE_TABLE_NAME` | 아니오 | 테이블명 (기본: waitlist) |

---

## 문의

- 판매자: Wackies / WIMB
- 이메일: hello@wimb.ai
