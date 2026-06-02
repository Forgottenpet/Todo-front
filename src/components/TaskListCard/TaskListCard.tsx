import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { Box } from '@/components/ui/box';
import { ProgressBar } from '@/components/ProgressBar';
import { TagPill } from '@/components/TagPill';
import type { TaskList } from '@/types';

type TaskListCardProps = {
  item: TaskList;
  onPress?: (item: TaskList) => void;
};

export function TaskListCard({ item, onPress }: TaskListCardProps) {
  const progress =
    item.totalTasks === 0
      ? 0
      : Math.round((item.completedTasks / item.totalTasks) * 100);

  return (
    <Pressable
      onPress={() => onPress?.(item)}
      className="mb-4 overflow-hidden rounded-2xl bg-white active:opacity-80">
      <Box className="border border-slate-100 p-5">
        <Box
          className="absolute bottom-0 left-0 top-0 w-1"
          style={{ backgroundColor: item.accentColor }}
        />

        <Box className="gap-4 pl-2">
          <Box className="flex-row items-start justify-between gap-3">
            <Box className="flex-1 gap-2">
              <TagPill label={item.icon ?? 'List'} color={`${item.accentColor}26`} />
              <Text className="text-xl font-bold text-slate-950">{item.title}</Text>
              {item.description ? (
                <Text className="text-sm text-slate-500">{item.description}</Text>
              ) : null}
            </Box>

            <Text className="text-sm font-bold text-slate-500">{progress}%</Text>
          </Box>

          <ProgressBar value={progress} color={item.accentColor} />

          <Text className="text-xs text-slate-500">
            {item.completedTasks} of {item.totalTasks} tasks completed
          </Text>
        </Box>
      </Box>
    </Pressable>
  );
}
