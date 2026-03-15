import { Task } from '@/models/Task';

export const mockTasks: Task[] = [
  {
    id: 't1',
    title: 'Hoàn thiện wireframe mobile',
    description: 'Cập nhật màn Home, Detail và Settings theo design mới.',
    status: 'in_progress',
    category: 'work',
    createdAt: '2026-03-10T08:30:00.000Z',
    updatedAt: '2026-03-14T10:15:00.000Z'
  },
  {
    id: 't2',
    title: 'Đặt lịch khám sức khỏe',
    description: 'Đặt lịch kiểm tra tổng quát vào tuần sau.',
    status: 'todo',
    category: 'personal',
    createdAt: '2026-03-11T09:00:00.000Z',
    updatedAt: '2026-03-11T09:00:00.000Z'
  },
  {
    id: 't3',
    title: 'Ôn TypeScript nâng cao',
    description: 'Xem lại utility types và generic patterns.',
    status: 'done',
    category: 'study',
    createdAt: '2026-03-09T19:00:00.000Z',
    updatedAt: '2026-03-12T21:00:00.000Z'
  }
];
