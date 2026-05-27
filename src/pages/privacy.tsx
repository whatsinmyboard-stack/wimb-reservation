import Head from "next/head";
import Link from "next/link";

const PINK = "#FF1685";

export default function Privacy() {
  return (
    <>
      <Head>
        <title>개인정보처리방침 — WIMB</title>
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

          <h1 className="text-2xl font-bold mb-1" style={{ color: "#0B0828" }}>개인정보처리방침</h1>
          <p className="text-xs text-gray-400 mb-8">최종 업데이트: 2025년 6월 · 정식 방침 준비 중</p>

          <div className="space-y-6 text-sm text-gray-700 leading-relaxed">

            <div
              className="rounded-2xl px-5 py-4 text-xs"
              style={{ background: "#FFF8E7", border: "1px solid #FFE599" }}
            >
              <p className="font-semibold text-amber-700 mb-1">안내</p>
              <p className="text-amber-700">
                현재 개인정보처리방침은 초안입니다. 정식 서비스 출시 전 최종본으로 업데이트될 예정입니다.
              </p>
            </div>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">1. 개인정보 수집 항목</h2>
              <p>
                회사는 창립 크리에이터 예약 서비스 제공을 위해 다음의 개인정보를 수집합니다.
              </p>
              <ul className="mt-2 ml-4 space-y-1 list-disc text-gray-600">
                <li>이메일 주소 (필수)</li>
                <li>결제 정보 (결제 대행사를 통해 처리되며, 회사는 카드 번호를 직접 저장하지 않습니다)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">2. 개인정보 수집 및 이용 목적</h2>
              <ul className="ml-4 space-y-1 list-disc text-gray-600">
                <li>창립 크리에이터 예약 처리 및 결제 확인</li>
                <li>베타 서비스 오픈 시 안내 이메일 발송</li>
                <li>서비스 관련 중요 공지 전달</li>
              </ul>
            </section>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">3. 개인정보 보유 기간</h2>
              <p>
                수집된 개인정보는 서비스 제공 기간 동안 보유하며, 이용자의 삭제 요청 또는
                서비스 종료 시 지체 없이 파기합니다. 단, 관련 법령에 따라 일정 기간 보존이
                필요한 경우 해당 기간 동안 보유합니다.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">4. 개인정보 제3자 제공</h2>
              <p>
                회사는 이용자의 동의 없이 개인정보를 제3자에게 제공하지 않습니다.
                단, 결제 처리를 위해 토스페이먼츠 등 결제 대행사에 필요한 정보가 제공될 수 있습니다.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">5. 이용자 권리</h2>
              <p>
                이용자는 언제든지 자신의 개인정보에 대한 열람, 수정, 삭제를 요청할 수 있습니다.
                요청은{" "}
                <a href="mailto:hello@wimb.ai" className="underline" style={{ color: PINK }}>
                  hello@wimb.ai
                </a>
                로 접수해 주세요.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">6. 개인정보 보호책임자</h2>
              <p>
                개인정보 보호책임자: 박지우 (hello@wimb.ai)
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
