import type { TaskList } from '@/types';

export const taskListsMock: TaskList[] = [
  {
    id: 'computer-science',
    title: 'Computer Science',
    description: 'Data structures, algorithms, and React Native practice.',
    accentColor: '#93C5FD',
    icon: 'Core Science',
    totalTasks: 8,
    completedTasks: 6,
    updatedAt: 'Last session 2h ago',
  },
  {
    id: 'history-project',
    title: 'History Project',
    description: 'Research notes and timeline for humanities class.',
    accentColor: '#86EFAC',
    icon: 'Humanities',
    totalTasks: 11,
    completedTasks: 5,
    updatedAt: 'Updated yesterday',
  },
  {
    id: 'mobile-design',
    title: 'Mobile Design',
    description: 'Screens, interactions, and UI polish for the final app.',
    accentColor: '#C4B5FD',
    icon: 'Studio',
    totalTasks: 7,
    completedTasks: 2,
    updatedAt: 'Updated today',
  },
];
