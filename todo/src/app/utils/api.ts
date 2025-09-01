import { Task, Summary } from '../types/task';

const base = process.env.NEXT_PUBLIC_API_BASE_URL;
if (!base) {
  console.warn('NEXT_PUBLIC_API_BASE_URL is not set');
}

async function http<T>(
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
  path: string,
  body?: any
): Promise<T> {
  const res = await fetch(`${base}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => res.statusText);
    throw new Error(msg || `HTTP ${res.status}`);
  }

  if (res.status === 204) return undefined as T;

  // handle empty or non-JSON bodies
  const ct = res.headers.get('content-type') || '';
  if (!ct.includes('application/json')) return undefined as T;

  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export const api = {
  listTodos: (params?: { completed?: boolean; color?: string | null }) => {
    const qs = new URLSearchParams();
    if (params?.completed !== undefined) qs.set('completed', String(params.completed));
    if (params?.color) qs.set('color', params.color);
    const q = qs.toString();
    return http<Task[]>('GET', `/tasks${q ? `?${q}` : ''}`);
  },
  getTodo: (id: number) => http<Task>('GET', `/tasks/${id}`),
  createTodo: (data: Partial<Task> & { title: string }) =>
    http<Task>('POST', '/tasks', data),
  updateTodo: (id: number, data: Partial<Task>) =>
    http<Task>('PATCH', `/tasks/${id}`, data),
  deleteTodo: (id: number) => http<void>('DELETE', `/tasks/${id}`),
  getSummary: () => http<Summary>('GET', '/tasks/summary'),
};
