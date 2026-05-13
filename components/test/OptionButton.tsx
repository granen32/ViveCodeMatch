"use client";

import type { QuestionOption } from "@/types/test";

interface OptionButtonProps {
  option: QuestionOption;
  selected: boolean;
  onSelect: (option: QuestionOption) => void;
  className?: string;
}

/**
 * 질문 선택지 버튼.
 * - aria-pressed로 선택 상태 노출 (지침 §15)
 * - 모바일에서 터치하기 충분한 패딩 (지침 §16)
 */
export function OptionButton({
  option,
  selected,
  onSelect,
  className = "",
}: OptionButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(option)}
      aria-pressed={selected}
      className={[
        "w-full rounded-xl border px-4 py-4 text-left text-sm transition sm:text-base",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
        selected
          ? "border-white/30 bg-white/10 text-white"
          : "border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/20 hover:bg-white/10",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {option.text}
    </button>
  );
}

export default OptionButton;
