import type { Task } from '@/types';

export const tasksMock: Task[] = [
  {
    id: 'setup-navigation',
    listId: 'mobile-design',
    title: 'Setup Navigation Stack',
    description: 'Create tabs, list detail, and task detail routes.',
    dueDate: 'Tomorrow',
    priority: 'high',
    status: 'in_progress',
    completed: false,
  },
  {
    id: 'design-system-mapping',
    listId: 'mobile-design',
    title: 'Design System Mapping',
    description: 'Translate Figma colors, spacing, and reusable elements.',
    dueDate: 'Friday',
    priority: 'medium',
    status: 'todo',
    completed: false,
  },
  {
    id: 'binary-search-tree',
    listId: 'computer-science',
    title: 'Binary Search Tree Implementation',
    description: 'Complete insertion and traversal exercises.',
    dueDate: 'Today',
    priority: 'medium',
    status: 'completed',
    completed: true,
  },
  {
    id: 'renaissance-analysis',
    listId: 'history-project',
    title: 'Renaissance Analysis',
    description: 'Draft the first version of the written analysis.',
    dueDate: 'Next week',
    priority: 'low',
    status: 'todo',
    completed: false,
  },
];
