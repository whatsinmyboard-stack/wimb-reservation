import Head from "next/head";
import Link from "next/link";

const PINK = "#FF1685";

export default function Terms() {
  return (
    <>
      <Head>
        <title>이용약관 — WIMB</title>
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

          <h1 className="text-2xl font-bold mb-1" style={{ color: "#0B0828" }}>이용약관</h1>
          <p className="text-xs text-gray-400 mb-8">최종 업데이트: 2025년 6월 · 정식 약관 준비 중</p>

          <div className="space-y-6 text-sm text-gray-700 leading-relaxed">

            <div
              className="rounded-2xl px-5 py-4 text-xs"
              style={{ background: "#FFF8E7", border: "1px solid #FFE599" }}
            >
              <p className="font-semibold text-amber-700 mb-1">안내</p>
              <p className="text-amber-700">
                현재 이용약관은 초안입니다. 정식 서비스 출시 전 최종본으로 업데이트될 예정입니다.
                중요한 변경 사항은 등록된 이메일로 사전 고지합니다.
              </p>
            </div>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">1. 서비스 개요</h2>
              <p>
                와키스(이하 "회사")가 운영하는 WIMB는 크리에이터를 위한 비주얼 퍼스트 AI 협업 워크스페이스
                서비스입니다. 본 약관은 WIMB 창립 크리에이터 예약 서비스 이용에 관한 조건을 규정합니다.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">2. 예약 결제</h2>
              <p>
                창립 크리에이터 예약은 $5(미화)의 1회성 결제입니다. 정기 구독 결제가 아니며,
                결제 완료 시 창립 크리에이터 혜택(베타 우선 이용 권한, 정식 출시 50% 할인 등)이 부여됩니다.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">3. 혜택 제공</h2>
              <p>
                창립 크리에이터 혜택은 베타 서비스 오픈 시 등록된 이메일로 순차적으로 제공됩니다.
                혜택 제공 시기는 서비스 개발 진행 상황에 따라 변경될 수 있으며, 변경 시 사전에 고지합니다.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">4. 할인 혜택 조건</h2>
              <p>
                정식 출시 시 50% 할인은 적용 가능한 WIMB 유료 플랜에 한해 제공됩니다.
                특정 프로모션 플랜 또는 무료 플랜에는 적용되지 않을 수 있습니다.
                "평생" 또는 "영구" 할인이 아니며, 구체적인 적용 기간 및 조건은 정식 출시 시 공지합니다.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">5. 개인정보</h2>
              <p>
                이용자의 개인정보 처리에 관한 사항은{" "}
                <Link href="/privacy" className="underline" style={{ color: PINK }}>
                  개인정보처리방침
                </Link>
                을 참고해 주세요.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-gray-900 mb-2">6. 문의</h2>
              <p>
                이용약관에 관한 문의는{" "}
                <a href="mailto:hello@wimb.ai" className="underline" style={{ color: PINK }}>
                  hello@wimb.ai
                </a>
                로 접수해 주세요.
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
