export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export interface User {
  id: number;
  username: string;
  nickname: string;
  email?: string | null;
  phone?: string | null;
  role: string;
  status: number;
  createTime: string;
  updateTime: string;
}

export interface LoginResult {
  token: string;
  user: User;
}

export interface LoginForm {
  username: string;
  password: string;
}

export interface RegisterForm extends LoginForm {
  nickname: string;
  email: string;
  phone: string;
}

export interface UserForm {
  id?: number;
  username: string;
  password: string;
  nickname: string;
  email: string;
  phone: string;
  role: string;
  status: number;
}
