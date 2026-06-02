export type ApiPriority = 'HIGH' | 'MEDIUM' | 'LOW';

export type ApiUser = {
  id: number;
  name: string;
  firebaseUid: string;
  email: string;
};

export type ApiAuthResponse = {
  user: ApiUser;
};

export type ApiTaskList = {
  id: number;
  title: string;
  description?: string | null;
};

export type ApiTask = {
  id: number;
  taskListId: number;
  taskListTitle: string;
  title: string;
  description: string;
  completed: boolean;
  priority: ApiPriority;
  dueDate: string;
};

export type ApiTaskListDetail = ApiTaskList & {
  tasks: ApiTask[];
};

export type ApiErrorResponse = {
  message: string;
  details: unknown;
  status: number;
  timestamp: string;
};

export type ApiCreateTaskListRequest = {
  title: string;
  description?: string;
};

export type ApiUpdateTaskListRequest = ApiCreateTaskListRequest;

export type ApiCreateTaskRequest = {
  title: string;
  description: string;
  priority: ApiPriority;
  dueDate: string;
};

export type ApiUpdateTaskRequest = ApiCreateTaskRequest & {
  completed: boolean;
};

export type ApiUpdateTaskStatusRequest = {
  completed: boolean;
};

export type ApiSearchRequest = {
  query?: string;
  priority?: ApiPriority;
  completed?: boolean;
  dueDate?: string;
};

export type ApiSearchResponse = {
  lists: ApiTaskList[];
  tasks: ApiTask[];
};
