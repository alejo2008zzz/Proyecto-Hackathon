import { apiRequest } from './api';
export const listarSeguimientos = (estado = '') => apiRequest<any>(`/followups${estado ? `?estado=${encodeURIComponent(estado)}` : ''}`);
export const crearSeguimiento = (data: unknown) => apiRequest<any>('/followups', { method: 'POST', body: JSON.stringify(data) });
export const cerrarSeguimiento = (id: number, resultado: string) => apiRequest<any>(`/followups/${id}/complete`, { method: 'PATCH', body: JSON.stringify({ resultado }) });
