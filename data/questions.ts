import type { Question } from "@/types/test";

/**
 * VibeCode Match 질문 세트.
 *
 * 작성 규칙 (PROJECT_GUIDELINES §6):
 * - 총 12개 질문, 각 4개 선택지
 * - 각 질문 안에서 cursor/codex/claude/copilot 타입이 정확히 1번씩 등장
 * - 옵션 순서를 질문마다 회전시켜 "항상 첫 번째 선택" 편향을 줄임
 *   (포지션 a 기준: cursor → codex → claude → copilot 순으로 3회 반복)
 */
export const questions: Question[] = [
  {
    id: 1,
    question: "새 기능을 만들 때 가장 먼저 하는 행동은?",
    options: [
      { id: "1-a", text: "일단 빠르게 화면부터 만들어본다", type: "cursor" },
      { id: "1-b", text: "요구사항을 쪼개서 TODO를 만든다", type: "codex" },
      { id: "1-c", text: "전체 구조와 책임 분리를 먼저 그린다", type: "claude" },
      { id: "1-d", text: "비슷한 기존 코드를 찾아 따라간다", type: "copilot" },
    ],
  },
  {
    id: 2,
    question: "버그를 발견했을 때 가장 먼저 하는 일은?",
    options: [
      { id: "2-a", text: "재현 조건을 정리하고 가설을 세운다", type: "codex" },
      { id: "2-b", text: "모듈 구조와 책임 분리를 다시 본다", type: "claude" },
      { id: "2-c", text: "비슷한 PR이나 이슈를 먼저 검색한다", type: "copilot" },
      { id: "2-d", text: "의심 가는 줄에 일단 로그를 박는다", type: "cursor" },
    ],
  },
  {
    id: 3,
    question: "AI에게 코딩 작업을 시킬 때 주로 어떻게 지시하나요?",
    options: [
      { id: "3-a", text: "전체 구조와 의도, 제약까지 길게 설명한다", type: "claude" },
      { id: "3-b", text: "함수 시그니처와 주석을 먼저 적고 채우게 한다", type: "copilot" },
      { id: "3-c", text: "짧은 한 줄 명령으로 던진다", type: "cursor" },
      { id: "3-d", text: "입력과 출력 조건을 자세히 명시한다", type: "codex" },
    ],
  },
  {
    id: 4,
    question: "리팩토링은 언제 한다고 생각하나요?",
    options: [
      { id: "4-a", text: "팀 컨벤션이 바뀌면 따라간다", type: "copilot" },
      { id: "4-b", text: "일단 동작하면 손대지 않는다", type: "cursor" },
      { id: "4-c", text: "같은 버그가 두 번 나오면 그때 손본다", type: "codex" },
      { id: "4-d", text: "처음부터 구조를 다시 그려 정리한다", type: "claude" },
    ],
  },
  {
    id: 5,
    question: "일정이 매우 급할 때 당신의 선택은?",
    options: [
      { id: "5-a", text: "동작하는 코드 먼저 박고 본다", type: "cursor" },
      { id: "5-b", text: "핵심 시나리오만 정리해서 처리한다", type: "codex" },
      { id: "5-c", text: "그래도 흐름과 구조는 잡고 들어간다", type: "claude" },
      { id: "5-d", text: "기존 패턴을 그대로 복붙해 빠르게 끝낸다", type: "copilot" },
    ],
  },
  {
    id: 6,
    question: "새 컴포넌트를 설계할 때 무엇을 먼저 보나요?",
    options: [
      { id: "6-a", text: "props 입력과 결과 명세부터 정리한다", type: "codex" },
      { id: "6-b", text: "책임 분리와 폴더 위치부터 잡는다", type: "claude" },
      { id: "6-c", text: "비슷한 기존 컴포넌트를 가져와 변형한다", type: "copilot" },
      { id: "6-d", text: "일단 화면에 그려보고 거기서 손본다", type: "cursor" },
    ],
  },
  {
    id: 7,
    question: "외부 API를 붙일 때 가장 먼저 하는 행동은?",
    options: [
      { id: "7-a", text: "서비스 계층을 만들고 책임을 나눈다", type: "claude" },
      { id: "7-b", text: "기존 API 호출 코드 패턴을 따라간다", type: "copilot" },
      { id: "7-c", text: "일단 fetch부터 호출해 응답을 본다", type: "cursor" },
      { id: "7-d", text: "응답 스키마와 에러 케이스를 먼저 정리한다", type: "codex" },
    ],
  },
  {
    id: 8,
    question: "문서화는 어떤 스타일로 하나요?",
    options: [
      { id: "8-a", text: "팀 템플릿에 맞춰 채워 넣는다", type: "copilot" },
      { id: "8-b", text: "잘 안 쓴다, 코드가 곧 문서다", type: "cursor" },
      { id: "8-c", text: "TODO와 이슈에 항목별로 정리한다", type: "codex" },
      { id: "8-d", text: "README와 구조도까지 정성껏 쓴다", type: "claude" },
    ],
  },
  {
    id: 9,
    question: "코드 리뷰에서 지적을 받았을 때 첫 반응은?",
    options: [
      { id: "9-a", text: "일단 빠르게 고쳐서 다시 푸시한다", type: "cursor" },
      { id: "9-b", text: "지적의 근거와 케이스를 정리해 답한다", type: "codex" },
      { id: "9-c", text: "설계 의도와 맥락을 길게 설명한다", type: "claude" },
      { id: "9-d", text: "컨벤션 기준에 맞춰 같이 정리한다", type: "copilot" },
    ],
  },
  {
    id: 10,
    question: "테스트 코드는 어떻게 쓰나요?",
    options: [
      { id: "10-a", text: "핵심 케이스와 엣지 케이스를 정리해서 쓴다", type: "codex" },
      { id: "10-b", text: "구조와 책임 단위로 테스트를 설계한다", type: "claude" },
      { id: "10-c", text: "기존 테스트 파일을 복사해 변형한다", type: "copilot" },
      { id: "10-d", text: "거의 안 쓰고 손으로 빠르게 확인한다", type: "cursor" },
    ],
  },
  {
    id: 11,
    question: "잘 모르는 기존 코드를 만났을 때 접근법은?",
    options: [
      { id: "11-a", text: "폴더 구조부터 훑고 큰 그림을 그린다", type: "claude" },
      { id: "11-b", text: "비슷한 모듈을 참고해 패턴을 파악한다", type: "copilot" },
      { id: "11-c", text: "일단 실행해보면서 동작을 본다", type: "cursor" },
      { id: "11-d", text: "입력과 출력을 추적하며 문제를 좁힌다", type: "codex" },
    ],
  },
  {
    id: 12,
    question: "선호하는 AI 지원 방식은?",
    options: [
      { id: "12-a", text: "옆에서 페어처럼 코드 패턴을 맞춰주는 스타일", type: "copilot" },
      { id: "12-b", text: "빠르게 자동완성으로 따라오는 스타일", type: "cursor" },
      { id: "12-c", text: "문제를 쪼개고 단계별로 해결해주는 스타일", type: "codex" },
      { id: "12-d", text: "구조와 의도까지 같이 잡아주는 스타일", type: "claude" },
    ],
  },
];
