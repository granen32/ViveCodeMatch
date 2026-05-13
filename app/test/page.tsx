import type { Metadata } from "next";
import TestRunner from "@/components/test/TestRunner";

/**
 * /test — 테스트 페이지 (Server Component 래퍼).
 * 실제 인터랙션은 TestRunner Client Component가 담당한다.
 */
export const metadata: Metadata = {
  title: "테스트 진행 · VibeCode Match",
  description: "12개 질문에 답하고 나의 AI 코딩 파트너 유형을 확인해요.",
};

export default function TestPage() {
  return <TestRunner />;
}
