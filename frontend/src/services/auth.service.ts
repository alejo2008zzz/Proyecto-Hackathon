import { apiRequest, setApiToken } from './api';

export type SectorLinkUser = { id: number; nombre: string; correo: string; rol: string };
type AuthResponse = { success: boolean; data: { user: SectorLinkUser; token: string } };

export async function login(correo: string, password: string) {
  const result = await apiRequest<AuthResponse>('/auth/login', {
    method: 'POST', body: JSON.stringify({ correo, password }),
  });
  setApiToken(result.data.token);
  return result.data.user;
}

export async function register(nombre: string, correo: string, password: string) {
  const result = await apiRequest<AuthResponse>('/auth/register', {
    method: 'POST', body: JSON.stringify({ nombre, correo, password }),
  });
  setApiToken(result.data.token);
  return result.data.user;
}

export async function getCurrentUser() {
  const result = await apiRequest<{ success: boolean; data: SectorLinkUser }>('/auth/me');
  return result.data;
}

export function logout() { setApiToken(null); }
