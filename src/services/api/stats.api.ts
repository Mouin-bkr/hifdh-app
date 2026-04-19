import { api } from './client';

export const StatsApi = {
  overview: () => api.get('/api/stats/overview').then((r) => r.data),

  history: (days: number) =>
    api.get('/api/stats/history', { params: { days } }).then((r) => r.data),
};
