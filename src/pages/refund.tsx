import Head from "next/head";
import Link from "next/link";

const PINK = "#FF1685";

export default function RefundPolicy() {
  return (
    <>
      <Head>
        <title>환불정책 — WIMB</title>
      </Head>

      <main
        className="min-h-screen px-4 py-12"
        style={{ background: "#F4F2F7" }}
      >
        <div
          className="mx-auto w-full max-w-2xl rounded-3xl bg-white px-8 py-10 md:px-12 md:py-12"
          style={{ boxShadow: "0 20px 60px rgba(11,8,40,0.08)" }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs mb-8 transition-colors"
            style={{ color: PINK }}
          >
            ← 예약 페이지로 돌아가기
          </Link>

          <h1 className="text-2xl font-bold mb-1" style={{ color: "#0B0828" }}>환불정책</h1>
          <p className="text-xs text-gray-400 mb-8">최종 업데이트: 2025년 6월</p>

          <div className="space-y-6 text-sm text-gray-700 leading-relaxed">

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">1. 상품 안내</h2>
              <p>
                본 상품(WIMB 창립 크리에이터 예약)은 WIMB의 창립 크리에이터 자리를 예약하기 위한
                <strong> 1회성 예약 결제</strong>입니다. 정기 구독 결제가 아닙니다.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">2. 환불 가능 기간</h2>
              <p>
                베타 이용 권한, 창립 크리에이터 배지 또는 기타 디지털 서비스 혜택이 제공되기 전까지는
                <strong> 결제일로부터 7일 이내</strong>에 전액 환불을 요청하실 수 있습니다.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">3. 환불 제한</h2>
              <p>
                베타 이용 권한, 창립 크리에이터 혜택 또는 기타 디지털 서비스 혜택이 제공된 이후에는
                전자상거래 등에서의 소비자보호에 관한 법률 제17조 제2항 제5호에 따라 환불이 제한될 수 있습니다.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">4. 환불 신청 방법</h2>
              <p>
                환불 문의는{" "}
                <a href="mailto:hello@wimb.ai" className="underline" style={{ color: PINK }}>
                  hello@wimb.ai
                </a>
                로 접수해 주세요. 신청 시 결제에 사용한 이메일 주소와 주문 번호를 함께 기재해 주시면
                더 빠르게 처리해 드릴 수 있습니다.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">5. 서비스 변경 및 취소</h2>
              <p>
                WIMB은 불가피한 사유(서비스 개발 중단, 법적 요건 등)로 인해 서비스 출시가 어려워질 경우,
                예약 결제 금액을 전액 환불해 드립니다. 이 경우 등록된 이메일로 사전 고지합니다.
              </p>
            </section>

          </div>

          <div className="mt-10 pt-6 border-t border-gray-100 text-xs text-gray-400">
            <p>사업자: 와키스 · 대표: 박지우 · 사업자등록번호: 249-01-03730</p>
            <p className="mt-1">고객센터: hello@wimb.ai · 070-4007-2771</p>
          </div>
        </div>
      </main>
    </>
  );
}
