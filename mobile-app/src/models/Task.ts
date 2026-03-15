export type TaskStatus = 'todo' | 'in_progress' | 'done';

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  category: 'work' | 'personal' | 'study';
  createdAt: string;
  updatedAt: string;
};

export type TaskFilter = 'all' | TaskStatus;
