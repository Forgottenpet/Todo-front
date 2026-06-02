import { useCallback, useEffect, useState } from 'react';

import { getApiErrorMessage, listsService } from '@/services';
import type { ApiCreateTaskListRequest, ApiUpdateTaskListRequest, TaskList } from '@/types';

export function useTaskLists() {
  const [lists, setLists] = useState<TaskList[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      setLists(await listsService.getTaskLists());
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      setRefreshing(true);
      setLists(await listsService.getTaskLists());
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setRefreshing(false);
    }
  }, []);

  const createList = useCallback(async (request: ApiCreateTaskListRequest) => {
    const created = await listsService.createTaskList(request);
    setLists((current) => [created, ...current]);
    return created;
  }, []);

  const updateList = useCallback(
    async (id: string, request: ApiUpdateTaskListRequest) => {
      const updated = await listsService.updateTaskList(id, request);
      setLists((current) => current.map((item) => (item.id === id ? updated : item)));
      return updated;
    },
    [],
  );

  const deleteList = useCallback(async (id: string) => {
    await listsService.deleteTaskList(id);
    setLists((current) => current.filter((item) => item.id !== id));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return {
    createList,
    deleteList,
    error,
    lists,
    load,
    loading,
    refresh,
    refreshing,
    updateList,
  };
}
