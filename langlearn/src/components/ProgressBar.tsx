interface ProgressBarProps {
  value: number; // 0-100
  className?: string;
  color?: string;
  showLabel?: boolean;
  height?: number;
}

export default function ProgressBar({ value, className = '', color, showLabel = false, height = 8 }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={className}>
      {showLabel && (
        <div className="flex justify-between text-xs text-slate-500 mb-1">
          <span>进度</span>
          <span>{Math.round(clamped)}%</span>
        </div>
      )}
      <div className="w-full bg-slate-200 rounded-full overflow-hidden" style={{ height }}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${clamped}%`, backgroundColor: color ?? '#3478ff' }}
        />
      </div>
    </div>
  );
}
