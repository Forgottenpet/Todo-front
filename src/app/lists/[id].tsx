import { router, Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, RefreshControl } from 'react-native';

import {
  ConfirmDialog,
  EmptyState,
  ErrorState,
  FloatingActionButton,
  LoadingState,
  ProgressBar,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  SectionHeader,
  StatCard,
  Surface,
  TagPill,
  TaskItem,
} from '@/components';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { useTaskListDetail } from '@/hooks';
import { getApiErrorMessage, listsService, tasksService } from '@/services';
import type { Task } from '@/types';

export default function TaskListDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { error, list, load, loading, refresh, setTasks, tasks } = useTaskListDetail(id);
  const [actionError, setActionError] = useState<string | null>(null);
  const [deleteVisible, setDeleteVisible] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [togglingTaskId, setTogglingTaskId] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  if (loading) {
    return (
      <ScreenContainer>
        <Stack.Screen options={{ title: 'Loading list' }} />
        <LoadingState message="Loading list detail..." />
      </ScreenContainer>
    );
  }

  if (!list || error) {
    return (
      <ScreenContainer>
        <Stack.Screen options={{ title: 'List not found' }} />
        <Box className="flex-1 justify-center">
          {error ? (
            <ErrorState message={error} onRetry={load} />
          ) : (
            <EmptyState
              title="List not found"
              message="This list does not exist or you do not have access to it."
              actionLabel="Go home"
              onActionPress={() => router.replace('/(tabs)')}
            />
          )}
        </Box>
      </ScreenContainer>
    );
  }

  const completedCount = tasks.filter((task) => task.completed).length;
  const remainingCount = tasks.length - completedCount;
  const progress =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  const openTask = (task: Task) => {
    router.push({
      pathname: '/lists/[id]/tasks/[taskId]',
      params: { id: list.id, taskId: task.id },
    });
  };

  const createTask = () => {
    router.push({
      pathname: '/lists/[id]/tasks/create',
      params: { id: list.id },
    });
  };

  const editList = () => {
    router.push({
      pathname: '/lists/[id]/edit',
      params: { id: list.id },
    });
  };

  const toggleTask = async (task: Task) => {
    const completed = !task.completed;

    setActionError(null);
    setTogglingTaskId(task.id);
    setTasks((current) =>
      current.map((item) =>
        item.id === task.id
          ? {
              ...item,
              completed,
              status: completed ? 'completed' : 'todo',
            }
          : item,
      ),
    );

    try {
      const updated = await tasksService.updateTaskStatus(task.id, { completed });
      setTasks((current) =>
        current.map((item) => (item.id === task.id ? updated : item)),
      );
    } catch (err) {
      setActionError(getApiErrorMessage(err));
      setTasks((current) =>
        current.map((item) => (item.id === task.id ? task : item)),
      );
    } finally {
      setTogglingTaskId(null);
    }
  };

  const deleteList = async () => {
    if (!list) return;

    try {
      setActionError(null);
      setDeleting(true);
      await listsService.deleteTaskList(list.id);
      setDeleteVisible(false);
      router.replace('/(tabs)');
    } catch (err) {
      setActionError(getApiErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <ScreenContainer>
      <Stack.Screen options={{ title: list.title }} />

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-36"
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
        ListHeaderComponent={
          <Box>
            <ScreenHeader
              title={list.title}
              subtitle={list.description}
              actionLabel="Edit"
              onActionPress={editList}
            />

            <Surface className="mb-6 gap-5 p-6">
              <Box className="absolute bottom-0 left-0 top-0 w-1.5 rounded-l-3xl" style={{ backgroundColor: list.accentColor }} />
              <Box className="gap-3 pl-2">
                <TagPill label={list.icon ?? 'List'} color={`${list.accentColor}33`} />
                <Text className="text-xl font-extrabold text-slate-950">
                  Course progress
                </Text>
              </Box>

              <Box className="gap-2 pl-2">
                <Box className="flex-row items-center justify-between">
                  <Text className="text-sm font-bold text-slate-600">Progress</Text>
                  <Text className="text-sm font-extrabold text-slate-950">{progress}%</Text>
                </Box>
                <ProgressBar value={progress} color={list.accentColor} />
              </Box>
            </Surface>

            <Box className="mb-4 flex-row gap-3">
              <StatCard value={remainingCount} label="Remaining" />
              <StatCard value={completedCount} label="Completed" />
            </Box>

            <Box className="mb-6">
              <PrimaryButton
                label="Delete list"
                variant="danger"
                onPress={() => setDeleteVisible(true)}
              />
            </Box>

            <SectionHeader title="Ongoing tasks" actionLabel={`${tasks.length} total`} />
            {actionError ? <ErrorState message={actionError} /> : null}
          </Box>
        }
        ListEmptyComponent={
          <EmptyState
            title="No tasks yet"
            message="Create the first task for this list and start tracking progress."
            actionLabel="Create task"
            onActionPress={createTask}
          />
        }
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onPress={openTask}
            onToggle={toggleTask}
            toggleDisabled={togglingTaskId === item.id}
          />
        )}
      />

      <FloatingActionButton onPress={createTask} />

      <ConfirmDialog
        visible={deleteVisible}
        title="Delete list?"
        message="This will delete the list and its tasks. This action cannot be undone."
        confirmLabel="Delete list"
        loading={deleting}
        onConfirm={deleteList}
        onCancel={() => setDeleteVisible(false)}
      />
    </ScreenContainer>
  );
}
