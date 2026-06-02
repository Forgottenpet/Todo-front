import { http } from '@/services/api';
import { mapApiTaskListToTaskList, mapApiTaskToTask } from '@/services/mappers';
import type { ApiSearchRequest, ApiSearchResponse } from '@/types';

export async function searchTodos(request: ApiSearchRequest) {
  const { data } = await http.post<ApiSearchResponse>('/search', request);

  return {
    lists: data.lists.map((list) => mapApiTaskListToTaskList(list)),
    tasks: data.tasks.map(mapApiTaskToTask),
  };
}
