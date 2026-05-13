interface ProgressProps {
  /** 현재 진행 값 (0 이상) */
  value: number;
  /** 전체 최대 값 (1 이상) */
  max: number;
  /** 추가 className 확장 */
  className?: string;
  /** 스크린리더용 라벨. 미지정 시 진행률 퍼센트로 자동 생성 */
  ariaLabel?: string;
}

/**
 * 공통 Progress 컴포넌트.
 * - role="progressbar" + aria-valuenow/min/max 제공 (지침 §15 접근성)
 * - Server Component 가능 (이벤트 핸들러 없음)
 */
export function Progress({
  value,
  max,
  className = "",
  ariaLabel,
}: ProgressProps) {
  const safeMax = Math.max(1, max);
  const clampedValue = Math.max(0, Math.min(safeMax, value));
  const percent = Math.round((clampedValue / safeMax) * 100);

  return (
    <div
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-label={ariaLabel ?? `진행률 ${percent}%`}
      className={`h-2 w-full overflow-hidden rounded-full bg-white/10 ${className}`.trim()}
    >
      <div
        aria-hidden="true"
        className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-blue-400 to-violet-400 transition-[width] duration-300 ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

export default Progress;
