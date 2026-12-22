const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
export const SERVER_URL = API_URL.replace(/\/api\/?$/, '');

/**
 * Resolves a stored upload path (/uploads/...) or external URL.
 */
export function resolveAssetUrl(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${SERVER_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

/**
 * Shared fetch wrapper supporting JSON and FormData with HTTP-only cookie credentials.
 */
export async function apiRequest(endpoint, options = {}) {
  const isFormData = options.body instanceof FormData;

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: 'include',
    headers: isFormData
      ? { ...options.headers }
      : {
          'Content-Type': 'application/json',
          ...options.headers,
        },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }

  return data;
}
