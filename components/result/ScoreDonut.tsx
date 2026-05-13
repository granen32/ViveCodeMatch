"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { LastResult, ResultType } from "@/types/test";
import { loadLastResult } from "@/lib/storage";
import { results, RESULT_TYPES } from "@/data/results";

interface ScoreDonutProps {
  /** /result/[type]의 URL params.type. 저장된 결과와 일치할 때만 도넛을 표시 */
  expectedType: ResultType;
}

/** 도넛 segment 색상 — Tailwind 클래스 대신 SVG에 직접 hex 주입 */
const gradients: Record<ResultType, { from: string; to: string }> = {
  cursor: { from: "#10b981", to: "#06b6d4" },
  codex: { from: "#3b82f6", to: "#6366f1" },
  claude: { from: "#f59e0b", to: "#f97316" },
  copilot: { from: "#8b5cf6", to: "#a855f7" },
};

const TOTAL_QUESTIONS = 12;
const RADIUS = 40;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * 결과 페이지에 본인 답변 분포를 도넛 + 범례로 보여주는 카드 (Client).
 *
 * - 저장된 결과(saveLastResult)가 있고 URL의 type과 일치할 때만 도넛 표시
 * - 그 외에는 "공유 링크로 보고 있다" CTA로 대체 (사적 분포 정보 차단)
 * - 외부 차트 라이브러리 없이 인라인 SVG로만 그림 (지침 §17)
 */
export function ScoreDonut({ expectedType }: ScoreDonutProps) {
  const [saved, setSaved] = useState<LastResult | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSaved(loadLastResult());
    setHydrated(true);
  }, []);

  // hydration mismatch 방지: 첫 렌더는 placeholder 유지
  if (!hydrated) {
    return (
      <div
        aria-hidden="true"
        className="min-h-[200px] rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur sm:p-8"
      />
    );
  }

  // 저장된 결과 없거나, URL type과 안 맞음 → CTA
  if (!saved || saved.type !== expectedType) {
    return (
      <section
        aria-label="공유 받은 결과 안내"
        className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center shadow-xl backdrop-blur sm:p-8"
      >
        <h2 className="text-base font-semibold text-white">
          이 결과는 공유 링크로 보고 있어요
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          본인 분포도 궁금하다면 12문항을 직접 풀어보세요.
        </p>
        <Link
          href="/test"
          aria-label="테스트 시작하기"
          className="mt-5 inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/10 px-5 py-2.5 text-sm font-medium text-white shadow-lg transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          테스트 시작하기
        </Link>
      </section>
    );
  }

  // segments 계산 — 0이면 stroke 안 그림
  let runningOffset = 0;
  const segments = RESULT_TYPES.map((type) => {
    const score = saved.tally[type];
    const length = (score / TOTAL_QUESTIONS) * CIRCUMFERENCE;
    const start = runningOffset;
    runningOffset += length;
    return { type, score, length, start };
  });

  const winningScore = saved.tally[saved.type];
  const winner = results[saved.type];
  const sortedTypes = [...RESULT_TYPES].sort(
    (a, b) => saved.tally[b] - saved.tally[a]
  );

  return (
    <section
      aria-labelledby="distribution-heading"
      className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur sm:p-8"
    >
      <h2
        id="distribution-heading"
        className="text-center text-xs font-medium uppercase tracking-[0.3em] text-slate-400"
      >
        내 답변 분포
      </h2>

      <div className="mt-6 flex flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-10">
        {/* Donut */}
        <div className="relative">
          <svg
            width="220"
            height="220"
            viewBox="0 0 100 100"
            role="img"
            aria-label={`점수 분포 도넛: ${winner.title} ${winningScore} / ${TOTAL_QUESTIONS}점`}
          >
            <defs>
              {RESULT_TYPES.map((type) => {
                const g = gradients[type];
                return (
                  <linearGradient
                    key={type}
                    id={`donut-${type}`}
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor={g.from} />
                    <stop offset="100%" stopColor={g.to} />
                  </linearGradient>
                );
              })}
            </defs>
            {/* Background track */}
            <circle
              cx="50"
              cy="50"
              r={RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="14"
            />
            {/* Segments — 12시 방향에서 시작하도록 -90도 회전 */}
            <g transform="rotate(-90 50 50)">
              {segments.map((seg) => {
                if (seg.length === 0) return null;
                return (
                  <circle
                    key={seg.type}
                    cx="50"
                    cy="50"
                    r={RADIUS}
                    fill="none"
                    stroke={`url(#donut-${seg.type})`}
                    strokeWidth="14"
                    strokeDasharray={`${seg.length} ${CIRCUMFERENCE - seg.length}`}
                    strokeDashoffset={-seg.start}
                    strokeLinecap="butt"
                  />
                );
              })}
            </g>
            {/* Center text */}
            <text
              x="50"
              y="48"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="13"
              fontWeight="700"
            >
              {winningScore} / {TOTAL_QUESTIONS}
            </text>
            <text
              x="50"
              y="60"
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="5.5"
            >
              {winner.subtitle}
            </text>
          </svg>
        </div>

        {/* Legend */}
        <ul className="grid w-full max-w-[280px] gap-2.5 sm:max-w-[260px]">
          {sortedTypes.map((type) => {
            const r = results[type];
            const score = saved.tally[type];
            const isWinner = type === saved.type;
            return (
              <li
                key={type}
                className={[
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition",
                  isWinner
                    ? "border border-white/10 bg-white/5"
                    : "border border-transparent",
                ].join(" ")}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-3 w-3 shrink-0 rounded-sm bg-gradient-to-br ${r.theme.from} ${r.theme.to}`}
                />
                <span
                  className={[
                    "flex-1 truncate",
                    isWinner
                      ? `${r.theme.accent} font-semibold`
                      : "text-slate-300",
                  ].join(" ")}
                >
                  {r.title}
                </span>
                <span className="font-mono text-xs tabular-nums text-slate-300">
                  {score}
                </span>
                {isWinner ? (
                  <span
                    aria-hidden="true"
                    className={`ml-1 text-xs ${r.theme.accent}`}
                  >
                    ★
                  </span>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>

      <p className="mt-6 text-center text-xs text-slate-500">
        총 {TOTAL_QUESTIONS}개 질문 중 {winner.title}에 {winningScore}개로 가장 많이 응답했어요
      </p>
    </section>
  );
}

export default ScoreDonut;
