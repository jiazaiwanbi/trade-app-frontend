export interface User {
  id: number;
  email: string;
  nickname: string;
  bio: string;
  created_at: string;
  updated_at: string;
}

export interface AuthData {
  access_token: string;
  user: User;
}

export interface AuthEnvelope {
  code: string;
  message: string;
  data: AuthData;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  nickname: string;
}
