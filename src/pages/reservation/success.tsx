import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

// 토스페이먼츠 successUrl 콜백 페이지
// 쿼리 파라미터: paymentKey, orderId, amount (Toss가 자동 주입)
// → POST /api/payments/confirm 호출 → 서버에서 Toss 결제 승인 + DB 업데이트

const PINK = "#FF1685";

export default function ReservationSuccess() {
  const router = useRouter();
  const { orderId, mock } = router.query;
  const [confirmed, setConfirmed] = useState<"idle" | "loading" | "done" | "error">("idle");

  useEffect(() => {
    const { paymentKey, orderId: oid, amount } = router.query;

    // mock=true 인 경우 (테스트 모드) — confirm API 호출 생략
    if (mock === "true") {
      setConfirmed("done");
      return;
    }

    if (!paymentKey || !oid || !amount) return;
    setConfirmed("loading");

    fetch("/api/payments/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentKey, orderId: oid, amount: Number(amount) }),
    })
      .then((r) => r.json())
      .then((data: { ok: boolean }) => setConfirmed(data.ok ? "done" : "error"))
      .catch(() => setConfirmed("error"));
  }, [router.query, mock]);

  return (
    <>
      <Head>
        <title>예약 완료 — WIMB</title>
      </Head>
      <main
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: "#F4F2F7" }}
      >
        <div
          className="w-full max-w-md rounded-3xl bg-white px-10 py-12 text-center"
          style={{ boxShadow: "0 20px 60px rgba(11,8,40,0.10)" }}
        >
          {/* 체크 아이콘 */}
          <div
            className="mx-auto mb-6 w-16 h-16 rounded-full flex items-center justify-center"
            style={{ background: "#FFF0F6" }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="10" fill={PINK} />
              <path
                d="M7 12.5l3.5 3.5 6-7"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h1 className="text-2xl font-bold mb-3" style={{ color: "#0B0828" }}>
            예약이 완료되었습니다.
          </h1>
          <p className="text-sm text-gray-500 leading-relaxed mb-2">
            창립 크리에이터 자리를 예약해주셔서 감사합니다.
          </p>
          <p className="text-sm text-gray-500 leading-relaxed mb-6">
            베타 이용 안내와 출시 소식은 입력하신 이메일로 보내드릴게요.
          </p>

          {orderId && (
            <p className="text-xs text-gray-400 mb-6">
              주문 번호: <span className="font-mono text-gray-500">{orderId}</span>
            </p>
          )}

          {confirmed === "error" && (
            <p className="mb-5 text-xs rounded-xl px-4 py-3" style={{ background: "#FFF0F6", color: "#C0003A" }}>
              결제 확인 중 오류가 발생했습니다.{" "}
              <a href="mailto:hello@wimb.ai" className="underline">hello@wimb.ai</a>로 문의해 주세요.
            </p>
          )}

          <Link
            href="/"
            className="block w-full py-4 rounded-full text-sm font-semibold text-white text-center transition-all hover:opacity-90"
            style={{ background: `linear-gradient(135deg, ${PINK} 0%, #d4006e 100%)` }}
          >
            WIMB로 돌아가기
          </Link>
        </div>
      </main>
    </>
  );
}
