import Link from "next/link";

/**
 * 전역 404 페이지.
 * App Router는 일치하지 않는 경로에 대해 이 컴포넌트를 렌더한다.
 */
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">404</p>
      <h1 className="mt-5 text-3xl font-bold sm:text-4xl">
        페이지를 찾을 수 없어요
      </h1>
      <p className="mt-4 text-slate-300">
        주소가 잘못되었거나 페이지가 옮겨졌을 수 있어요.
      </p>
      <Link
        href="/"
        aria-label="메인으로 돌아가기"
        className="mt-10 inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/10 px-6 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
      >
        ← 메인으로
      </Link>
    </main>
  );
}
