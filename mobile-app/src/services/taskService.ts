import { Task } from '@/models/Task';
import { mockApi } from '@/services/mockApi';

export const taskService = {
  getTasks: () => mockApi.getTasks(),
  getTaskById: (id: string) => mockApi.getTaskById(id),
  createTask: (payload: Pick<Task, 'title' | 'description' | 'status' | 'category'>) =>
    mockApi.createTask(payload),
  updateTask: (id: string, payload: Partial<Omit<Task, 'id' | 'createdAt'>>) =>
    mockApi.updateTask(id, payload),
  deleteTask: (id: string) => mockApi.deleteTask(id)
};
