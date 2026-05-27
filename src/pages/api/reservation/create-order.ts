import type { NextApiRequest, NextApiResponse } from "next";
import { generateOrderId, generateCustomerKey } from "@/lib/payment";

// POST /api/reservation/create-order
// Body: { email, orderId?, customerKey? }
// Response: { ok, orderId, customerKey }
//
// 프론트에서 미리 생성한 orderId/customerKey를 받거나, 없으면 서버에서 생성
// TODO: Supabase에 pending 상태 주문 저장
//   INSERT INTO reservations (order_id, customer_key, email, status, amount, currency)
//   VALUES (orderId, customerKey, email, 'pending', 7000, 'KRW')

type RequestBody = { email: string; orderId?: string; customerKey?: string };
type ResponseBody = { ok: boolean; orderId?: string; customerKey?: string; message?: string };

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseBody>
) {
  if (req.method !== "POST") return res.status(405).end();

  const { email, orderId: clientOrderId, customerKey: clientCustomerKey } = req.body as RequestBody;
  if (!email) return res.status(400).json({ ok: false, message: "이메일이 필요합니다." });

  const orderId = clientOrderId ?? generateOrderId();
  const customerKey = clientCustomerKey ?? generateCustomerKey(email);

  // TODO: Supabase DB에 pending 주문 저장

  return res.status(200).json({ ok: true, orderId, customerKey });
}
