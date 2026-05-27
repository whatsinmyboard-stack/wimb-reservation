import type { NextApiRequest, NextApiResponse } from "next";

// TODO: 토스페이먼츠 연동 시 실제 구현
//
// 역할:
//   - /reservation/success 페이지에서 호출
//   - 토스페이먼츠 결제 승인 API 호출하여 결제 확정
//   - DB 주문 상태를 "paid" 로 업데이트
//
// 토스페이먼츠 결제 승인 API:
//   POST https://api.tosspayments.com/v1/payments/confirm
//   Authorization: Basic base64(시크릿키:)
//   Body: { paymentKey, orderId, amount }
//
// 주의사항:
//   - amount 는 프론트에서 받은 값을 그대로 신뢰하지 말고 DB 주문 금액과 반드시 비교 검증
//   - 시크릿키는 절대 프론트엔드에 노출하지 말 것 (NEXT_PUBLIC_ 붙이지 않음)
//   - 환경 변수: TOSS_SECRET_KEY=test_sk_...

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

  // TODO: 아래 주석 해제 후 실제 구현
  //
  // const secretKey = process.env.TOSS_SECRET_KEY!;
  // const encoded = Buffer.from(`${secretKey}:`).toString("base64");
  //
  // const tossRes = await fetch("https://api.tosspayments.com/v1/payments/confirm", {
  //   method: "POST",
  //   headers: {
  //     Authorization: `Basic ${encoded}`,
  //     "Content-Type": "application/json",
  //   },
  //   body: JSON.stringify({ paymentKey, orderId, amount }),
  // });
  //
  // if (!tossRes.ok) {
  //   const err = await tossRes.json();
  //   return res.status(400).json({ ok: false, message: err.message });
  // }
  //
  // TODO: DB 업데이트 — payment_status: "paid"
  // await supabase.from("reservations").update({ status: "paid" }).eq("order_id", orderId);

  console.log("[WIMB] confirm placeholder called:", { orderId, amount });
  return res.status(200).json({ ok: true });
}
