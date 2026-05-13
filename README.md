# VibeCode Match

> 나랑 찰떡인 AI 코딩 도구는?
> 12개의 질문으로 알아보는 나의 AI 코딩 파트너 유형.

심리테스트 형식으로 12문항에 답하면 본인의 AI 코딩 스타일에 가장 잘 어울리는 도구 타입을 추천해주는 웹앱입니다.

## 주요 기능

- 12개 질문 × 4지 선다 — 한 화면 한 질문, 진행률 표시
- 4가지 결과 타입 — Cursor / Codex / Claude Code / Copilot
- 결과 페이지 URL 공유 — Web Share API 우선, 실패 시 Clipboard 폴백
- 새로고침해도 진행 상태 이어하기 — localStorage 저장
- 결과 타입별 동적 OG 이미지 — `next/og` ImageResponse
- 다크 모드 + glassmorphism + 모바일 우선 반응형

## 기술 스택

- Next.js 15 (App Router)
- React 19
- TypeScript (strict)
- Tailwind CSS 3
- next/og (Open Graph 이미지)
- 패키지 매니저: pnpm

## 실행 방법

```bash
pnpm install
pnpm dev      # 개발 서버
pnpm lint     # ESLint
pnpm build    # 프로덕션 빌드
pnpm start    # 빌드 후 실행
```

개발 서버는 기본 `http://localhost:3000`에서 뜹니다.

## 폴더 구조

```text
app/
  layout.tsx                    # 루트 레이아웃 + 메타데이터
  page.tsx                      # 메인 페이지 (Server)
  not-found.tsx                 # 전역 404
  test/
    page.tsx                    # 테스트 페이지 래퍼 (Server)
  result/
    [type]/
      page.tsx                  # 결과 페이지 (Server)
      not-found.tsx             # 잘못된 type 안내
      opengraph-image.tsx       # 동적 OG 이미지

components/
  common/
    Progress.tsx                # 진행률 바
  test/
    TestRunner.tsx              # 테스트 진행 상태 관리 (Client)
    QuestionCard.tsx            # 질문 1개 카드 (Client)
    OptionButton.tsx            # 선택지 버튼 (Client)
  result/
    ResultCard.tsx              # 결과 상세 카드 (Server)
    ShareButtons.tsx            # 공유/복사/다시하기 (Client)

data/
  questions.ts                  # 12개 질문 데이터
  results.ts                    # 4개 결과 메타 + isResultType 가드

lib/
  calculate-result.ts           # 결과 계산 순수 함수
  storage.ts                    # localStorage 유틸 (SSR-safe)
  share.ts                      # 공유 유틸 (Web Share + Clipboard)

types/
  test.ts                       # 공통 타입 정의

docs/
  PROJECT_GUIDELINES.md         # 작성 지침
```

## 결과 타입

| Type | 한 줄 의미 | 컬러 톤 |
| --- | --- | --- |
| `cursor` | 빠른 자동완성러 | emerald / cyan |
| `codex` | 이슈 해결사 | blue / indigo |
| `claude` | 구조 리팩토링러 | amber / orange |
| `copilot` | 옆자리 페어 프로그래머 | violet / purple |

동점일 경우 우선순위는 `codex > claude > cursor > copilot`입니다.

## 결과 페이지 URL 규칙

```text
/result/cursor
/result/codex
/result/claude
/result/copilot
```

유효하지 않은 `[type]`은 결과 라우트 한정 404 페이지로 빠집니다.

## 데이터 흐름 (ADR-001 요약)

테스트 → 결과 전달은 **URL에 type만** 실어 보냅니다. 답변 원본은 결과 페이지로 넘기지 않고 `clearTestState`로 정리한 뒤 `/result/[type]`로 `router.replace` 합니다. 덕분에 결과 페이지/OG 이미지가 모두 Server Component 친화적인 단순한 키 하나(`type`)로 완전 렌더 가능합니다.

## 향후 개선사항

- 결과 페이지 점수 분포 시각화 (ADR-001 Option C로 점진 확장)
- 결과별 추천 도구 / 한계 / 성장 팁 콘텐츠 보강
- 영문 i18n
- 사용자 통계 (어떤 타입이 많이 나오는지)
- `metadataBase` 명시 (배포 도메인 확정 후)

## 내부 문서

작성 지침은 `docs/PROJECT_GUIDELINES.md`를 참고하세요.
