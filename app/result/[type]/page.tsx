import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isResultType, results, RESULT_TYPES } from "@/data/results";
import ResultCard from "@/components/result/ResultCard";
import ScoreDonut from "@/components/result/ScoreDonut";
import ShareButtons from "@/components/result/ShareButtons";

/**
 * /result/[type] — 결과 페이지 (Server Component).
 *
 * - params.type을 isResultType으로 검증, 실패 시 notFound()
 * - results[type] 메타데이터만으로 결과 카드 렌더 (ADR-001 Option A)
 * - 본인 분포 도넛은 Client Component(ScoreDonut)가 localStorage에서 읽어 보강
 * - 공유 액션은 Client Component(ShareButtons)로 분리
 */

type Params = Promise<{ type: string }>;

interface ResultPageProps {
  params: Params;
}

export async function generateMetadata({
  params,
}: ResultPageProps): Promise<Metadata> {
  const { type } = await params;
  if (!isResultType(type)) {
    return {
      title: "결과를 찾을 수 없어요 · VibeCode Match",
    };
  }
  const r = results[type];
  const title = `${r.title} · VibeCode Match`;
  return {
    title,
    description: r.description,
    openGraph: {
      title,
      description: r.description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: r.description,
    },
  };
}

/**
 * 4개의 결과 타입을 빌드 타임에 사전 렌더링.
 * 그 외 [type]은 notFound로 떨어진다.
 */
export function generateStaticParams(): Array<{ type: string }> {
  return RESULT_TYPES.map((type) => ({ type }));
}

export default async function ResultPage({ params }: ResultPageProps) {
  const { type } = await params;
  if (!isResultType(type)) notFound();

  const result = results[type];

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col px-6 py-12 sm:py-16">
      <p className="text-center text-xs uppercase tracking-[0.3em] text-slate-400">
        VibeCode Match · 결과
      </p>

      <section className="mt-6">
        <ResultCard result={result} />
      </section>

      <section className="mt-6" aria-label="점수 분포">
        <ScoreDonut expectedType={type} />
      </section>

      <section className="mt-10" aria-label="결과 공유 및 다시하기">
        <ShareButtons result={result} />
      </section>

      <p className="mt-12 text-center text-sm text-slate-400">
        다른 사람도 자기 유형이 궁금할까?{" "}
        <Link
          href="/"
          className="underline decoration-white/30 underline-offset-4 transition hover:text-white"
        >
          메인으로
        </Link>
      </p>
    </main>
  );
}
