import type { NextApiRequest, NextApiResponse } from "next";
import { supabase, TABLE_NAME } from "@/lib/supabase";

// ─────────────────────────────────────────────────────────────
// 카카오페이 결제 승인 API
// 결제 완료 후 /payment/success 페이지에서 호출됩니다.
// ─────────────────────────────────────────────────────────────

const KAKAOPAY_CID = process.env.KAKAOPAY_CID ?? "";
const KAKAOPAY_SECRET_KEY = process.env.KAKAOPAY_SECRET_KEY ?? "";

export interface ApproveRequest {
  pg_token: string;
  order_id: string;
}

export interface ApproveResponse {
  ok: boolean;
  email?: string;
  message?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApproveResponse>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, message: "Method not allowed" });
  }

  const { pg_token, order_id } = req.body as ApproveRequest;

  if (!pg_token || !order_id) {
    return res.status(400).json({ ok: false, message: "필수 파라미터가 누락되었습니다." });
  }

  if (!KAKAOPAY_CID || !KAKAOPAY_SECRET_KEY) {
    return res.status(503).json({ ok: false, message: "결제 크리덴셜이 설정되지 않았습니다." });
  }

  if (!supabase) {
    return res.status(503).json({ ok: false, message: "데이터베이스가 설정되지 않았습니다." });
  }

  // ── 1. DB에서 TID 및 이메일 조회 ──────────────────────────
  const { data: record, error: fetchError } = await supabase
    .from(TABLE_NAME)
    .select("id, email, kakao_tid, payment_status")
    .eq("id", order_id)
    .single();

  if (fetchError || !record) {
    console.error("[WIMB] Order not found:", order_id, fetchError);
    return res.status(404).json({ ok: false, message: "주문 정보를 찾을 수 없습니다." });
  }

  // 이미 결제 완료된 경우 중복 승인 방지
  if (record.payment_status === "paid") {
    return res.status(200).json({ ok: true, email: record.email });
  }

  if (!record.kakao_tid) {
    console.error("[WIMB] TID missing for order:", order_id);
    return res.status(400).json({ ok: false, message: "결제 정보가 누락되었습니다." });
  }

  // ── 2. 카카오페이 결제 승인 요청 ───────────────────────────
  try {
    const kakaoRes = await fetch(
      "https://open-api.kakaopay.com/online/v1/payment/approve",
      {
        method: "POST",
        headers: {
          "Authorization": `SECRET_KEY ${KAKAOPAY_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cid: KAKAOPAY_CID,
          tid: record.kakao_tid,
          partner_order_id: order_id,
          partner_user_id: record.email,
          pg_token,
        }),
      }
    );

    const kakaoData = await kakaoRes.json();

    if (!kakaoRes.ok) {
      console.error("[WIMB] KakaoPay approve error:", kakaoData);
      // DB에 실패 상태 기록
      await supabase
        .from(TABLE_NAME)
        .update({ payment_status: "failed", updated_at: new Date().toISOString() })
        .eq("id", order_id);

      return res.status(502).json({ ok: false, message: "결제 승인에 실패했습니다." });
    }

    // ── 3. 결제 완료 상태 저장 ─────────────────────────────
    await supabase
      .from(TABLE_NAME)
      .update({
        payment_status: "paid",
        updated_at: new Date().toISOString(),
      })
      .eq("id", order_id);

    console.log("[WIMB] Payment approved:", {
      order_id,
      email: record.email,
      aid: kakaoData.aid,
      approved_at: kakaoData.approved_at,
    });

    return res.status(200).json({ ok: true, email: record.email });

  } catch (err) {
    console.error("[WIMB] KakaoPay approve fetch error:", err);
    return res.status(500).json({ ok: false, message: "네트워크 오류가 발생했습니다." });
  }
}
