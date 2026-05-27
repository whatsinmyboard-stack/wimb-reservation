import Head from "next/head";
import Link from "next/link";

export default function PaymentFail() {
  return (
    <>
      <Head>
        <title>결제 실패 — WIMB</title>
      </Head>
      <main
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: "linear-gradient(135deg, #f0f4ff 0%, #fdf0f8 50%, #f0f4ff 100%)" }}
      >
        <div
          className="bg-white rounded-2xl shadow-2xl px-10 py-12 max-w-md w-full text-center"
          style={{ boxShadow: "0 24px 80px rgba(0,0,0,0.10)" }}
        >
          <div className="text-4xl mb-4">❌</div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">결제에 실패했습니다</h1>
          <p className="text-gray-500 text-sm mb-8">
            다시 시도하시거나{" "}
            <a
              href="mailto:hello@wimb.ai"
              className="font-medium underline hover:text-gray-700 transition-colors"
              style={{ color: "#FF2D78" }}
            >
              hello@wimb.ai
            </a>
            로 문의해주세요.
          </p>
          <Link
            href="/"
            className="inline-block py-3 px-8 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
            style={{ background: "linear-gradient(135deg, #FF2D78 0%, #e0005e 100%)" }}
          >
            다시 시도하기
          </Link>
        </div>
      </main>
    </>
  );
}
