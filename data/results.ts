import type { ResultDetail, ResultType } from "@/types/test";

/**
 * 결과 타입별 상세 메타데이터.
 *
 * 컬러 톤 (PROJECT_GUIDELINES §11):
 *   cursor   → emerald / cyan
 *   codex    → blue / indigo
 *   claude   → amber / orange
 *   copilot  → violet / purple
 *
 * 의미 (PROJECT_GUIDELINES §5):
 *   cursor   → 빠른 자동완성러
 *   codex    → 이슈 해결사
 *   claude   → 구조 리팩토링러
 *   copilot  → 옆자리 페어 프로그래머
 */
export const results: Record<ResultType, ResultDetail> = {
  cursor: {
    type: "cursor",
    title: "빠른 자동완성러",
    subtitle: "Cursor 타입",
    description:
      "당신은 일단 코드부터 흘려보내는 스타일입니다. 손이 빠르고, 화면에 결과가 보여야 사고가 시작되는 사람. Cursor 같은 자동완성 중심 AI 코딩 도구가 가장 잘 맞을 가능성이 높습니다.",
    theme: {
      from: "from-emerald-500",
      to: "to-cyan-500",
      accent: "text-emerald-300",
    },
  },
  codex: {
    type: "codex",
    title: "이슈 해결사",
    subtitle: "Codex 타입",
    description:
      "당신은 문제를 잘게 쪼개고 가설을 검증하면서 코딩하는 스타일입니다. 명세와 입력/출력이 분명해야 손이 움직이는 사람. Codex처럼 작업 단위가 명확한 AI 도구와 궁합이 좋습니다.",
    theme: {
      from: "from-blue-500",
      to: "to-indigo-500",
      accent: "text-blue-300",
    },
  },
  claude: {
    type: "claude",
    title: "구조 리팩토링러",
    subtitle: "Claude Code 타입",
    description:
      "당신은 책임 분리와 폴더 구조부터 잡고 들어가는 스타일입니다. 빠른 결과보다 흐름과 설계가 더 중요한 사람. Claude Code처럼 맥락과 구조를 함께 읽는 AI 도구가 잘 맞습니다.",
    theme: {
      from: "from-amber-500",
      to: "to-orange-500",
      accent: "text-amber-300",
    },
  },
  copilot: {
    type: "copilot",
    title: "옆자리 페어 프로그래머",
    subtitle: "Copilot 타입",
    description:
      "당신은 팀 컨벤션과 기존 패턴을 잘 따라가는 스타일입니다. 익숙한 결을 유지하면서 빠르게 채워 넣는 사람. Copilot처럼 IDE 안에서 옆자리 페어처럼 따라오는 AI 도구가 잘 맞습니다.",
    theme: {
      from: "from-violet-500",
      to: "to-purple-500",
      accent: "text-violet-300",
    },
  },
};

/**
 * 가능한 모든 결과 타입의 목록.
 * URL 파라미터 검증, 메인 페이지 미리보기 카드 렌더링 등에 재사용.
 */
export const RESULT_TYPES: readonly ResultType[] = [
  "cursor",
  "codex",
  "claude",
  "copilot",
];

/**
 * 임의의 문자열이 ResultType인지 검증하는 타입 가드.
 * /result/[type] 경로의 params 검증 등에 사용.
 */
export function isResultType(value: string): value is ResultType {
  return (RESULT_TYPES as readonly string[]).includes(value);
}
