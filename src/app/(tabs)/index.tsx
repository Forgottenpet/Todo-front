import { router, useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { FlatList, RefreshControl } from 'react-native';

import {
  EmptyState,
  ErrorState,
  FloatingActionButton,
  LoadingState,
  ScreenContainer,
  ScreenHeader,
  SectionHeader,
  TaskListCard,
} from '@/components';
import { Box } from '@/components/ui/box';
import { useTaskLists } from '@/hooks';
import type { TaskList } from '@/types';

export default function HomeScreen() {
  const { error, lists, load, loading, refresh, refreshing } = useTaskLists();

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  const openTaskList = (item: TaskList) => {
    router.push({
      pathname: '/lists/[id]',
      params: { id: item.id },
    });
  };

  const createTaskList = () => {
    router.push('/lists/create');
  };

  return (
    <ScreenContainer>
      <FlatList
        data={lists}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-36"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        ListHeaderComponent={
          <Box>
            <ScreenHeader
              title="Your Atelier"
              subtitle="Focus on what matters today."
              actionLabel="New list"
              onActionPress={createTaskList}
            />

            <SectionHeader title="Task lists" actionLabel={`${lists.length} total`} />
          </Box>
        }
        ListEmptyComponent={
          loading ? (
            <LoadingState message="Loading your lists..." />
          ) : error ? (
            <ErrorState message={error} onRetry={load} />
          ) : (
            <EmptyState
              title="No lists yet"
              message="Create your first list to organize tasks by class, project, or priority."
              actionLabel="Create list"
              onActionPress={createTaskList}
            />
          )
        }
        renderItem={({ item }) => <TaskListCard item={item} onPress={openTaskList} />}
      />

      <FloatingActionButton onPress={createTaskList} />
    </ScreenContainer>
  );
}
