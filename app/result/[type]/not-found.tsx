import Link from "next/link";

/**
 * 결과 라우트 한정 404.
 * /result/[type]에서 isResultType 검증을 통과하지 못한 경우 렌더된다.
 * 사용자가 자연스럽게 테스트 시작 또는 메인으로 돌아가도록 안내.
 */
export default function ResultNotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
        결과 없음
      </p>
      <h1 className="mt-5 text-3xl font-bold sm:text-4xl">
        그런 결과 타입은 없어요
      </h1>
      <p className="mt-4 max-w-md text-slate-300">
        유효한 결과는 cursor / codex / claude / copilot 4가지입니다.
        테스트를 시작해서 본인의 유형을 확인해보세요.
      </p>
      <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row">
        <Link
          href="/test"
          aria-label="테스트 시작하기"
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/10 px-6 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          테스트 시작하기
        </Link>
        <Link
          href="/"
          aria-label="메인으로 돌아가기"
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm text-slate-300 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          메인으로
        </Link>
      </div>
    </main>
  );
}
