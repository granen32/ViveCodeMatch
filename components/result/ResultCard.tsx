import type { ResultDetail } from "@/types/test";
import ResultIllustration from "@/components/result/ResultIllustration";

interface ResultCardProps {
  result: ResultDetail;
  className?: string;
}

/**
 * 결과 상세 카드 (Server Component, 표시 전용).
 *
 * - 타입별 그라디언트 바 / accent 텍스트 컬러 (지침 §11)
 * - 카드형 + glassmorphism (지침 §10)
 * - 색상 외에 title/subtitle/description으로 결과 구분 (지침 §15 접근성)
 * - 결과별 인라인 SVG 일러스트레이션 (외부 이미지 의존 없음)
 *
 * 주의: 일러스트는 한 번만 렌더한다. 같은 그라디언트 id가 페이지에
 * 두 번 존재하면 일부 브라우저(Safari/iOS)에서 fill="url(#id)"가
 * 빈 채로 그려질 수 있다. 반응형 크기는 CSS class로 처리.
 */
export function ResultCard({ result, className = "" }: ResultCardProps) {
  return (
    <article
      aria-labelledby={`result-${result.type}-title`}
      className={[
        "rounded-2xl border border-white/10 bg-white/5 p-8 shadow-xl backdrop-blur sm:p-10",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        aria-hidden="true"
        className={`h-1.5 w-16 rounded-full bg-gradient-to-r ${result.theme.from} ${result.theme.to}`}
      />

      <div className="mt-6 flex items-start gap-5 sm:gap-6">
        <ResultIllustration
          type={result.type}
          size={88}
          className="h-[88px] w-[88px] shrink-0 sm:h-28 sm:w-28"
        />
        <div className="min-w-0 flex-1">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
            {result.subtitle}
          </p>
          <h1
            id={`result-${result.type}-title`}
            className={`mt-2 text-3xl font-bold leading-tight sm:text-4xl ${result.theme.accent}`}
          >
            {result.title}
          </h1>
        </div>
      </div>

      <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-slate-200 sm:text-lg">
        {result.description}
      </p>
    </article>
  );
}

export default ResultCard;
