import { apiRequest } from './api';
export const listarMesas = () => apiRequest<any>('/mesas');
