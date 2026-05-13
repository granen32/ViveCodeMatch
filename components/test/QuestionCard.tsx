"use client";

import type { Question, QuestionOption } from "@/types/test";
import OptionButton from "./OptionButton";

interface QuestionCardProps {
  question: Question;
  /** 현재 질문에 대해 사용자가 이미 선택했던 옵션 id (없으면 undefined) */
  selectedOptionId: string | undefined;
  onSelect: (option: QuestionOption) => void;
  /** 진행 표시: "3 / 12" 같은 보조 라벨 */
  positionLabel?: string;
}

/**
 * 질문 1개를 보여주는 카드.
 * - aria-labelledby로 질문 텍스트와 region 연결 (지침 §15)
 * - 카드형 UI / glassmorphism (지침 §10)
 */
export function QuestionCard({
  question,
  selectedOptionId,
  onSelect,
  positionLabel,
}: QuestionCardProps) {
  const headingId = `question-${question.id}`;

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur sm:p-8"
    >
      {positionLabel ? (
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
          {positionLabel}
        </p>
      ) : null}
      <h2
        id={headingId}
        className="mt-3 text-xl font-semibold leading-snug sm:text-2xl"
      >
        {question.question}
      </h2>
      <ul className="mt-6 grid gap-3">
        {question.options.map((option) => (
          <li key={option.id}>
            <OptionButton
              option={option}
              selected={selectedOptionId === option.id}
              onSelect={onSelect}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default QuestionCard;
