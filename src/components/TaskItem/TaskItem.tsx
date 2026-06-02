import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { TagPill } from '@/components/TagPill';
import type { Task } from '@/types';

type TaskItemProps = {
  task: Task;
  onPress?: (task: Task) => void;
  onToggle?: (task: Task) => void;
  toggleDisabled?: boolean;
};

export function TaskItem({ task, onPress, onToggle, toggleDisabled }: TaskItemProps) {
  return (
    <Pressable
      onPress={() => onPress?.(task)}
      className="mb-3 rounded-2xl border border-slate-100 bg-white p-4 active:opacity-80">
      <Box className="flex-row gap-3">
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: task.completed }}
          disabled={!onToggle || toggleDisabled}
          onPress={(event) => {
            event.stopPropagation();
            onToggle?.(task);
          }}
          className={`mt-1 h-6 w-6 items-center justify-center rounded-md border ${
            task.completed ? 'border-emerald-400 bg-emerald-400' : 'border-slate-300'
          } ${toggleDisabled ? 'opacity-60' : ''}`}>
          {task.completed ? <Text className="text-xs font-extrabold text-white">{'\u2713'}</Text> : null}
        </Pressable>

        <Box className="flex-1 gap-2">
          <Box className="flex-row items-start justify-between gap-3">
            <Text
              className={`flex-1 text-base font-bold ${
                task.completed ? 'text-slate-400 line-through' : 'text-slate-950'
              }`}>
              {task.title}
            </Text>
            {task.priority ? <TagPill label={task.priority} color="#FDE2E4" /> : null}
          </Box>

          {task.description ? (
            <Text className="text-sm text-slate-500">{task.description}</Text>
          ) : null}

          {task.dueDate ? (
            <Text className="text-xs font-medium text-slate-400">Due {task.dueDate}</Text>
          ) : null}
        </Box>
      </Box>
    </Pressable>
  );
}
