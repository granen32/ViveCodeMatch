import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { isResultType, results } from "@/data/results";
import type { ResultType } from "@/types/test";

/**
 * 결과별 동적 OG 이미지 (PROJECT_GUIDELINES §14).
 *
 * - 1200×630
 * - 타입별 그라디언트 + title/subtitle/description + 일러스트레이션
 * - 한글 렌더링을 위해 Google Fonts에서 Noto Sans KR 서브셋을 동적 로드
 * - Tailwind className 대신 inline style만 사용 (Satori 제약)
 * - 일러스트는 ResultIllustration과 동일 디자인을 inline SVG로 복제
 */

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "VibeCode Match 결과 카드";

const gradientMap: Record<ResultType, { from: string; to: string }> = {
  cursor: { from: "#10b981", to: "#06b6d4" },
  codex: { from: "#3b82f6", to: "#6366f1" },
  claude: { from: "#f59e0b", to: "#f97316" },
  copilot: { from: "#8b5cf6", to: "#a855f7" },
};

async function loadGoogleFont(
  family: string,
  text: string
): Promise<ArrayBuffer> {
  const url = `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(
    text
  )}`;
  const cssResponse = await fetch(url);
  if (!cssResponse.ok) {
    throw new Error(`Failed to fetch Google Fonts CSS for ${family}`);
  }
  const css = await cssResponse.text();
  const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!match) {
    throw new Error(`Failed to extract font URL for ${family}`);
  }
  const fontResponse = await fetch(match[1]);
  if (!fontResponse.ok) {
    throw new Error(`Failed to fetch font binary for ${family}`);
  }
  return fontResponse.arrayBuffer();
}

interface IllustrationProps {
  type: ResultType;
  from: string;
  to: string;
}

function OgIllustration({ type, from, to }: IllustrationProps) {
  const gradId = `og-illust-${type}`;
  return (
    <svg
      width="340"
      height="340"
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="52" fill={`url(#${gradId})`} fillOpacity="0.18" />

      {type === "cursor" ? (
        <path
          d="M 56 18 L 36 62 L 54 62 L 46 102 L 86 56 L 66 56 L 76 18 Z"
          fill={`url(#${gradId})`}
        />
      ) : null}

      {type === "codex" ? (
        <g>
          <circle
            cx="50"
            cy="50"
            r="22"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="6"
          />
          <line
            x1="68"
            y1="68"
            x2="90"
            y2="90"
            stroke={`url(#${gradId})`}
            strokeWidth="6"
            strokeLinecap="round"
          />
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
          <line
            x1="34"
            y1="38"
            x2="34"
            y2="92"
            stroke={`url(#${gradId})`}
            strokeWidth="2.5"
            strokeOpacity="0.45"
          />
          <rect x="32" y="80" width="60" height="14" rx="3" fill={`url(#${gradId})`} fillOpacity="0.45" />
          <rect x="38" y="60" width="48" height="14" rx="3" fill={`url(#${gradId})`} fillOpacity="0.72" />
          <rect x="44" y="40" width="36" height="14" rx="3" fill={`url(#${gradId})`} />
        </g>
      ) : null}

      {type === "copilot" ? (
        <g>
          <path
            d="M 30 24 L 30 74 L 42 63 L 50 83 L 56 80 L 48 61 L 62 59 Z"
            fill={`url(#${gradId})`}
            fillOpacity="0.55"
          />
          <path
            d="M 60 36 L 60 90 L 73 78 L 82 100 L 88 97 L 79 76 L 94 73 Z"
            fill={`url(#${gradId})`}
          />
        </g>
      ) : null}
    </svg>
  );
}

interface ImageProps {
  params: Promise<{ type: string }>;
}

export default async function OpenGraphImage({ params }: ImageProps) {
  const { type } = await params;
  if (!isResultType(type)) notFound();

  const result = results[type];
  const gradient = gradientMap[type];
  const tagline = "12개 질문으로 알아보는 나의 AI 코딩 파트너 유형";
  const wordmark = "VibeCode Match";

  const boldText = `${result.title}${result.subtitle}${wordmark}`;
  const regularText = `${result.description}${tagline}`;

  let boldFont: ArrayBuffer | null = null;
  let regularFont: ArrayBuffer | null = null;
  try {
    [boldFont, regularFont] = await Promise.all([
      loadGoogleFont("Noto+Sans+KR:wght@700", boldText),
      loadGoogleFont("Noto+Sans+KR:wght@400", regularText),
    ]);
  } catch {
    // 폰트 로드 실패 시 시스템 폰트로 폴백
  }

  const fonts =
    boldFont && regularFont
      ? [
          { name: "Noto Sans KR", data: boldFont, weight: 700 as const, style: "normal" as const },
          { name: "Noto Sans KR", data: regularFont, weight: 400 as const, style: "normal" as const },
        ]
      : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#020617",
          color: "#ffffff",
          padding: "64px 80px",
          fontFamily: '"Noto Sans KR", sans-serif',
        }}
      >
        <div
          style={{
            width: "128px",
            height: "8px",
            borderRadius: "999px",
            background: `linear-gradient(90deg, ${gradient.from}, ${gradient.to})`,
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            flex: 1,
            marginTop: "40px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              paddingRight: "48px",
            }}
          >
            <div style={{ fontSize: "28px", fontWeight: 400, color: "#cbd5e1", display: "flex" }}>
              {result.subtitle}
            </div>
            <div
              style={{
                marginTop: "12px",
                fontSize: "92px",
                fontWeight: 700,
                lineHeight: 1.1,
                color: "#ffffff",
                display: "flex",
              }}
            >
              {result.title}
            </div>
            <div
              style={{
                marginTop: "32px",
                fontSize: "26px",
                fontWeight: 400,
                lineHeight: 1.5,
                color: "#cbd5e1",
                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: 3,
                overflow: "hidden",
              }}
            >
              {result.description}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "340px",
              flexShrink: 0,
            }}
          >
            <OgIllustration type={type} from={gradient.from} to={gradient.to} />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "22px",
            color: "#64748b",
            marginTop: "32px",
          }}
        >
          <span
            style={{
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              fontWeight: 700,
              color: "#94a3b8",
            }}
          >
            {wordmark}
          </span>
          <span style={{ fontWeight: 400 }}>{tagline}</span>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
