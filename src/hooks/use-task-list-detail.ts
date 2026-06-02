import { useCallback, useEffect, useState } from 'react';

import { getApiErrorMessage, listsService } from '@/services';
import type { Task, TaskList } from '@/types';

export function useTaskListDetail(id?: string) {
  const [list, setList] = useState<TaskList | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) return;

    try {
      setError(null);
      setLoading(true);
      const detail = await listsService.getTaskListDetail(id);
      setList(detail.list);
      setTasks(detail.tasks);
    } catch (err) {
      setError(getApiErrorMessage(err));
      setList(null);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const refresh = useCallback(async () => {
    if (!id) return;

    try {
      setError(null);
      const detail = await listsService.getTaskListDetail(id);
      setList(detail.list);
      setTasks(detail.tasks);
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  return { error, list, load, loading, refresh, setTasks, tasks };
}
