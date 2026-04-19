import { api } from './client';

export interface AuthResponse {
  token: string;
  user: { id: string; email: string };
}

export const AuthApi = {
  register: (email: string, password: string) =>
    api.post<AuthResponse>('/api/auth/register', { email, password }).then((r) => r.data),

  login: (email: string, password: string) =>
    api.post<AuthResponse>('/api/auth/login', { email, password }).then((r) => r.data),
};
