import { Task } from '@/models/Task';
import { User } from '@/models/User';
import { mockUsers } from '@/mock/users';
import { mockTasks } from '@/mock/tasks';
import { delay } from '@/utils/delay';

let usersDb: User[] = [...mockUsers];
let tasksDb: Task[] = [...mockTasks];

export const mockApi = {
  // Auth mock: validate simple inputs then return user in memory DB.
  async login(email: string, password: string) {
    await delay(700);
    if (!password || password.length < 4) {
      throw new Error('Mật khẩu không hợp lệ');
    }

    const user = usersDb.find((item) => item.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      throw new Error('Email không tồn tại');
    }
    return user;
  },

  async register(name: string, email: string, password: string) {
    await delay(900);
    if (!name.trim()) {
      throw new Error('Tên không được để trống');
    }
    if (!email.includes('@')) {
      throw new Error('Email không hợp lệ');
    }
    if (password.length < 4) {
      throw new Error('Mật khẩu tối thiểu 4 ký tự');
    }

    const exists = usersDb.some((item) => item.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      throw new Error('Email đã tồn tại');
    }

    const newUser: User = {
      id: `u${Date.now()}`,
      name,
      email,
      role: 'user'
    };

    usersDb = [newUser, ...usersDb];
    return newUser;
  },

  // CRUD mock: in-memory data, suitable for demo before real backend.
  async getTasks() {
    await delay(600);
    return [...tasksDb].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  },

  async getTaskById(id: string) {
    await delay(400);
    const task = tasksDb.find((item) => item.id === id);
    if (!task) {
      throw new Error('Không tìm thấy task');
    }
    return task;
  },

  async createTask(payload: Pick<Task, 'title' | 'description' | 'status' | 'category'>) {
    await delay(500);
    const now = new Date().toISOString();
    const newTask: Task = {
      id: `t${Date.now()}`,
      ...payload,
      createdAt: now,
      updatedAt: now
    };
    tasksDb = [newTask, ...tasksDb];
    return newTask;
  },

  async updateTask(id: string, payload: Partial<Omit<Task, 'id' | 'createdAt'>>) {
    await delay(500);
    const taskIndex = tasksDb.findIndex((item) => item.id === id);
    if (taskIndex === -1) {
      throw new Error('Không tìm thấy task để cập nhật');
    }

    const updatedTask: Task = {
      ...tasksDb[taskIndex],
      ...payload,
      updatedAt: new Date().toISOString()
    };

    tasksDb[taskIndex] = updatedTask;
    return updatedTask;
  },

  async deleteTask(id: string) {
    await delay(500);
    const task = tasksDb.find((item) => item.id === id);
    if (!task) {
      throw new Error('Không tìm thấy task để xóa');
    }

    tasksDb = tasksDb.filter((item) => item.id !== id);
    return task.id;
  }
};
