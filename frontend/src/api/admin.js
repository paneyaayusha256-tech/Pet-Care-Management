import { apiRequest } from './client.js';

export function getAllUsers() {
  return apiRequest('/admin/users', { method: 'GET' });
}

export function updateAdminUser(id, userData) {
  return apiRequest(`/admin/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(userData),
  });
}

export function deleteAdminUser(id) {
  return apiRequest(`/admin/users/${id}`, {
    method: 'DELETE',
  });
}
