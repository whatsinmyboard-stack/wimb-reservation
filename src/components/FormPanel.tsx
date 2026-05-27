"use client";
import { useState } from "react";
import WimbLogo from "./WimbLogo";
import { buildPendingOrder, TOSS_ORDER_NAME, TOSS_AMOUNT, TOSS_CURRENCY } from "@/lib/payment";

// ─────────────────────────────────────────────────────────────────────────────
// 결제 상태 라이프사이클
//   idle → pending → (Toss Payments SDK가 리다이렉트 처리)
//   결제 성공 콜백 → /reservation/success?paymentKey=...&orderId=...&amount=...
//   결제 실패 콜백 → /reservation/fail?orderId=...&code=...&message=...
//
// 토스페이먼츠 연동 설정:
//   .env.local: NEXT_PUBLIC_TOSS_CLIENT_KEY=test_ck_...
//               TOSS_SECRET_KEY=test_sk_...
// ─────────────────────────────────────────────────────────────────────────────

export type PaymentStatus =
  | "idle"
  | "pending"
  | "paid"
  | "failed"
  | "canceled"
  | "email_captured"; // 결제 미연동 상태 — 이메일만 등록된 경우

const PAYMENT_NOT_CONFIGURED = "PAYMENT_NOT_CONFIGURED";

async function handleReservationPayment(email: string): Promise<void> {
  const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY;
  if (!clientKey) throw new Error(PAYMENT_NOT_CONFIGURED);

  // ─── Step 1: 백엔드에서 주문 생성 ──────────────────────────────────────
  const order = buildPendingOrder(email);
  const orderRes = await fetch("/api/reservation/create-order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, orderId: order.orderId, customerKey: order.customerKey }),
  });
  if (!orderRes.ok) throw new Error("주문 생성에 실패했습니다.");
  const { orderId, customerKey } = await orderRes.json() as { orderId: string; customerKey: string };

  // ─── Step 2: 토스페이먼츠 SDK 로드 및 결제 요청 ──────────────────────
  const { loadTossPayments } = await import("@tosspayments/tosspayments-sdk");
  const tossPayments = await loadTossPayments(clientKey);
  const payment = tossPayments.payment({ customerKey });

  await payment.requestPayment({
    method: "CARD",
    amount: { currency: TOSS_CURRENCY, value: TOSS_AMOUNT },
    orderId,
    orderName: TOSS_ORDER_NAME,
    customerEmail: email,
    successUrl: `${window.location.origin}/reservation/success`,
    failUrl: `${window.location.origin}/reservation/fail`,
  });
  // ↑ SDK가 성공/실패 URL로 자동 리다이렉트 — 이 아래 코드는 실행되지 않음
}

const PINK = "#FF1685";

const BENEFITS = [
  "베타 우선 이용 권한",
  "정식 출시 시 50% 할인",
  "새로운 기능 우선 이용",
  "창립 크리에이터 배지",
  "WIMB 팀에 직접 피드백을 전달할 기회",
];

export default function FormPanel() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [status, setStatus] = useState<PaymentStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const validateEmail = (value: string): boolean => {
    if (!value.trim()) {
      setEmailError("이메일 주소를 입력해주세요.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setEmailError("올바른 이메일 형식을 입력해주세요.");
      return false;
    }
    setEmailError("");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) return;

    setStatus("pending");
    setErrorMsg("");

    const normalizedEmail = email.trim().toLowerCase();

    // Step 1: Google Sheets 이메일 등록 (non-blocking — 실패해도 결제 진행)
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalizedEmail }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        console.warn("[WIMB] 이메일 등록 실패:", (data as { message?: string }).message);
      }
    } catch (err) {
      console.warn("[WIMB] 이메일 등록 네트워크 오류:", err);
    }

    // Step 2: 결제 요청
    try {
      await handleReservationPayment(normalizedEmail);
      // 정상 흐름에서는 SDK가 리다이렉트하므로 이 줄에 도달하지 않음
      setStatus("paid");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      if (msg === PAYMENT_NOT_CONFIGURED) {
        // 결제 미연동 상태 — 이메일은 등록됨
        setStatus("email_captured");
      } else {
        setStatus("failed");
        setErrorMsg(msg || "오류가 발생했습니다. 다시 시도해주세요.");
      }
    }
  };

  const isLoading = status === "pending";

  // 이메일 등록 완료 (결제 미연동) 상태 UI
  if (status === "email_captured") {
    return (
      <div className="flex flex-col justify-center px-8 py-10 lg:px-12 lg:py-12 bg-white rounded-l-2xl lg:rounded-r-none rounded-r-2xl">
        <div className="flex lg:hidden mb-6">
          <WimbLogo onDark={false} width={100} />
        </div>
        <div
          className="rounded-2xl px-6 py-8 text-center"
          style={{ background: "#FFF0F6", border: "1px solid #FFCCE3" }}
        >
          <div
            className="mx-auto mb-4 w-12 h-12 rounded-full flex items-center justify-center"
            style={{ background: PINK }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 4h16v16H4z" fill="none" />
              <path d="M20 4H4v1.5l8 5 8-5V4z" fill="white" />
              <path d="M20 7.5l-8 5-8-5V20h16V7.5z" fill="white" opacity="0.6" />
            </svg>
          </div>
          <p className="text-base font-bold mb-1" style={{ color: "#0B0828" }}>
            이메일이 등록되었습니다
          </p>
          <p className="text-sm text-gray-500 leading-relaxed">
            결제 연동을 준비 중입니다.<br />
            오픈 안내는 <strong className="text-gray-700">{email}</strong>로<br />
            보내드릴게요.
          </p>
        </div>
        <button
          onClick={() => { setStatus("idle"); setErrorMsg(""); }}
          className="mt-5 text-sm underline underline-offset-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          돌아가기
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center px-8 py-10 lg:px-12 lg:py-12 bg-white rounded-l-2xl lg:rounded-r-none rounded-r-2xl">

      {/* Mobile logo */}
      <div className="flex lg:hidden mb-6">
        <WimbLogo onDark={false} width={100} />
      </div>

      {/* Badge */}
      <div className="mb-4">
        <span
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
          style={{ background: "#FFF0F6", color: PINK }}
        >
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: PINK }} />
          창립 크리에이터 3,000명 한정
        </span>
      </div>

      {/* Headline */}
      <div className="mb-5">
        <h1 className="text-[1.6rem] font-bold leading-tight" style={{ color: "#0B0828" }}>
          베타 우선 이용권을<br />확보하세요
        </h1>
        <p className="mt-2 text-sm text-gray-500 leading-relaxed">
          6월 15일까지 창립 크리에이터 자리를 예약하고,<br />
          정식 출시 시 50% 할인 혜택을 받아보세요.
        </p>
      </div>

      {/* Price highlight box */}
      <div
        className="mb-5 rounded-2xl px-5 py-4 flex items-center justify-between gap-4"
        style={{ background: "#FFF0F6", border: "1px solid #FFCCE3" }}
      >
        <div className="min-w-0">
          <p className="text-[11px] font-medium mb-0.5" style={{ color: PINK }}>1회성 예약 결제 · 정기구독 아님</p>
          <p className="text-sm font-semibold" style={{ color: "#0B0828" }}>
            창립 크리에이터 자리를 예약하세요
          </p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-3xl font-black" style={{ color: PINK }}>₩6,500</span>
        </div>
      </div>

      {/* Benefits */}
      <p className="text-xs font-semibold text-gray-500 mb-2.5 uppercase tracking-wider">창립 크리에이터 혜택</p>
      <ul className="mb-6 space-y-2.5">
        {BENEFITS.map((b) => (
          <li key={b} className="flex items-center gap-2.5 text-sm text-gray-700">
            <span
              className="shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-white"
              style={{ background: PINK, fontSize: "9px", fontWeight: 700 }}
              aria-hidden="true"
            >✓</span>
            {b}
          </li>
        ))}
      </ul>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3" noValidate>
        <div>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="이메일 주소를 입력해주세요"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) validateEmail(e.target.value);
              if (status === "failed") { setStatus("idle"); setErrorMsg(""); }
            }}
            className="w-full rounded-full px-5 py-3.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all"
            style={{
              background: "#F1F1F3",
              border: `1.5px solid ${emailError ? PINK : "transparent"}`,
              boxShadow: emailError ? `0 0 0 3px rgba(255,22,133,0.12)` : "none",
            }}
            disabled={isLoading}
            aria-label="이메일 주소"
            aria-describedby={emailError ? "email-error" : undefined}
            aria-invalid={!!emailError}
          />
          {emailError && (
            <p id="email-error" role="alert" className="mt-1.5 ml-2 text-xs font-medium" style={{ color: PINK }}>
              {emailError}
            </p>
          )}
        </div>

        {status === "failed" && errorMsg && (
          <p role="alert" className="text-sm rounded-2xl px-4 py-3 font-medium" style={{ background: "#FFF0F6", color: "#C0003A" }}>
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          style={{ background: `linear-gradient(135deg, ${PINK} 0%, #d4006e 100%)` }}
        >
          {isLoading ? (
            <>
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
              결제 준비 중…
            </>
          ) : (
            "내 자리 예약하기 · ₩6,500"
          )}
        </button>
      </form>

      {/* Fine print */}
      <p className="mt-3 text-[11px] text-gray-400 text-center leading-relaxed">
        ₩6,500의 1회성 예약 결제이며, 정기 구독이 아닙니다.<br />
        정식 출시 50% 할인은 적용 가능한 WIMB 유료 플랜에 제공됩니다.<br />
        베타 이용 권한이 제공되기 전에는 결제일로부터 7일 이내 환불을 요청할 수 있습니다.<br />
        베타 이용 권한 또는 창립 크리에이터 혜택이 제공된 이후에는 환불이 제한될 수 있습니다.
      </p>

      {/* Legal links */}
      <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] text-gray-400">
        <a href="/terms" className="hover:text-gray-600 transition-colors underline underline-offset-2">이용약관</a>
        <span aria-hidden="true">·</span>
        <a href="/privacy" className="hover:text-gray-600 transition-colors underline underline-offset-2">개인정보처리방침</a>
        <span aria-hidden="true">·</span>
        <a href="/refund" className="hover:text-gray-600 transition-colors underline underline-offset-2">환불정책</a>
        <span aria-hidden="true">·</span>
        <a href="mailto:hello@wimb.ai" className="hover:text-gray-600 transition-colors underline underline-offset-2">문의하기</a>
      </div>
    </div>
  );
}
