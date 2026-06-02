import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import {
  ConfirmDialog,
  EmptyState,
  ErrorState,
  LoadingState,
  MetadataCard,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  Surface,
  TagPill,
} from '@/components';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { useAsyncAction, useTask } from '@/hooks';

export default function TaskDetailScreen() {
  const { id, taskId } = useLocalSearchParams<{ id: string; taskId: string }>();
  const [deleteVisible, setDeleteVisible] = useState(false);
  const { error, load, loading, remove, task } = useTask(taskId);
  const { loading: actionLoading, run } = useAsyncAction();

  if (loading) {
    return (
      <ScreenContainer>
        <Stack.Screen options={{ title: 'Loading task' }} />
        <LoadingState message="Loading task..." />
      </ScreenContainer>
    );
  }

  if (!task || error) {
    return (
      <ScreenContainer>
        <Stack.Screen options={{ title: 'Task not found' }} />
        <Box className="flex-1 justify-center">
          {error ? (
            <ErrorState message={error} onRetry={load} />
          ) : (
            <EmptyState
              title="Task not found"
              message="This task does not exist or you do not have access to it."
              actionLabel="Back to list"
              onActionPress={() => router.back()}
            />
          )}
        </Box>
      </ScreenContainer>
    );
  }

  const editTask = () => {
    router.push({
      pathname: '/lists/[id]/tasks/[taskId]/edit',
      params: { id, taskId: task.id },
    });
  };

  const closeAfterDelete = async () => {
    await run(remove);
    setDeleteVisible(false);
    router.replace({
      pathname: '/lists/[id]',
      params: { id },
    });
  };

  return (
    <ScreenContainer scroll>
      <Stack.Screen options={{ title: task.title }} />

      <ScreenHeader title="Task detail" subtitle={task.listTitle ?? 'Task'} />

      <Surface className="mb-5 gap-5">
        <Box className="flex-row items-center justify-between gap-3">
          <TagPill
            label={task.completed ? 'Completed' : task.status.replace('_', ' ')}
            color={task.completed ? '#BBF7D0' : '#DBEAFE'}
          />
          {task.priority ? <TagPill label={task.priority} color="#FDE2E4" /> : null}
        </Box>

        <Box className="gap-2">
          <Text className="text-3xl font-extrabold text-slate-950">{task.title}</Text>
          {task.description ? (
            <Text className="text-base leading-6 text-slate-500">
              {task.description}
            </Text>
          ) : null}
        </Box>
      </Surface>

      <Box className="mb-6 gap-3">
        <MetadataCard label="Due date" value={task.dueDate ?? 'No due date'} />
        <MetadataCard label="Linked list" value={task.listTitle ?? task.listId} />
      </Box>

      <Box className="gap-3">
        <PrimaryButton label="Edit task" onPress={editTask} />
        <PrimaryButton
          label="Delete task"
          onPress={() => setDeleteVisible(true)}
          variant="danger"
        />
      </Box>

      <ConfirmDialog
        visible={deleteVisible}
        title="Delete task?"
        message="This action cannot be undone. The task will be removed when backend delete is connected."
        confirmLabel="Delete task"
        loading={actionLoading}
        onConfirm={closeAfterDelete}
        onCancel={() => setDeleteVisible(false)}
      />
    </ScreenContainer>
  );
}
