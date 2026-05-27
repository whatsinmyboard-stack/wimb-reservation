import { createClient } from "@supabase/supabase-js";

// ─────────────────────────────────────────────────────────────
// Supabase 클라이언트
// .env.local 에 아래 값을 추가하세요:
//   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
//   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
// ─────────────────────────────────────────────────────────────

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

// 테이블 이름 (기본값: waitlist)
export const TABLE_NAME = process.env.SUPABASE_TABLE_NAME ?? "waitlist";

// ─────────────────────────────────────────────────────────────
// DB 테이블 스키마 타입
// ─────────────────────────────────────────────────────────────
export interface WaitlistRow {
  id: string;
  email: string;
  name: string | null;
  type: "founding_creator";
  amount: number;
  currency: string;
  payment_provider: "kakaopay";
  payment_status: "pending" | "paid" | "canceled" | "failed";
  kakao_tid: string | null;
  source: string;
  created_at: string;
  updated_at: string | null;
}
