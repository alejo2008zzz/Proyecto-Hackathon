import { apiRequest } from './api';
export const listarOrganizaciones = (params = '') => apiRequest<any>(`/organizations${params ? `?${params}` : ''}`);
export const obtenerOrganizacion = (id: number) => apiRequest<any>(`/organizations/${id}`);
export const crearOrganizacion = (data: unknown) => apiRequest<any>('/organizations', { method: 'POST', body: JSON.stringify(data) });
export const actualizarOrganizacion = (id: number, data: unknown) => apiRequest<any>(`/organizations/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const actualizarEstado = (id: number, estado: string, observaciones = '') => apiRequest<any>(`/organizations/${id}/status`, { method: 'PATCH', body: JSON.stringify({ estado, observaciones }) });
export const listarContactos = (id: number) => apiRequest<any>(`/organizations/${id}/contacts`);
export const agregarContacto = (id: number, data: unknown) => apiRequest<any>(`/organizations/${id}/contacts`, { method: 'POST', body: JSON.stringify(data) });
