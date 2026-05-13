import type { ResultType } from "@/types/test";

/**
 * 결과 타입별 인라인 SVG 일러스트레이션 (Server Component).
 *
 * - 외부 이미지 의존성 없음 (지침 §14, §17)
 * - viewBox 120×120, size prop으로 px 크기 조절
 * - 각 타입의 그라디언트는 OG 이미지의 gradientMap과 동일한 HEX값
 *
 * 컨셉:
 *   cursor   → 번개 (속도)
 *   codex    → 돋보기 + 코드 라인 (분석)
 *   claude   → 3단 적층 블록 (구조)
 *   copilot  → 듀얼 커서 (페어)
 */

interface ResultIllustrationProps {
  type: ResultType;
  /** 픽셀 단위 정사각 크기. 기본 96 */
  size?: number;
  className?: string;
  /** 추가 aria-label. 기본은 type별 의미 설명 */
  ariaLabel?: string;
}

const stops: Record<ResultType, { from: string; to: string }> = {
  cursor: { from: "#10b981", to: "#06b6d4" },
  codex: { from: "#3b82f6", to: "#6366f1" },
  claude: { from: "#f59e0b", to: "#f97316" },
  copilot: { from: "#8b5cf6", to: "#a855f7" },
};

const defaultLabel: Record<ResultType, string> = {
  cursor: "번개처럼 빠른 자동완성 일러스트",
  codex: "돋보기로 코드를 살피는 일러스트",
  claude: "구조를 쌓아 올리는 블록 일러스트",
  copilot: "옆자리에서 따라오는 듀얼 커서 일러스트",
};

export function ResultIllustration({
  type,
  size = 96,
  className = "",
  ariaLabel,
}: ResultIllustrationProps) {
  const { from, to } = stops[type];
  const gradId = `vc-illust-${type}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={ariaLabel ?? defaultLabel[type]}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      {/* 공통: 은은한 배경 원 */}
      <circle cx="60" cy="60" r="52" fill={`url(#${gradId})`} fillOpacity="0.12" />

      {type === "cursor" ? (
        <path
          d="M 56 18 L 36 62 L 54 62 L 46 102 L 86 56 L 66 56 L 76 18 Z"
          fill={`url(#${gradId})`}
        />
      ) : null}

      {type === "codex" ? (
        <g>
          {/* 렌즈 */}
          <circle
            cx="50"
            cy="50"
            r="22"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="6"
          />
          {/* 손잡이 */}
          <line
            x1="68"
            y1="68"
            x2="90"
            y2="90"
            stroke={`url(#${gradId})`}
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* 안쪽 코드 라인 2개 */}
          <line
            x1="40"
            y1="46"
            x2="60"
            y2="46"
            stroke={`url(#${gradId})`}
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.65"
          />
          <line
            x1="40"
            y1="54"
            x2="56"
            y2="54"
            stroke={`url(#${gradId})`}
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.65"
          />
        </g>
      ) : null}

      {type === "claude" ? (
        <g>
          {/* 좌측 연결선 */}
          <line
            x1="34"
            y1="38"
            x2="34"
            y2="92"
            stroke={`url(#${gradId})`}
            strokeWidth="2.5"
            strokeOpacity="0.45"
          />
          {/* 3단 적층 */}
          <rect
            x="32"
            y="80"
            width="60"
            height="14"
            rx="3"
            fill={`url(#${gradId})`}
            fillOpacity="0.45"
          />
          <rect
            x="38"
            y="60"
            width="48"
            height="14"
            rx="3"
            fill={`url(#${gradId})`}
            fillOpacity="0.72"
          />
          <rect
            x="44"
            y="40"
            width="36"
            height="14"
            rx="3"
            fill={`url(#${gradId})`}
          />
        </g>
      ) : null}

      {type === "copilot" ? (
        <g>
          {/* 뒤쪽(보조) 커서 */}
          <path
            d="M 30 24 L 30 74 L 42 63 L 50 83 L 56 80 L 48 61 L 62 59 Z"
            fill={`url(#${gradId})`}
            fillOpacity="0.55"
          />
          {/* 앞쪽(주) 커서 */}
          <path
            d="M 60 36 L 60 90 L 73 78 L 82 100 L 88 97 L 79 76 L 94 73 Z"
            fill={`url(#${gradId})`}
          />
        </g>
      ) : null}
    </svg>
  );
}

export default ResultIllustration;
