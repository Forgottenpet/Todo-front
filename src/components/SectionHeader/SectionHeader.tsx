import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
};

export function SectionHeader({ title, actionLabel }: SectionHeaderProps) {
  return (
    <Box className="mb-3 flex-row items-center justify-between">
      <Text className="text-xs font-bold uppercase tracking-widest text-slate-500">
        {title}
      </Text>
      {actionLabel ? (
        <Text className="text-xs font-bold text-blue-600">{actionLabel}</Text>
      ) : null}
    </Box>
  );
}
