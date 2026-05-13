# VibeCode Match 프로젝트 지침 사항

## 1. 프로젝트 기본 방향

이 프로젝트는 사용자가 질문에 답하면 본인에게 잘 맞는 AI 코딩 도구 타입을 추천해주는 심리테스트형 웹앱이다.

단순한 테스트 페이지가 아니라, 다음 목적을 함께 가진다.

- Next.js 최신 App Router 학습
- TypeScript 기반 프론트엔드 구조화
- Tailwind CSS 기반 반응형 UI 구현
- 결과 공유 UX 구현
- 동적 Open Graph 이미지 생성
- 포트폴리오 및 Velog/LinkedIn 확장 가능성 확보

프로젝트명은 다음 기준으로 사용한다.

```txt
서비스명: VibeCode Match
레포지토리명: vibecode-match
```

---

## 2. 기술 스택 지침

프로젝트는 아래 기술 스택을 기준으로 한다.

```txt
Next.js
App Router
TypeScript
Tailwind CSS
React
next/og ImageResponse
localStorage
Vercel
```

### 필수 지침

- Next.js는 App Router 기반으로 작성한다.
- `pages` 디렉터리는 사용하지 않는다.
- TypeScript를 사용한다.
- `any` 타입은 사용하지 않는다.
- 스타일링은 Tailwind CSS를 우선 사용한다.
- 불필요한 외부 라이브러리는 추가하지 않는다.
- 클라이언트 상태가 필요한 컴포넌트에만 `"use client"`를 사용한다.
- 서버에서 처리 가능한 페이지는 Server Component로 유지한다.

---

## 3. 폴더 구조 지침

기본 폴더 구조는 아래 기준을 따른다.

```txt
app/
  layout.tsx
  page.tsx
  test/
    page.tsx
  result/
    [type]/
      page.tsx
      opengraph-image.tsx

components/
  common/
  test/
  result/

data/
  questions.ts
  results.ts

lib/
  calculate-result.ts
  storage.ts
  share.ts

types/
  test.ts

docs/
  PROJECT_GUIDELINES.md

README.md
```

### 폴더별 역할

```txt
app/
라우팅과 페이지 담당

components/
재사용 가능한 UI 컴포넌트 담당

data/
질문 데이터와 결과 데이터 담당

lib/
계산 로직, 저장소, 공유 기능 등 순수 로직 담당

types/
공통 타입 정의 담당

docs/
프로젝트 문서 담당
```

---

## 4. 네이밍 지침

### 파일명

파일명은 kebab-case를 사용한다.

```txt
calculate-result.ts
share-buttons.tsx
question-card.tsx
```

단, React 컴포넌트 파일은 현재 프로젝트 컨벤션에 따라 PascalCase도 허용한다.

```txt
QuestionCard.tsx
ShareButtons.tsx
ResultCard.tsx
```

둘 중 하나를 선택하면 프로젝트 전체에서 일관되게 유지한다.

추천 방식:

```txt
컴포넌트: PascalCase
유틸 함수: kebab-case
데이터 파일: kebab-case
타입 파일: kebab-case
```

---

### 변수명

변수와 함수는 camelCase를 사용한다.

```ts
const currentIndex = 0;
const selectedAnswers = [];
function calculateResult() {}
```

---

### 타입명

타입과 인터페이스는 PascalCase를 사용한다.

```ts
type ResultType = "cursor" | "codex" | "claude" | "copilot";

interface QuestionOption {
  id: string;
  text: string;
  type: ResultType;
}
```

---

## 5. 결과 타입 지침

결과 타입은 총 4개만 사용한다.

```ts
type ResultType = "cursor" | "codex" | "claude" | "copilot";
```

각 타입의 의미는 아래와 같다.

```txt
cursor:
빠른 자동완성러

codex:
이슈 해결사

claude:
구조 리팩토링러

copilot:
옆자리 페어 프로그래머
```

### 주의사항

- 결과 타입 문자열은 변경하지 않는다.
- URL 경로에도 동일한 값을 사용한다.
- 결과 데이터와 질문 데이터의 type 값은 반드시 위 4개 중 하나여야 한다.
- 표시명은 UI에서만 변경 가능하다.

예시:

```txt
/result/cursor
/result/codex
/result/claude
/result/copilot
```

---

## 6. 질문 데이터 작성 지침

질문은 최소 12개로 구성한다.

각 질문은 반드시 4개의 선택지를 가진다.

각 선택지는 하나의 결과 타입에 점수를 부여한다.

```ts
{
  id: 1,
  question: "새 기능을 만들 때 가장 먼저 하는 행동은?",
  options: [
    {
      id: "1-a",
      text: "일단 빠르게 화면부터 만든다",
      type: "cursor"
    },
    {
      id: "1-b",
      text: "요구사항을 쪼개고 TODO를 만든다",
      type: "codex"
    },
    {
      id: "1-c",
      text: "전체 구조와 책임 분리를 먼저 본다",
      type: "claude"
    },
    {
      id: "1-d",
      text: "기존 코드 패턴을 찾아 따라간다",
      type: "copilot"
    }
  ]
}
```

### 질문 주제 기준

질문은 아래 주제를 고르게 포함한다.

```txt
- 새 기능 개발 방식
- 버그 해결 방식
- AI에게 지시하는 방식
- 리팩토링 기준
- 일정이 급할 때의 선택
- 컴포넌트 설계 방식
- API 연동 방식
- 문서화 방식
- 코드 리뷰 대응 방식
- 테스트 코드 작성 방식
- 기존 코드 분석 방식
- 선호하는 AI 지원 방식
```

### 작성 시 주의사항

- 특정 결과 타입이 과도하게 유리하지 않게 한다.
- 선택지는 비슷한 길이로 작성한다.
- 선택지 문장은 너무 길지 않게 한다.
- 개발자가 공감할 수 있는 표현을 사용한다.
- 질문은 장난스럽되 너무 가볍지 않게 작성한다.

---

## 7. 결과 계산 지침

결과 계산은 `lib/calculate-result.ts`에서만 처리한다.

계산 방식은 다음과 같다.

```txt
1. 사용자가 선택한 option.type을 배열로 저장한다.
2. type별 점수를 계산한다.
3. 가장 높은 점수를 가진 type을 최종 결과로 선택한다.
4. 동점일 경우 우선순위를 적용한다.
```

동점 우선순위:

```txt
codex > claude > cursor > copilot
```

### 주의사항

- 결과 계산 함수는 순수 함수로 작성한다.
- 브라우저 API에 의존하지 않는다.
- UI 컴포넌트 내부에서 점수 계산 로직을 직접 작성하지 않는다.
- 테스트가 필요할 경우 이 함수만 독립적으로 검증 가능해야 한다.

---

## 8. localStorage 지침

테스트 진행 상태는 localStorage에 저장한다.

저장 대상:

```txt
- 현재 질문 index
- 선택한 답변 목록
```

저장 key:

```ts
const STORAGE_KEY = "vibecode-match-test-state";
```

### 주의사항

- localStorage 접근은 반드시 클라이언트 환경에서만 수행한다.
- `typeof window === "undefined"` 체크를 넣는다.
- JSON parse 실패 시 앱이 죽지 않도록 처리한다.
- 테스트 완료 후 결과 페이지로 이동할 때 저장 데이터를 정리한다.
- 다시하기 버튼을 누르면 저장 데이터를 삭제한다.

---

## 9. 페이지 구현 지침

## 메인 페이지

경로:

```txt
/
```

포함 요소:

```txt
- 서비스 제목
- 짧은 설명
- 테스트 시작 버튼
- 결과 타입 미리보기
- 기능 소개
```

메인 문구:

```txt
나랑 찰떡인 AI 코딩 도구는?
12개의 질문으로 알아보는 나의 AI 코딩 파트너 유형
```

---

## 테스트 페이지

경로:

```txt
/test
```

구현 지침:

```txt
- Client Component로 구현한다.
- 질문은 한 번에 하나만 보여준다.
- 진행률을 표시한다.
- 선택지를 누르면 다음 질문으로 이동한다.
- 이전 버튼을 제공한다.
- 첫 질문에서는 이전 버튼을 비활성화한다.
- 마지막 질문 선택 후 결과를 계산한다.
- 결과 페이지로 이동한다.
```

---

## 결과 페이지

경로:

```txt
/result/[type]
```

구현 지침:

```txt
- Server Component를 기본으로 한다.
- 존재하지 않는 type이면 notFound 처리한다.
- 결과 상세 UI는 ResultCard 컴포넌트로 분리한다.
- 공유 기능은 Client Component로 분리한다.
```

---

## 10. UI 디자인 지침

전체 UI 톤은 아래 방향을 따른다.

```txt
- 다크 모드 기반
- 개발자 도구 느낌
- 카드형 UI
- 부드러운 그라디언트
- glassmorphism
- 모바일 우선 반응형
```

### Tailwind 기본 스타일

```txt
배경:
bg-slate-950

텍스트:
text-white
text-slate-300
text-slate-400

카드:
rounded-2xl
border border-white/10
bg-white/5
backdrop-blur
shadow-xl

버튼:
rounded-xl
transition
hover:bg-white/10
disabled:opacity-50
```

---

## 11. 결과별 컬러 지침

각 결과 타입은 아래 컬러 톤을 사용한다.

```txt
Cursor:
emerald / cyan

Codex:
blue / indigo

Claude Code:
amber / orange

Copilot:
violet / purple
```

예시:

```ts
theme: {
  from: "from-blue-500",
  to: "to-indigo-500",
  accent: "text-blue-300"
}
```

### 주의사항

- 결과별 컬러는 메인 카드, 배지, OG 이미지에 일관되게 반영한다.
- 색상만으로 결과를 구분하지 않는다.
- title, subtitle, description도 함께 제공한다.

---

## 12. 컴포넌트 작성 지침

컴포넌트는 가능한 작게 분리한다.

### 공통 컴포넌트

```txt
Button
Card
Progress
```

### 테스트 관련 컴포넌트

```txt
QuestionCard
OptionButton
```

### 결과 관련 컴포넌트

```txt
ResultCard
ShareButtons
```

### 작성 원칙

```txt
- 컴포넌트는 하나의 역할만 담당한다.
- 데이터 계산 로직은 컴포넌트에 넣지 않는다.
- props 타입을 명확히 작성한다.
- className 확장을 지원한다.
- 공통 스타일은 재사용한다.
```

---

## 13. 공유 기능 지침

공유 기능은 `lib/share.ts`에서 관리한다.

우선순위:

```txt
1. Web Share API 사용
2. Clipboard API로 URL 복사
3. 실패 시 사용자에게 실패 메시지 표시
```

### 공유 버튼 문구

```txt
공유하기
URL 복사
다시하기
```

### 주의사항

- 공유 URL은 현재 결과 페이지 URL을 사용한다.
- 서버 렌더링 중 navigator에 접근하지 않는다.
- 공유 성공 시 간단한 피드백을 보여준다.
- 실패 시 다시 시도 안내를 보여준다.

---

## 14. OG 이미지 지침

결과별 OG 이미지는 아래 파일에서 생성한다.

```txt
app/result/[type]/opengraph-image.tsx
```

### 구현 기준

```txt
- next/og의 ImageResponse 사용
- 1200x630 크기 사용
- 결과 타입별 title, subtitle, description 표시
- 결과 타입별 컬러 톤 반영
- SNS 공유 카드처럼 보이게 구성
```

### 주의사항

- 브라우저 전용 API 사용 금지
- Tailwind className 대신 inline style 위주로 작성
- 외부 이미지 의존성은 최소화
- 결과 type이 없으면 codex 기본값 또는 notFound 처리

---

## 15. 접근성 지침

접근성은 기본적으로 아래 기준을 따른다.

```txt
- 클릭 가능한 요소는 button 사용
- 링크 이동은 Link 사용
- main, section, header 등 semantic tag 사용
- aria-label 필요한 곳에 추가
- 진행률에는 aria 속성 제공
- 색상만으로 정보를 전달하지 않음
- 키보드 조작 가능해야 함
```

예시:

```tsx
<button aria-label="테스트 시작하기">
  테스트 시작
</button>
```

---

## 16. 반응형 지침

모바일 우선으로 작성한다.

기준:

```txt
기본:
모바일

sm:
작은 태블릿

md:
태블릿

lg:
데스크탑

xl:
큰 화면
```

### 주의사항

- 모바일에서 버튼이 너무 작지 않게 한다.
- 카드 간격은 모바일에서 충분히 둔다.
- 결과 설명이 긴 경우 줄바꿈이 자연스럽게 되도록 한다.
- 메인 페이지 히어로 영역은 모바일에서 과하게 높지 않게 한다.

---

## 17. 코드 품질 지침

필수 기준:

```txt
- TypeScript strict 기준
- any 사용 금지
- 불필요한 라이브러리 금지
- 순수 함수 분리
- 컴포넌트 역할 분리
- import alias @/ 사용
- 중복 로직 최소화
```

### 금지사항

```txt
- UI 컴포넌트 안에서 결과 계산 로직 직접 작성 금지
- Server Component에서 localStorage 접근 금지
- window, navigator 직접 접근 시 환경 체크 없이 사용 금지
- 결과 타입 문자열 하드코딩 남발 금지
- 의미 없는 div 중첩 과다 사용 금지
```

---

## 18. 에러 처리 지침

에러가 발생할 수 있는 부분은 안전하게 처리한다.

대상:

```txt
- localStorage JSON parse
- navigator.share
- clipboard write
- 잘못된 result type 접근
```

처리 방식:

```txt
- 앱이 죽지 않도록 fallback 제공
- 사용자에게 간단한 안내 메시지 제공
- 개발 중 추적 가능한 구조로 작성
```

---

## 19. README 작성 지침

README에는 아래 내용을 포함한다.

```txt
- 프로젝트 소개
- 주요 기능
- 기술 스택
- 실행 방법
- 폴더 구조
- 결과 타입 설명
- 향후 개선사항
```

실행 명령어:

```bash
pnpm install
pnpm dev
pnpm lint
pnpm build
```

---

## 20. 완료 기준

프로젝트는 아래 조건을 만족하면 완료로 본다.

```txt
- `/` 페이지 접속 가능
- `/test` 페이지에서 테스트 진행 가능
- 12개 질문 응답 가능
- 결과 계산 가능
- `/result/[type]` 페이지 표시 가능
- 결과 공유 가능
- URL 복사 가능
- 다시하기 가능
- 새로고침 후 이어하기 가능
- OG 이미지 생성 가능
- TypeScript 에러 없음
- 주요 ESLint 에러 없음
- README 작성 완료
```

---

## 21. Claude Code 작업 지침

Claude Code는 작업 시 아래 순서를 따른다.

```txt
1. 현재 프로젝트 구조를 먼저 확인한다.
2. 필요한 폴더와 파일을 생성한다.
3. 타입 정의를 먼저 작성한다.
4. 데이터 파일을 작성한다.
5. 순수 로직을 작성한다.
6. 공통 컴포넌트를 작성한다.
7. 페이지를 구현한다.
8. 공유 기능을 연결한다.
9. OG 이미지를 구현한다.
10. README를 작성한다.
11. lint/build 오류를 확인한다.
12. 발생한 오류를 수정한다.
```

### Claude Code 추가 지침

```txt
- 한 번에 너무 많은 추상화를 만들지 않는다.
- 먼저 동작하는 MVP를 완성한다.
- 이후 중복되는 부분만 컴포넌트로 정리한다.
- 요구사항에 없는 라이브러리는 추가하지 않는다.
- 변경한 파일 목록과 이유를 마지막에 정리한다.
```

---

## 22. Claude Code 실행 요청 문구

Claude Code에 아래 문구를 함께 전달한다.

```txt
위 지침 사항을 프로젝트 기준으로 삼고 구현해줘.
구현 중 지침과 충돌하는 부분이 있으면, 동작 가능한 MVP 완성을 우선하되 마지막에 어떤 부분을 조정했는지 정리해줘.
```
