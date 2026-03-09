import { http } from './http';
import type { AuthEnvelope, LoginRequest, RegisterRequest } from '../types/auth';

export async function login(payload: LoginRequest) {
  const response = await http.post<AuthEnvelope>('/api/v1/auth/login', payload);
  return response.data;
}

export async function register(payload: RegisterRequest) {
  const response = await http.post<AuthEnvelope>('/api/v1/auth/register', payload);
  return response.data;
}
