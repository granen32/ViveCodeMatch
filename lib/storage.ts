import type { LastResult, ResultType, TestState } from "@/types/test";

/**
 * 진행 중 상태 키 (PROJECT_GUIDELINES §8) — 절대 변경하지 않는다.
 */
const STORAGE_KEY = "vibecode-match-test-state";

/**
 * 마지막으로 완료한 결과 키.
 * 진행 상태와 분리해서 보관 — "다시하기"로 진행 상태가 지워져도
 * 결과 페이지 분포 도넛이 계속 보이도록.
 */
const LAST_RESULT_KEY = "vibecode-match-last-result";

const RESULT_TYPES: readonly ResultType[] = [
  "cursor",
  "codex",
  "claude",
  "copilot",
];

function isClient(): boolean {
  return typeof window !== "undefined";
}

function isValidState(value: unknown): value is TestState {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  if (typeof v.currentIndex !== "number" || !Number.isFinite(v.currentIndex)) {
    return false;
  }
  if (!Array.isArray(v.selectedAnswers)) return false;
  return v.selectedAnswers.every((id) => typeof id === "string");
}

function isValidLastResult(value: unknown): value is LastResult {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  if (typeof v.type !== "string") return false;
  if (!(RESULT_TYPES as readonly string[]).includes(v.type)) return false;
  if (typeof v.tally !== "object" || v.tally === null) return false;
  const t = v.tally as Record<string, unknown>;
  for (const r of RESULT_TYPES) {
    if (typeof t[r] !== "number" || !Number.isFinite(t[r] as number)) {
      return false;
    }
  }
  if (typeof v.completedAt !== "number" || !Number.isFinite(v.completedAt)) {
    return false;
  }
  return true;
}

export function loadTestState(): TestState | null {
  if (!isClient()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidState(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveTestState(state: TestState): void {
  if (!isClient()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // private mode / quota exceeded — silent fallback.
  }
}

export function clearTestState(): void {
  if (!isClient()) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // silent fallback
  }
}

/**
 * 가장 최근에 완료한 테스트 결과를 저장한다.
 * - 다음 테스트 완료 시 자연 덮어쓰기.
 * - "다시하기"는 이 키를 건드리지 않음 — 본인이 분포를 다시 보고 싶을 수 있으므로.
 */
export function saveLastResult(result: LastResult): void {
  if (!isClient()) return;
  try {
    window.localStorage.setItem(LAST_RESULT_KEY, JSON.stringify(result));
  } catch {
    // silent fallback
  }
}

export function loadLastResult(): LastResult | null {
  if (!isClient()) return null;
  try {
    const raw = window.localStorage.getItem(LAST_RESULT_KEY);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidLastResult(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function clearLastResult(): void {
  if (!isClient()) return;
  try {
    window.localStorage.removeItem(LAST_RESULT_KEY);
  } catch {
    // silent fallback
  }
}
