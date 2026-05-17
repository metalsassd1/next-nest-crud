import { Task, TaskFilters } from '@/types/task';

const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message ?? 'เกิดข้อผิดพลาด');
  return data as T;
}

export const api = {
  getTasks(filters: TaskFilters = {}): Promise<Task[]> {
    const qs = new URLSearchParams();
    if (filters.search)   qs.set('search',   filters.search);
    if (filters.status)   qs.set('status',   filters.status);
    if (filters.priority) qs.set('priority', filters.priority);
    const q = qs.toString();
    return request<Task[]>(`/tasks${q ? '?' + q : ''}`);
  },

  getTask(id: number): Promise<Task> {
    return request<Task>(`/tasks/${id}`);
  },

  createTask(body: Omit<Task, 'id' | 'createdAt'>): Promise<Task> {
    return request<Task>('/tasks', { method: 'POST', body: JSON.stringify(body) });
  },

  updateTask(id: number, body: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<Task> {
    return request<Task>(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(body) });
  },

  deleteTask(id: number): Promise<{ message: string }> {
    return request(`/tasks/${id}`, { method: 'DELETE' });
  },
};
