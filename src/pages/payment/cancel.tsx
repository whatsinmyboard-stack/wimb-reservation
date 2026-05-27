import Head from "next/head";
import Link from "next/link";

export default function PaymentCancel() {
  return (
    <>
      <Head>
        <title>결제 취소 — WIMB</title>
      </Head>
      <main
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: "linear-gradient(135deg, #f0f4ff 0%, #fdf0f8 50%, #f0f4ff 100%)" }}
      >
        <div
          className="bg-white rounded-2xl shadow-2xl px-10 py-12 max-w-md w-full text-center"
          style={{ boxShadow: "0 24px 80px rgba(0,0,0,0.10)" }}
        >
          <div className="text-4xl mb-4">↩️</div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">결제가 취소되었습니다</h1>
          <p className="text-gray-500 text-sm mb-1">
            예약 요청은 저장되었지만, Founding Creator 스팟이 아직 확정되지 않았습니다.
          </p>
          <p className="text-gray-400 text-xs mb-8">
            언제든지 다시 돌아와 결제를 완료하실 수 있습니다.
          </p>
          <Link
            href="/"
            className="inline-block py-3 px-8 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
            style={{ background: "linear-gradient(135deg, #FF2D78 0%, #e0005e 100%)" }}
          >
            다시 예약하기
          </Link>
          <p className="mt-6 text-xs text-gray-400">
            문의:{" "}
            <a href="mailto:hello@wimb.ai" className="underline hover:text-gray-600">
              hello@wimb.ai
            </a>
          </p>
        </div>
      </main>
    </>
  );
}
