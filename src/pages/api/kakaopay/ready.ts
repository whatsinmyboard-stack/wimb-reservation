import type { NextApiRequest, NextApiResponse } from "next";
import { supabase, TABLE_NAME } from "@/lib/supabase";

// ─────────────────────────────────────────────────────────────
// 카카오페이 결제 준비 API
//
// [설정 방법] .env.local 에 아래 값을 추가하세요:
//
//   KAKAOPAY_CID=TC0ONETIME          ← 테스트용 (실제 CID로 교체)
//   KAKAOPAY_SECRET_KEY=DEV_...      ← 카카오페이 비즈 콘솔 > 개발자센터 > 앱 키
//   NEXT_PUBLIC_BASE_URL=http://localhost:3000
//
// [카카오페이 API 버전]
//   신규 API (권장): https://open-api.kakaopay.com
//   인증 헤더: Authorization: SECRET_KEY {secret_key}
//
//   구 API (레거시): https://kapi.kakao.com
//   인증 헤더: Authorization: KakaoAK {admin_key}
//   → 이 파일은 신규 API 기준으로 작성되었습니다.
// ─────────────────────────────────────────────────────────────

const KAKAOPAY_CID = process.env.KAKAOPAY_CID ?? "";
const KAKAOPAY_SECRET_KEY = process.env.KAKAOPAY_SECRET_KEY ?? "";
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

const PRODUCT_NAME = "WIMB Founding Creator Reservation";
const AMOUNT = 6900;
// 부가세 = 총액 × 10/110 (반올림)
const VAT_AMOUNT = Math.round(AMOUNT * 10 / 110);

export interface ReadyRequest {
  email: string;
  name?: string;
}

export interface ReadyResponse {
  ok: boolean;
  redirectUrl?: string;   // 결제 URL (성공 시)
  fallback?: boolean;     // true = 크리덴셜 미설정, 폴백 메시지 표시
  message?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ReadyResponse>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, message: "Method not allowed" });
  }

  const { email, name } = req.body as ReadyRequest;

  if (!email) {
    return res.status(400).json({ ok: false, message: "이메일을 입력해주세요." });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ ok: false, message: "올바른 이메일 주소를 입력해주세요." });
  }

  // ── 1. 예약 정보 저장 (Supabase) ───────────────────────────
  let orderId: string | null = null;

  if (supabase) {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .insert([{
        email: email.trim().toLowerCase(),
        name: name?.trim() || null,
        type: "founding_creator",
        amount: AMOUNT,
        currency: "KRW",
        payment_provider: "kakaopay",
        payment_status: "pending",
        source: "wimb_landing_page",
      }])
      .select("id")
      .single();

    if (error) {
      // 중복 이메일: 기존 레코드 ID 조회
      if (error.code === "23505") {
        const { data: existing } = await supabase
          .from(TABLE_NAME)
          .select("id")
          .eq("email", email.trim().toLowerCase())
          .single();
        orderId = existing?.id ?? null;
      } else {
        console.error("[WIMB] DB insert error:", error);
        return res.status(500).json({ ok: false, message: "저장 오류가 발생했습니다. 다시 시도해주세요." });
      }
    } else {
      orderId = data.id;
    }
  } else {
    // DB 없음 → 콘솔 로그만 (Supabase 설정 후 실제 저장됩니다)
    console.log("[WIMB] Reservation (no DB):", { email, name, type: "founding_creator" });
    orderId = crypto.randomUUID();
  }

  // ── 2. 카카오페이 크리덴셜 확인 ────────────────────────────
  if (!KAKAOPAY_CID || !KAKAOPAY_SECRET_KEY) {
    // 크리덴셜 미설정: 폴백 메시지 표시
    return res.status(200).json({ ok: true, fallback: true });
  }

  // ── 3. 카카오페이 결제 준비 요청 ───────────────────────────
  try {
    const body = {
      cid: KAKAOPAY_CID,
      partner_order_id: orderId!,
      partner_user_id: email.trim().toLowerCase(),
      item_name: PRODUCT_NAME,
      quantity: 1,
      total_amount: AMOUNT,
      vat_amount: VAT_AMOUNT,
      tax_free_amount: 0,
      approval_url: `${BASE_URL}/payment/success?order_id=${orderId}`,
      cancel_url: `${BASE_URL}/payment/cancel`,
      fail_url: `${BASE_URL}/payment/fail`,
    };

    const kakaoRes = await fetch(
      "https://open-api.kakaopay.com/online/v1/payment/ready",
      {
        method: "POST",
        headers: {
          "Authorization": `SECRET_KEY ${KAKAOPAY_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    const kakaoData = await kakaoRes.json();

    if (!kakaoRes.ok || !kakaoData.next_redirect_pc_url) {
      console.error("[WIMB] KakaoPay ready error:", kakaoData);
      return res.status(502).json({
        ok: false,
        message: "결제 준비 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
      });
    }

    // ── 4. TID 저장 (approve 단계에서 필요) ──────────────────
    if (supabase && orderId) {
      await supabase
        .from(TABLE_NAME)
        .update({ kakao_tid: kakaoData.tid })
        .eq("id", orderId);
    }

    return res.status(200).json({
      ok: true,
      redirectUrl: kakaoData.next_redirect_pc_url,
    });

  } catch (err) {
    console.error("[WIMB] KakaoPay fetch error:", err);
    return res.status(500).json({
      ok: false,
      message: "네트워크 오류가 발생했습니다. 다시 시도해주세요.",
    });
  }
}
