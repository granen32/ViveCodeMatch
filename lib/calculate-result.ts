import type { QuestionOption, ResultType } from "@/types/test";

/**
 * 동점 우선순위 (PROJECT_GUIDELINES §7).
 * codex > claude > cursor > copilot 순으로 먼저 평가하므로,
 * 같은 점수일 때는 이 순서의 앞쪽 타입이 채택된다.
 */
const TIE_PRIORITY: readonly ResultType[] = [
  "codex",
  "claude",
  "cursor",
  "copilot",
];

/**
 * 선택한 옵션 배열을 받아 타입별 점수 집계를 돌려준다.
 * UI 보강(점수 분포 표시 등)에 재사용 가능하도록 분리.
 */
export function tallyByType(
  answers: readonly QuestionOption[]
): Record<ResultType, number> {
  const tally: Record<ResultType, number> = {
    cursor: 0,
    codex: 0,
    claude: 0,
    copilot: 0,
  };
  for (const a of answers) {
    tally[a.type]++;
  }
  return tally;
}

/**
 * 선택한 옵션 배열로부터 최종 결과 타입을 계산한다.
 *
 * - 가장 높은 점수의 타입을 채택한다.
 * - 동점일 경우 TIE_PRIORITY 순서로 앞쪽 타입이 우선한다.
 * - 빈 배열 등 점수가 모두 0인 경우 codex(TIE_PRIORITY[0])가 기본값.
 *
 * 순수 함수 — 브라우저/네트워크/시간 의존 없음.
 */
export function calculateResult(
  answers: readonly QuestionOption[]
): ResultType {
  const tally = tallyByType(answers);
  let best: ResultType = TIE_PRIORITY[0];
  let bestScore = -1;
  for (const type of TIE_PRIORITY) {
    if (tally[type] > bestScore) {
      best = type;
      bestScore = tally[type];
    }
  }
  return best;
}
