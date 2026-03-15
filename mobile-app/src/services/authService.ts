import { mockApi } from '@/services/mockApi';

export const authService = {
  login: (email: string, password: string) => mockApi.login(email, password),
  register: (name: string, email: string, password: string) => mockApi.register(name, email, password)
};
