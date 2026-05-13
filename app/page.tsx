import Link from "next/link";
import { results, RESULT_TYPES } from "@/data/results";

/**
 * 메인 페이지 (PROJECT_GUIDELINES §9).
 * Server Component — 클라이언트 상태 없음.
 *
 * 포함 요소: 히어로 / 테스트 시작 버튼 / 결과 타입 미리보기 / 기능 소개.
 * 메인 → /test 진입은 "버튼 클릭" 방식 (ADR-001 보너스 결정).
 */

const features = [
  {
    title: "12개 질문",
    description: "한 번에 한 문제씩, 진행률을 보면서 부담 없이 진행해요.",
  },
  {
    title: "4가지 결과 타입",
    description: "AI 코딩 스타일을 그라디언트 카드로 정리해서 보여줘요.",
  },
  {
    title: "결과 공유",
    description: "URL 복사와 Web Share API로 친구에게 바로 보낼 수 있어요.",
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-16 sm:py-24">
      {/* Hero */}
      <section className="flex flex-col items-center text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
          VibeCode Match
        </p>
        <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-6xl">
          나랑 찰떡인{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
            AI 코딩 도구
          </span>
          는?
        </h1>
        <p className="mt-5 max-w-xl text-base text-slate-300 sm:text-lg">
          12개의 질문으로 알아보는 나의 AI 코딩 파트너 유형
        </p>
        <Link
          href="/test"
          aria-label="테스트 시작하기"
          className="mt-10 inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/10 px-7 py-3 text-base font-medium text-white shadow-xl backdrop-blur transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          테스트 시작하기
        </Link>
      </section>

      {/* 결과 타입 미리보기 */}
      <section className="mt-20 sm:mt-24" aria-labelledby="preview-heading">
        <h2
          id="preview-heading"
          className="text-center text-sm font-medium uppercase tracking-widest text-slate-400"
        >
          어떤 타입이 나올까?
        </h2>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RESULT_TYPES.map((type) => {
            const r = results[type];
            return (
              <li
                key={type}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur"
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${r.theme.from} ${r.theme.to}`}
                />
                <h3 className={`mt-4 text-lg font-semibold ${r.theme.accent}`}>
                  {r.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{r.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 line-clamp-4">
                  {r.description}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 기능 소개 */}
      <section className="mt-20" aria-labelledby="features-heading">
        <h2
          id="features-heading"
          className="text-center text-sm font-medium uppercase tracking-widest text-slate-400"
        >
          이런 점이 좋아요
        </h2>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {features.map((f) => (
            <li
              key={f.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur"
            >
              <h3 className="text-base font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {f.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-20 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} VibeCode Match
      </footer>
    </main>
  );
}
