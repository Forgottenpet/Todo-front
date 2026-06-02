import { http } from '@/services/api';
import { mapApiTaskToTask } from '@/services/mappers';
import type {
  ApiCreateTaskRequest,
  ApiTask,
  ApiUpdateTaskRequest,
  ApiUpdateTaskStatusRequest,
} from '@/types';

export async function getTasksByList(taskListId: string) {
  const { data } = await http.get<ApiTask[]>(
    `/task-lists/${taskListId}/tasks`,
  );

  return data.map(mapApiTaskToTask);
}

export async function getTask(id: string) {
  const { data } = await http.get<ApiTask>(`/tasks/${id}`);

  return mapApiTaskToTask(data);
}

export async function createTask(
  taskListId: string,
  request: ApiCreateTaskRequest,
) {
  const { data } = await http.post<ApiTask>(
    `/task-lists/${taskListId}/tasks`,
    request,
  );

  return mapApiTaskToTask(data);
}

export async function updateTask(id: string, request: ApiUpdateTaskRequest) {
  const { data } = await http.put<ApiTask>(`/tasks/${id}`, request);

  return mapApiTaskToTask(data);
}

export async function updateTaskStatus(
  id: string,
  request: ApiUpdateTaskStatusRequest,
) {
  const { data } = await http.patch<ApiTask>(`/tasks/${id}/status`, request);

  return mapApiTaskToTask(data);
}

export async function deleteTask(id: string) {
  await http.delete(`/tasks/${id}`);
}
