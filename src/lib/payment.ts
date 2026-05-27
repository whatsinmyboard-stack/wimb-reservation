export const TOSS_ORDER_NAME = "WIMB 창립 크리에이터 예약";
export const TOSS_AMOUNT = 6500;
export const TOSS_CURRENCY = "KRW" as const;

export interface PendingOrder {
  orderId: string;
  customerKey: string;
  email: string;
  amount: number;
  currency: typeof TOSS_CURRENCY;
  status: "pending";
  createdAt: number;
}

export function generateOrderId(): string {
  return `wimb-founder-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function generateCustomerKey(email: string): string {
  const encoded = btoa(unescape(encodeURIComponent(email)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "")
    .slice(0, 20);
  return `cust-${encoded}-${Date.now()}`;
}

export function buildPendingOrder(email: string): PendingOrder {
  return {
    orderId: generateOrderId(),
    customerKey: generateCustomerKey(email),
    email,
    amount: TOSS_AMOUNT,
    currency: TOSS_CURRENCY,
    status: "pending",
    createdAt: Date.now(),
  };
}
