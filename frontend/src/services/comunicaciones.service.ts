import { apiRequest } from './api';
export const listarComunicaciones = () => apiRequest<any>('/communications');
export const crearComunicacion = (data: unknown) => apiRequest<any>('/communications', { method: 'POST', body: JSON.stringify(data) });
export const confirmarComunicacion = (id: number) => apiRequest<any>(`/communications/${id}/confirm`, { method: 'PATCH' });
