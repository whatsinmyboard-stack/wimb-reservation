import type { NextApiRequest, NextApiResponse } from "next";
import { TOSS_AMOUNT } from "@/lib/payment";

// 토스페이먼츠 결제 승인 API 라우트
// POST /api/payments/confirm
// Body: { paymentKey, orderId, amount }
//
// 실제 연동 시:
//   Authorization: Basic base64(TOSS_SECRET_KEY:)
//   POST https://api.tosspayments.com/v1/payments/confirm
//   환경변수: TOSS_SECRET_KEY=test_sk_...
//
// 보안 주의사항:
//   - amount는 프론트 값을 신뢰하지 말고 DB 주문 금액과 비교 검증
//   - TOSS_SECRET_KEY는 NEXT_PUBLIC_ 붙이지 않음 (서버 전용)

type RequestBody = { paymentKey: string; orderId: string; amount: number };
type ResponseBody = { ok: boolean; message?: string };

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseBody>
) {
  if (req.method !== "POST") return res.status(405).end();

  const { paymentKey, orderId, amount } = req.body as RequestBody;
  if (!paymentKey || !orderId || !amount) {
    return res.status(400).json({ ok: false, message: "필수 파라미터가 누락되었습니다." });
  }

  // 금액 검증: 프론트에서 받은 amount가 실제 결제 금액과 일치하는지 확인
  if (Number(amount) !== TOSS_AMOUNT) {
    return res.status(400).json({ ok: false, message: "결제 금액이 올바르지 않습니다." });
  }

  const secretKey = process.env.TOSS_SECRET_KEY;
  if (!secretKey) {
    console.warn("[WIMB] TOSS_SECRET_KEY 미설정 — confirm placeholder 반환");
    return res.status(200).json({ ok: true });
  }

  try {
    const encoded = Buffer.from(`${secretKey}:`).toString("base64");
    const tossRes = await fetch("https://api.tosspayments.com/v1/payments/confirm", {
      method: "POST",
      headers: {
        Authorization: `Basic ${encoded}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ paymentKey, orderId, amount }),
    });

    if (!tossRes.ok) {
      const err = await tossRes.json().catch(() => ({ message: "결제 승인 실패" }));
      return res.status(400).json({ ok: false, message: err.message });
    }

    // TODO: Supabase DB 업데이트 — payment_status: "paid"
    // const { error } = await supabase
    //   .from("reservations")
    //   .update({ status: "paid" })
    //   .eq("order_id", orderId);

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("[WIMB] confirm API 오류:", err);
    return res.status(500).json({ ok: false, message: "서버 오류가 발생했습니다." });
  }
}
