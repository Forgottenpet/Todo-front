import { useCallback, useEffect, useState } from 'react';

import { getApiErrorMessage, searchService } from '@/services';
import type { ApiSearchRequest, Task, TaskList } from '@/types';

export function useSearch(initialRequest: ApiSearchRequest = {}) {
  const [request, setRequest] = useState<ApiSearchRequest>(initialRequest);
  const [lists, setLists] = useState<TaskList[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (nextRequest: ApiSearchRequest = request) => {
    try {
      setError(null);
      setLoading(true);
      setRequest(nextRequest);
      const result = await searchService.searchTodos(nextRequest);
      setLists(result.lists);
      setTasks(result.tasks);
      return result;
    } catch (err) {
      setError(getApiErrorMessage(err));
      setLists([]);
      setTasks([]);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [request]);

  useEffect(() => {
    if (request.query || request.priority || request.completed !== undefined || request.dueDate) {
      search(request).catch(() => {});
    }
  }, []);

  return {
    error,
    lists,
    loading,
    request,
    search,
    setRequest,
    setTasks,
    tasks,
  };
}
