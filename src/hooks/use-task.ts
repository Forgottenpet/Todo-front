import { useCallback, useEffect, useState } from 'react';

import { getApiErrorMessage, tasksService } from '@/services';
import type {
  ApiCreateTaskRequest,
  ApiUpdateTaskRequest,
  ApiUpdateTaskStatusRequest,
  Task,
} from '@/types';

export function useTask(id?: string) {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) return;

    try {
      setError(null);
      setLoading(true);
      setTask(await tasksService.getTask(id));
    } catch (err) {
      setError(getApiErrorMessage(err));
      setTask(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const updateStatus = useCallback(
    async (request: ApiUpdateTaskStatusRequest) => {
      if (!id) return null;
      const updated = await tasksService.updateTaskStatus(id, request);
      setTask(updated);
      return updated;
    },
    [id],
  );

  const update = useCallback(
    async (request: ApiUpdateTaskRequest) => {
      if (!id) return null;
      const updated = await tasksService.updateTask(id, request);
      setTask(updated);
      return updated;
    },
    [id],
  );

  const remove = useCallback(async () => {
    if (!id) return;
    await tasksService.deleteTask(id);
    setTask(null);
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  return { error, load, loading, remove, task, update, updateStatus };
}

export function useCreateTask(taskListId?: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = useCallback(
    async (request: ApiCreateTaskRequest) => {
      if (!taskListId) return null;

      try {
        setError(null);
        setLoading(true);
        return await tasksService.createTask(taskListId, request);
      } catch (err) {
        setError(getApiErrorMessage(err));
        return null;
      } finally {
        setLoading(false);
      }
    },
    [taskListId],
  );

  return { create, error, loading };
}
