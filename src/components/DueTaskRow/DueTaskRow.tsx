import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { Surface } from '@/components/Surface';

type DueTaskRowProps = {
  title: string;
  dueDate?: string;
  color?: string;
};

export function DueTaskRow({ title, dueDate, color = '#93C5FD' }: DueTaskRowProps) {
  return (
    <Surface className="p-4">
      <Box className="flex-row items-center justify-between gap-3">
        <Box className="flex-1 flex-row items-center gap-3">
          <Box className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
          <Text className="flex-1 text-sm font-bold text-slate-800">{title}</Text>
        </Box>
        {dueDate ? (
          <Text className="text-xs font-bold text-slate-500">{dueDate}</Text>
        ) : null}
      </Box>
    </Surface>
  );
}
