import { apiRequest } from './api';
export const obtenerDashboard = () => apiRequest<any>('/dashboard');
export const obtenerResumen = () => apiRequest<any>('/reports/summary');
export const obtenerReporteOrganizaciones = (params = '') => apiRequest<any>(`/reports/organizations${params ? `?${params}` : ''}`);
