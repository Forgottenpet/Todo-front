import { Box } from '@/components/ui/box';

type ProgressBarProps = {
  value: number;
  color?: string;
};

export function ProgressBar({ value, color = '#60A5FA' }: ProgressBarProps) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <Box className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
      <Box
        className="h-full rounded-full"
        style={{ width: `${safeValue}%`, backgroundColor: color }}
      />
    </Box>
  );
}
