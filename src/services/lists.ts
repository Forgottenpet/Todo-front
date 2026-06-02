import { http } from '@/services/api';
import {
  mapApiTaskListDetailToTaskList,
  mapApiTaskListDetailToTasks,
  mapApiTaskListToTaskList,
} from '@/services/mappers';
import type {
  ApiCreateTaskListRequest,
  ApiTaskList,
  ApiTaskListDetail,
  ApiUpdateTaskListRequest,
} from '@/types';

export async function getTaskLists() {
  const { data } = await http.get<ApiTaskList[]>('/task-lists');

  return Promise.all(
    data.map(async (list) => {
      try {
        const { data: detail } = await http.get<ApiTaskListDetail>(
          `/task-lists/${list.id}`,
        );

        return mapApiTaskListDetailToTaskList(detail);
      } catch {
        return mapApiTaskListToTaskList(list);
      }
    }),
  );
}

export async function getTaskListDetail(id: string) {
  const { data } = await http.get<ApiTaskListDetail>(`/task-lists/${id}`);

  return {
    list: mapApiTaskListDetailToTaskList(data),
    tasks: mapApiTaskListDetailToTasks(data),
  };
}

export async function createTaskList(request: ApiCreateTaskListRequest) {
  const { data } = await http.post<ApiTaskList>('/task-lists', request);

  return mapApiTaskListToTaskList(data);
}

export async function updateTaskList(
  id: string,
  request: ApiUpdateTaskListRequest,
) {
  const { data } = await http.put<ApiTaskList>(`/task-lists/${id}`, request);

  return mapApiTaskListToTaskList(data);
}

export async function deleteTaskList(id: string) {
  await http.delete(`/task-lists/${id}`);
}
