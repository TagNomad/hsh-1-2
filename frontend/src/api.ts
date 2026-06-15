import type { ApiResponse, LoginForm, LoginResult, RegisterForm, User, UserForm } from './types';

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {})
    },
    ...options
  });
  const result = (await response.json()) as ApiResponse<T>;
  if (!response.ok || result.code !== 200) {
    throw new Error(result.message || '请求失败');
  }
  return result.data;
}

export function login(data: LoginForm) {
  return request<LoginResult>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(data)
  });
}

export function register(data: RegisterForm) {
  return request<User>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(data)
  });
}

export function fetchUsers(keyword: string) {
  const query = keyword.trim() ? `?keyword=${encodeURIComponent(keyword.trim())}` : '';
  return request<User[]>(`/api/users${query}`);
}

export function createUser(data: UserForm) {
  return request<User>('/api/users', {
    method: 'POST',
    body: JSON.stringify(data)
  });
}

export function updateUser(id: number, data: UserForm) {
  const payload = {
    password: data.password || undefined,
    nickname: data.nickname,
    email: data.email,
    phone: data.phone,
    role: data.role,
    status: data.status
  };
  return request<User>(`/api/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
}

export function deleteUser(id: number) {
  return request<void>(`/api/users/${id}`, {
    method: 'DELETE'
  });
}
