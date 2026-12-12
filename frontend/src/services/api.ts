const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1';

export function setApiToken(token: string | null) {
  if (token) localStorage.setItem('sectorlink_token', token);
  else localStorage.removeItem('sectorlink_token');
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('sectorlink_token');
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.message || `Error HTTP ${response.status}`);
  return payload as T;
}
