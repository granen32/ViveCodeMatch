"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { copyShareUrl, shareResult, type ShareResult } from "@/lib/share";
import { clearTestState } from "@/lib/storage";
import type { ResultDetail } from "@/types/test";

interface ShareButtonsProps {
  result: ResultDetail;
}

/**
 * 결과 페이지 액션 버튼 묶음 (Client Component).
 *
 * - 공유하기 → Web Share → 실패 시 Clipboard 폴백
 * - URL 복사 → Clipboard만 시도
 * - 다시하기 → localStorage 정리 후 /test로 이동
 *
 * 피드백 토스트는 aria-live="polite"로 노출 (지침 §15).
 */
export function ShareButtons({ result }: ShareButtonsProps) {
  const router = useRouter();
  const [feedback, setFeedback] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  function getShareUrl(): string {
    if (typeof window === "undefined") return "";
    return window.location.href;
  }

  function showFeedback(message: string | null) {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    setFeedback(message);
    if (message === null) return;
    timerRef.current = setTimeout(() => setFeedback(null), 2200);
  }

  function feedbackFor(res: ShareResult): string | null {
    switch (res) {
      case "shared":
        return "공유 완료!";
      case "copied":
        return "링크를 복사했어요";
      case "cancelled":
        return null; // 사용자가 직접 취소 — 안내 없음
      case "failed":
      default:
        return "공유에 실패했어요. 잠시 후 다시 시도해주세요";
    }
  }

  async function handleShare() {
    const res = await shareResult({
      url: getShareUrl(),
      title: `VibeCode Match · ${result.title}`,
      text: `나의 AI 코딩 파트너 유형: ${result.title}. 너도 해볼래?`,
    });
    showFeedback(feedbackFor(res));
  }

  async function handleCopy() {
    const res = await copyShareUrl(getShareUrl());
    showFeedback(feedbackFor(res));
  }

  function handleRestart() {
    clearTestState();
    router.push("/test");
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={handleShare}
          aria-label="결과 공유하기"
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/10 px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          공유하기
        </button>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="결과 페이지 URL 복사하기"
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          URL 복사
        </button>
      </div>
      <button
        type="button"
        onClick={handleRestart}
        aria-label="테스트 다시하기"
        className="inline-flex items-center justify-center rounded-xl border border-transparent px-5 py-2 text-sm text-slate-400 transition hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
      >
        ↻ 다시하기
      </button>
      <p
        role="status"
        aria-live="polite"
        className="min-h-[1.25rem] text-center text-sm text-slate-300"
      >
        {feedback ?? ""}
      </p>
    </div>
  );
}

export default ShareButtons;
