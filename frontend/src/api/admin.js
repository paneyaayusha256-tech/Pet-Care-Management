import { apiRequest } from './client.js';

export function getAllUsers() {
  return apiRequest('/admin/users', { method: 'GET' });
}
