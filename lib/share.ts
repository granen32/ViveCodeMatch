/**
 * 공유 유틸 (PROJECT_GUIDELINES §13).
 *
 * 우선순위:
 *   1. Web Share API
 *   2. Clipboard API로 URL 복사
 *   3. 실패 → "failed"
 *
 * 사용자가 공유 다이얼로그를 직접 취소한 경우는 "cancelled"로 구분해서
 * UI에서 별도 토스트를 띄우지 않도록 한다.
 */

export type ShareResult = "shared" | "copied" | "cancelled" | "failed";

export interface SharePayload {
  url: string;
  title: string;
  text: string;
}

function isClient(): boolean {
  return typeof window !== "undefined" && typeof navigator !== "undefined";
}

function canUseWebShare(): boolean {
  return isClient() && typeof navigator.share === "function";
}

function canUseClipboard(): boolean {
  return (
    isClient() &&
    typeof navigator.clipboard !== "undefined" &&
    typeof navigator.clipboard.writeText === "function"
  );
}

export async function shareResult(payload: SharePayload): Promise<ShareResult> {
  if (!isClient()) return "failed";

  // 1) Web Share API
  if (canUseWebShare()) {
    try {
      await navigator.share({
        url: payload.url,
        title: payload.title,
        text: payload.text,
      });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        // 사용자가 공유 다이얼로그를 취소 — 폴백하지 않고 그대로 안내 없이 종료
        return "cancelled";
      }
      // 그 외 오류는 클립보드로 폴백
    }
  }

  // 2) Clipboard API
  if (canUseClipboard()) {
    try {
      await navigator.clipboard.writeText(payload.url);
      return "copied";
    } catch {
      // fall through
    }
  }

  return "failed";
}

/**
 * "URL 복사" 전용 헬퍼 — Web Share를 건너뛰고 바로 클립보드만 시도.
 * (지침 §13에서 "공유하기"와 "URL 복사" 버튼을 별도로 두는 UX를 위해)
 */
export async function copyShareUrl(url: string): Promise<ShareResult> {
  if (!canUseClipboard()) return "failed";
  try {
    await navigator.clipboard.writeText(url);
    return "copied";
  } catch {
    return "failed";
  }
}
