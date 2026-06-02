import { router } from 'expo-router';
import { useState } from 'react';

import {
  DatePickerField,
  EmptyState,
  ErrorState,
  FilterChip,
  FormField,
  LoadingState,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  SectionHeader,
  TaskItem,
  TaskListCard,
} from '@/components';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { useSearch } from '@/hooks';
import { getApiErrorMessage, tasksService } from '@/services';
import { mapTaskPriorityToApiPriority } from '@/services/mappers';
import type { ApiPriority, Task, TaskList, TaskPriority } from '@/types';

type StatusFilter = 'all' | 'completed' | 'pending';

const priorities: Array<TaskPriority | 'all'> = ['all', 'low', 'medium', 'high'];
const statuses: StatusFilter[] = ['all', 'pending', 'completed'];

export default function SearchScreen() {
  const { error, lists, loading, search, setTasks, tasks } = useSearch();
  const [query, setQuery] = useState('');
  const [priority, setPriority] = useState<TaskPriority | 'all'>('all');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [dueDate, setDueDate] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [togglingTaskId, setTogglingTaskId] = useState<string | null>(null);

  const openList = (item: TaskList) => {
    router.push({
      pathname: '/lists/[id]',
      params: { id: item.id },
    });
  };

  const openTask = (task: Task) => {
    router.push({
      pathname: '/lists/[id]/tasks/[taskId]',
      params: { id: task.listId, taskId: task.id },
    });
  };

  const buildCompletedFilter = () => {
    if (status === 'completed') return true;
    if (status === 'pending') return false;
    return undefined;
  };

  const runSearch = async () => {
    setHasSearched(true);
    setActionError(null);

    await search({
      query: query.trim() || undefined,
      priority:
        priority === 'all'
          ? undefined
          : (mapTaskPriorityToApiPriority(priority) as ApiPriority),
      completed: buildCompletedFilter(),
      dueDate: dueDate.trim() || undefined,
    });
  };

  const clearFilters = async () => {
    setQuery('');
    setPriority('all');
    setStatus('all');
    setDueDate('');
    setActionError(null);
    setHasSearched(false);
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

  const hasResults = lists.length > 0 || tasks.length > 0;

  return (
    <ScreenContainer scroll>
      <ScreenHeader
        title="Search"
        subtitle="Find lists and tasks using backend filters."
      />

      <Box className="mb-6 gap-5">
        <FormField
          label="Search"
          placeholder="Search tasks, lists, or notes..."
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
        />

        <Box className="gap-3">
          <Text className="text-xs font-bold uppercase text-slate-600">Priority</Text>
          <Box className="flex-row flex-wrap gap-2">
            {priorities.map((item) => (
              <FilterChip
                key={item}
                label={item}
                selected={priority === item}
                onPress={() => setPriority(item)}
              />
            ))}
          </Box>
        </Box>

        <Box className="gap-3">
          <Text className="text-xs font-bold uppercase text-slate-600">Status</Text>
          <Box className="flex-row flex-wrap gap-2">
            {statuses.map((item) => (
              <FilterChip
                key={item}
                label={item}
                selected={status === item}
                onPress={() => setStatus(item)}
              />
            ))}
          </Box>
        </Box>

        <DatePickerField
          label="Due date"
          value={dueDate}
          minDate={new Date().toISOString().slice(0, 10)}
          onChange={setDueDate}
        />

        <Box className="flex-row gap-3">
          <Box className="flex-1">
            <PrimaryButton label="Search" loading={loading} onPress={runSearch} />
          </Box>
          <Box className="flex-1">
            <PrimaryButton label="Clear" variant="secondary" onPress={clearFilters} />
          </Box>
        </Box>
      </Box>

      {loading ? <LoadingState message="Searching..." /> : null}
      {error ? <ErrorState message={error} onRetry={runSearch} /> : null}
      {actionError ? <ErrorState message={actionError} /> : null}

      {!loading && !error && !hasSearched ? (
        <EmptyState
          title="Ready to search"
          message="Use the text field or filters, then tap Search."
        />
      ) : null}

      {!loading && !error && hasSearched && !hasResults ? (
        <EmptyState
          title="No matches"
          message="Try changing the query, priority, status, or due date."
        />
      ) : null}

      {!loading && !error && hasResults ? (
        <Box className="gap-6">
          <Box>
            <SectionHeader title="Matched lists" actionLabel={`${lists.length} found`} />
            {lists.length === 0 ? (
              <Text className="text-sm text-slate-500">No matching lists.</Text>
            ) : (
              lists.map((item) => (
                <TaskListCard key={item.id} item={item} onPress={openList} />
              ))
            )}
          </Box>

          <Box>
            <SectionHeader title="Tasks and exercises" actionLabel={`${tasks.length} found`} />
            {tasks.length === 0 ? (
              <Text className="text-sm text-slate-500">No matching tasks.</Text>
            ) : (
              tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onPress={openTask}
                  onToggle={toggleTask}
                  toggleDisabled={togglingTaskId === task.id}
                />
              ))
            )}
          </Box>
        </Box>
      ) : null}
    </ScreenContainer>
  );
}
