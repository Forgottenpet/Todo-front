import { listAccentColors, listIconOptions } from '@/constants/list-options';
import type {
  ApiPriority,
  ApiTask,
  ApiTaskList,
  ApiTaskListDetail,
  Task,
  TaskList,
  TaskPriority,
  TaskStatus,
} from '@/types';

function getVisualIndex(id: number) {
  return Math.abs(id) % listAccentColors.length;
}

function getListAccentColor(id: number) {
  return listAccentColors[getVisualIndex(id)];
}

function getListIcon(id: number) {
  return listIconOptions[Math.abs(id) % listIconOptions.length].value;
}

export function mapApiPriorityToTaskPriority(priority: ApiPriority): TaskPriority {
  return priority.toLowerCase() as TaskPriority;
}

export function mapTaskPriorityToApiPriority(priority: TaskPriority): ApiPriority {
  return priority.toUpperCase() as ApiPriority;
}

export function normalizeDueDateForApi(value: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  return new Date().toISOString().slice(0, 10);
}

function getTaskStatus(completed: boolean): TaskStatus {
  return completed ? 'completed' : 'todo';
}

export function mapApiTaskToTask(task: ApiTask): Task {
  return {
    id: String(task.id),
    listId: String(task.taskListId),
    listTitle: task.taskListTitle,
    title: task.title,
    description: task.description,
    dueDate: task.dueDate,
    priority: mapApiPriorityToTaskPriority(task.priority),
    status: getTaskStatus(task.completed),
    completed: task.completed,
  };
}

export function mapApiTaskListToTaskList(
  list: ApiTaskList,
  tasks: ApiTask[] = [],
): TaskList {
  const completedTasks = tasks.filter((task) => task.completed).length;

  return {
    id: String(list.id),
    title: list.title,
    description: list.description ?? undefined,
    accentColor: getListAccentColor(list.id),
    icon: getListIcon(list.id),
    totalTasks: tasks.length,
    completedTasks,
  };
}

export function mapApiTaskListDetailToTaskList(detail: ApiTaskListDetail) {
  return mapApiTaskListToTaskList(detail, detail.tasks);
}

export function mapApiTaskListDetailToTasks(detail: ApiTaskListDetail) {
  return detail.tasks.map(mapApiTaskToTask);
}
