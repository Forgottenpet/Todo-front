import { Box } from '@/components/ui/box';

type SurfaceProps = {
  children: React.ReactNode;
  className?: string;
};

export function Surface({ children, className = '' }: SurfaceProps) {
  return (
    <Box className={`rounded-3xl border border-slate-100 bg-white p-5 ${className}`}>
      {children}
    </Box>
  );
}
