/**
 * VibeCode Match 공통 타입 정의
 *
 * 결과 타입 문자열은 URL 경로(/result/[type])와 데이터 키로 그대로 사용되므로
 * 절대 변경하지 않는다 (PROJECT_GUIDELINES §5).
 */

export type ResultType = "cursor" | "codex" | "claude" | "copilot";

export interface QuestionOption {
  /** 옵션 식별자. 패턴: `${question.id}-a|b|c|d` */
  id: string;
  /** 사용자에게 노출되는 선택지 문구 */
  text: string;
  /** 이 옵션을 선택했을 때 가중치를 받는 결과 타입 */
  type: ResultType;
}

export interface Question {
  /** 1부터 시작하는 질문 번호 */
  id: number;
  /** 질문 본문 */
  question: string;
  /** 항상 4개 (cursor/codex/claude/copilot 각 1개씩) */
  options: QuestionOption[];
}

export interface ResultTheme {
  /** Tailwind 그라디언트 from 클래스 (예: "from-blue-500") */
  from: string;
  /** Tailwind 그라디언트 to 클래스 (예: "to-indigo-500") */
  to: string;
  /** 강조 텍스트 컬러 클래스 (예: "text-blue-300") */
  accent: string;
}

export interface ResultDetail {
  type: ResultType;
  /** 결과 카드 메인 타이틀 (예: "이슈 해결사") */
  title: string;
  /** 짧은 부제 (예: "Codex 타입") */
  subtitle: string;
  /** 결과 설명 문단 */
  description: string;
  theme: ResultTheme;
}

/**
 * 테스트 진행 상태 (localStorage 직렬화 대상).
 * - currentIndex: 현재 보여줄 질문의 0-based 인덱스
 * - selectedAnswers: 지금까지 선택한 QuestionOption.id 배열 (questions 순서와 동일)
 */
export interface TestState {
  currentIndex: number;
  selectedAnswers: string[];
}

/**
 * 가장 최근에 완료한 테스트 결과 (localStorage 별도 키에 보관).
 * - 결과 페이지에서 "본인 분포"를 도넛으로 보여주기 위한 데이터.
 * - 다른 사람이 공유 링크로 본 경우엔 이 데이터가 없거나 type이 안 맞아서
 *   분포 영역은 자연스럽게 CTA로 대체된다.
 */
export interface LastResult {
  type: ResultType;
  /** 타입별 선택 횟수. 모든 타입의 합 = 12 */
  tally: Record<ResultType, number>;
  /** 완료 시각(ms). UI 표시·디버깅 용도 */
  completedAt: number;
}
