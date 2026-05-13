"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { questions } from "@/data/questions";
import type { QuestionOption } from "@/types/test";
import { calculateResult, tallyByType } from "@/lib/calculate-result";
import {
  clearTestState,
  loadTestState,
  saveLastResult,
  saveTestState,
} from "@/lib/storage";
import Progress from "@/components/common/Progress";
import QuestionCard from "@/components/test/QuestionCard";

const TOTAL = questions.length;

/**
 * 테스트 진행 본 컴포넌트 (지침 §9 테스트 페이지).
 *
 * 흐름:
 *   1. 마운트 시 localStorage에서 진행 상태 복원
 *   2. 선택 시 상태 저장 + 다음 질문으로 이동
 *   3. 마지막 응답 후 결과 계산 + tally 저장 → clearTestState
 *      → /result/[type]로 replace
 *
 * SSR/CSR 일관성을 위해 hydrated 플래그로 첫 렌더는 항상 동일한 로딩 UI를 보여준다.
 */
export function TestRunner() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // 마운트 시 localStorage 복원
  useEffect(() => {
    const saved = loadTestState();
    if (saved) {
      const safeIndex = Math.min(
        Math.max(saved.currentIndex, 0),
        TOTAL - 1
      );
      setCurrentIndex(safeIndex);
      setSelectedAnswers(saved.selectedAnswers.slice(0, TOTAL));
    }
    setHydrated(true);
  }, []);

  // 진행 상태 저장 (hydration 직후부터)
  useEffect(() => {
    if (!hydrated) return;
    saveTestState({ currentIndex, selectedAnswers });
  }, [hydrated, currentIndex, selectedAnswers]);

  if (!hydrated) {
    return (
      <main className="mx-auto flex min-h-[60vh] w-full max-w-2xl items-center justify-center px-6">
        <p className="text-sm text-slate-400">불러오는 중…</p>
      </main>
    );
  }

  const currentQuestion = questions[currentIndex];
  const currentOptionId = selectedAnswers[currentIndex];
  const isLast = currentIndex + 1 >= TOTAL;
  const progressValue = currentIndex + 1;
  const percent = Math.round((progressValue / TOTAL) * 100);

  function handleSelect(option: QuestionOption) {
    const updated = [...selectedAnswers];
    updated[currentIndex] = option.id;

    if (!isLast) {
      setSelectedAnswers(updated);
      setCurrentIndex(currentIndex + 1);
      return;
    }

    // 마지막 응답 — 결과 계산 후 이동
    const finalAnswers: QuestionOption[] = questions.map((q, i) => {
      const id = updated[i];
      const opt = id ? q.options.find((o) => o.id === id) : undefined;
      // 방어적 fallback — 정상 흐름에선 발생하지 않음
      return opt ?? q.options[0];
    });

    const result = calculateResult(finalAnswers);
    const tally = tallyByType(finalAnswers);
    clearTestState();
    saveLastResult({ type: result, tally, completedAt: Date.now() });
    router.replace(`/result/${result}`);
  }

  function handlePrev() {
    if (currentIndex === 0) return;
    setCurrentIndex(currentIndex - 1);
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col px-6 py-12 sm:py-16">
      <header className="mb-6 flex items-center justify-between">
        <Link
          href="/"
          aria-label="메인으로 이동 (진행 상태는 자동 저장됩니다)"
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-slate-400 transition hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          <span aria-hidden="true">←</span>
          <span>홈으로</span>
        </Link>
        <span className="text-[10px] uppercase tracking-[0.3em] text-slate-500">
          VibeCode Match
        </span>
      </header>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>
          {progressValue} / {TOTAL}
        </span>
        <span>{percent}%</span>
      </div>
      <Progress
        value={progressValue}
        max={TOTAL}
        className="mt-3"
        ariaLabel={`테스트 진행률 ${percent}%`}
      />

      <div className="mt-8">
        <QuestionCard
          question={currentQuestion}
          selectedOptionId={currentOptionId}
          onSelect={handleSelect}
          positionLabel={`질문 ${progressValue} / ${TOTAL}`}
        />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          aria-label="이전 질문으로 돌아가기"
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-2 text-sm text-slate-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          ← 이전
        </button>
        <p className="text-xs text-slate-500">
          {isLast ? "선택하면 결과로 이동합니다" : "선택하면 다음 질문으로 넘어갑니다"}
        </p>
      </div>
    </main>
  );
}

export default TestRunner;
