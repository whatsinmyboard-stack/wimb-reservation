import Head from "next/head";
import FormPanel from "@/components/FormPanel";
import BrandPanel from "@/components/BrandPanel";

const BUSINESS = {
  company: "와키스",
  ceo: "박지우",
  regNumber: "249-01-03730",
  commRegNumber: "신고 완료 후 기재 예정",
  address: "경기도 성남시 분당구 서현로 192, 야베스밸리빌딩 3층 (서현동)",
  phone: "070-4007-2771",
  email: "hello@wimb.ai",
};

export default function Home() {
  return (
    <>
      <Head>
        <title>WIMB — 창립 크리에이터 예약</title>
        <meta
          name="description"
          content="WIMB 창립 크리에이터 자리를 예약하세요. 베타 우선 이용 권한과 정식 출시 시 50% 할인 혜택을 받아보세요. 3,000명 한정."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="WIMB — 창립 크리에이터 예약" />
        <meta property="og:description" content="$5 1회성 예약으로 창립 크리에이터 자리를 확보하세요. 6월 15일 마감." />
        <meta property="og:type" content="website" />
      </Head>

      <main
        className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
        style={{ background: "#F4F2F7" }}
      >
        {/* Split card */}
        <div
          className="w-full max-w-4xl rounded-3xl overflow-hidden"
          style={{ boxShadow: "0 28px 80px rgba(11,8,40,0.12), 0 4px 24px rgba(255,22,133,0.07)" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[58%_42%]">
            <FormPanel />
            <BrandPanel />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 w-full max-w-4xl" aria-label="사업자 정보 및 법적 링크">
          <div
            className="rounded-2xl px-6 py-5 mb-3"
            style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(8px)" }}
          >
            <dl className="flex flex-wrap gap-x-6 gap-y-1.5 text-xs">
              {([
                ["상호명", BUSINESS.company],
                ["대표자", BUSINESS.ceo],
                ["사업자등록번호", BUSINESS.regNumber],
                ["통신판매업 신고번호", BUSINESS.commRegNumber],
                ["전화번호", BUSINESS.phone],
              ] as [string, string][]).map(([label, value]) => (
                <div key={label} className="flex gap-1.5">
                  <dt className="text-gray-400 shrink-0">{label}</dt>
                  <dd className="text-gray-600 font-medium">{value}</dd>
                </div>
              ))}
              <div className="w-full flex gap-1.5">
                <dt className="text-gray-400 shrink-0">사업장 주소</dt>
                <dd className="text-gray-600 font-medium">{BUSINESS.address}</dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="text-gray-400 shrink-0">고객센터</dt>
                <dd className="text-gray-600 font-medium">
                  <a href={`mailto:${BUSINESS.email}`} className="underline hover:text-gray-800 transition-colors">
                    {BUSINESS.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-gray-400">
            <p>© 와키스 (WIMB). All rights reserved.</p>
            <nav className="flex items-center gap-3" aria-label="법적 링크">
              <a href="mailto:hello@wimb.ai" className="hover:text-gray-600 transition-colors">문의하기</a>
              <span aria-hidden="true">·</span>
              <a href="/privacy" className="hover:text-gray-600 transition-colors">개인정보처리방침</a>
              <span aria-hidden="true">·</span>
              <a href="/terms" className="hover:text-gray-600 transition-colors">이용약관</a>
              <span aria-hidden="true">·</span>
              <a href="/refund" className="hover:text-gray-600 transition-colors">환불정책</a>
            </nav>
          </div>
        </footer>
      </main>
    </>
  );
}
