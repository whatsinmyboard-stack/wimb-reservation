import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Link from "next/link";

type Status = "loading" | "success" | "error";

export default function PaymentSuccess() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("loading");
  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    // 쿼리 파라미터가 준비될 때까지 대기
    if (!router.isReady) return;

    const { pg_token, order_id } = router.query;

    if (!pg_token || !order_id) {
      setStatus("error");
      setErrorMsg("결제 정보가 올바르지 않습니다.");
      return;
    }

    // 카카오페이 결제 승인 API 호출
    fetch("/api/kakaopay/approve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pg_token: pg_token as string,
        order_id: order_id as string,
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) {
          setEmail(data.email ?? "");
          setStatus("success");
        } else {
          setStatus("error");
          setErrorMsg(data.message ?? "결제 승인에 실패했습니다.");
        }
      })
      .catch(() => {
        setStatus("error");
        setErrorMsg("네트워크 오류가 발생했습니다.");
      });
  }, [router.isReady, router.query]);

  return (
    <>
      <Head>
        <title>결제 완료 — WIMB</title>
      </Head>
      <main
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: "linear-gradient(135deg, #f0f4ff 0%, #fdf0f8 50%, #f0f4ff 100%)" }}
      >
        <div
          className="bg-white rounded-2xl shadow-2xl px-10 py-12 max-w-md w-full text-center"
          style={{ boxShadow: "0 24px 80px rgba(0,0,0,0.10), 0 4px 20px rgba(255,45,120,0.08)" }}
        >
          {status === "loading" && (
            <>
              <div className="flex items-center justify-center mb-4">
                <div
                  className="w-10 h-10 rounded-full border-4 border-t-transparent animate-spin"
                  style={{ borderColor: "#FF2D78", borderTopColor: "transparent" }}
                />
              </div>
              <p className="text-gray-500 text-sm">결제를 확인하는 중입니다…</p>
            </>
          )}

          {status === "success" && (
            <>
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 text-2xl"
                style={{ background: "#FFF0F5" }}
              >
                🎉
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                결제가 완료되었습니다!
              </h1>
              <p className="text-gray-500 text-sm mb-1">
                Founding Creator 스팟이 확정되었습니다.
              </p>
              {email && (
                <p className="text-gray-400 text-xs mb-6">
                  확인 메일을 <strong className="text-gray-600">{email}</strong>로 발송했습니다.
                </p>
              )}
              <div
                className="rounded-xl border text-sm divide-y text-left mb-6"
                style={{ borderColor: "#F3E8FF" }}
              >
                {[
                  "얼리 베타 접근권",
                  "런칭 후 평생 50% 할인",
                  "신규 기능 우선 접근",
                  "Founding Creator 뱃지",
                  "WIMB 팀과 직접 피드백 기회",
                ].map((b) => (
                  <div key={b} className="px-4 py-2.5 flex items-center gap-2.5 text-gray-700">
                    <span
                      className="w-4 h-4 rounded-full shrink-0 flex items-center justify-center text-white font-bold"
                      style={{ background: "#FF2D78", fontSize: "9px" }}
                    >
                      ✓
                    </span>
                    {b}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400">
                문의:{" "}
                <a href="mailto:hello@wimb.ai" className="underline hover:text-gray-600">
                  hello@wimb.ai
                </a>
              </p>
            </>
          )}

          {status === "error" && (
            <>
              <div className="text-4xl mb-4">⚠️</div>
              <h1 className="text-xl font-bold text-gray-900 mb-2">결제 처리 오류</h1>
              <p className="text-gray-500 text-sm mb-6">{errorMsg}</p>
              <Link
                href="/"
                className="inline-block py-3 px-6 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #FF2D78 0%, #e0005e 100%)" }}
              >
                다시 시도하기
              </Link>
              <p className="mt-4 text-xs text-gray-400">
                문제가 지속되면{" "}
                <a href="mailto:hello@wimb.ai" className="underline hover:text-gray-600">
                  hello@wimb.ai
                </a>
                로 연락주세요.
              </p>
            </>
          )}
        </div>
      </main>
    </>
  );
}
