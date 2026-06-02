import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import {
  DatePickerField,
  EmptyState,
  ErrorState,
  FormField,
  LoadingState,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  TagPill,
} from '@/components';
import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { useAsyncAction, useTask } from '@/hooks';
import {
  mapTaskPriorityToApiPriority,
  normalizeDueDateForApi,
} from '@/services/mappers';
import type { TaskPriority } from '@/types';

const priorities: TaskPriority[] = ['low', 'medium', 'high'];

export default function EditTaskScreen() {
  const { id, taskId } = useLocalSearchParams<{ id: string; taskId: string }>();
  const { error: loadError, load, loading: loadingTask, task, update } = useTask(taskId);
  const { error, loading, run } = useAsyncAction();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');

  useEffect(() => {
    if (!task) return;

    setTitle(task.title);
    setDescription(task.description ?? '');
    setDueDate(task.dueDate ?? new Date().toISOString().slice(0, 10));
    setPriority(task.priority ?? 'medium');
  }, [task]);

  if (loadingTask) {
    return (
      <ScreenContainer>
        <Stack.Screen options={{ title: 'Loading task' }} />
        <LoadingState message="Loading task..." />
      </ScreenContainer>
    );
  }

  if (!task || loadError) {
    return (
      <ScreenContainer>
        <Stack.Screen options={{ title: 'Task not found' }} />
        <Box className="flex-1 justify-center">
          {loadError ? (
            <ErrorState message={loadError} onRetry={load} />
          ) : (
            <EmptyState
              title="Task not found"
              message="This task does not exist or you do not have access to it."
              actionLabel="Back"
              onActionPress={() => router.back()}
            />
          )}
        </Box>
      </ScreenContainer>
    );
  }

  const saveTask = async () => {
    await run(() =>
      update({
        title: title.trim(),
        description: description.trim(),
        completed: task.completed,
        priority: mapTaskPriorityToApiPriority(priority),
        dueDate: normalizeDueDateForApi(dueDate),
      }),
    );

    router.replace({
      pathname: '/lists/[id]/tasks/[taskId]',
      params: { id, taskId: task.id },
    });
  };

  return (
    <ScreenContainer scroll>
      <Stack.Screen options={{ title: 'Edit task' }} />

      <ScreenHeader title="Edit task" subtitle="Update the task details." />

      <Box className="mb-5 flex-row gap-2">
        <TagPill label={task.status.replace('_', ' ')} color="#DBEAFE" />
        <TagPill label={task.listTitle ?? 'Task list'} color="#EDE9FE" />
      </Box>

      <Box className="gap-5">
        <FormField
          label="Task title"
          value={title}
          onChangeText={setTitle}
          placeholder="Task title"
        />

        <FormField
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="Task description"
          multiline
          numberOfLines={5}
          textAlignVertical="top"
          className="min-h-32 pt-4"
        />

        <DatePickerField
          label="Due date"
          value={dueDate}
          minDate={new Date().toISOString().slice(0, 10)}
          onChange={setDueDate}
        />

        <Box className="gap-3">
          <Text className="text-xs font-bold uppercase text-slate-600">Priority</Text>
          <Box className="flex-row gap-2">
            {priorities.map((item) => (
              <Pressable
                key={item}
                onPress={() => setPriority(item)}
                className={`rounded-full px-4 py-2 ${
                  priority === item ? 'bg-blue-600' : 'bg-white'
                }`}>
                <Text
                  className={`text-sm font-bold ${
                    priority === item ? 'text-white' : 'text-slate-600'
                  }`}>
                  {item}
                </Text>
              </Pressable>
            ))}
          </Box>
        </Box>

        {error ? <ErrorState message={error} /> : null}

        <Box className="mt-4 gap-3">
          <PrimaryButton
            label="Save changes"
            loading={loading}
            disabled={!title.trim() || !description.trim() || !dueDate.trim()}
            onPress={saveTask}
          />
          <PrimaryButton label="Cancel" variant="secondary" onPress={() => router.back()} />
        </Box>
      </Box>
    </ScreenContainer>
  );
}
