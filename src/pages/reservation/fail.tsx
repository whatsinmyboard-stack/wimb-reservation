import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";

// 토스페이먼츠 failUrl 콜백 페이지
// 쿼리 파라미터: orderId, code, message (Toss가 자동 주입)
// 결제 취소(PAY_PROCESS_CANCELED) 및 오류(CARD_DECLINED 등) 모두 이 페이지로 도달

const PINK = "#FF1685";

export default function ReservationFail() {
  const router = useRouter();
  const { orderId } = router.query;

  return (
    <>
      <Head>
        <title>결제 실패 — WIMB</title>
      </Head>
      <main
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: "#F4F2F7" }}
      >
        <div
          className="w-full max-w-md rounded-3xl bg-white px-10 py-12 text-center"
          style={{ boxShadow: "0 20px 60px rgba(11,8,40,0.10)" }}
        >
          {/* 아이콘 */}
          <div className="mx-auto mb-6 w-16 h-16 rounded-full flex items-center justify-center bg-gray-100">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="10" fill="#CBD5E1" />
              <path d="M8 8l8 8M16 8l-8 8" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold mb-3" style={{ color: "#0B0828" }}>
            결제가 완료되지 않았습니다.
          </h1>
          <p className="text-sm text-gray-500 leading-relaxed mb-8">
            결제가 취소되었거나 오류가 발생했습니다.<br />
            다시 시도해 주세요.
          </p>

          {orderId && (
            <p className="text-xs text-gray-400 mb-6">
              주문 번호: <span className="font-mono text-gray-500">{orderId}</span>
            </p>
          )}

          <div className="space-y-3">
            <Link
              href="/"
              className="block w-full py-4 rounded-full text-sm font-semibold text-white text-center transition-all hover:opacity-90"
              style={{ background: `linear-gradient(135deg, ${PINK} 0%, #d4006e 100%)` }}
            >
              다시 예약하기
            </Link>
            <a
              href="mailto:hello@wimb.ai"
              className="block text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              문제가 계속되면 hello@wimb.ai로 문의해 주세요
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
