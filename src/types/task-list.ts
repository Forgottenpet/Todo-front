export type TaskList = {
  id: string;
  title: string;
  description?: string;
  accentColor: string;
  icon?: string;
  totalTasks: number;
  completedTasks: number;
  updatedAt?: string;
};
