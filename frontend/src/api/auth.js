import { apiRequest } from './client.js';

export function registerUser(userData) {
  const body = userData instanceof FormData ? userData : JSON.stringify(userData);
  return apiRequest('/auth/register', {
    method: 'POST',
    body,
  });
}

export function loginUser(credentials) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

export function logoutUser() {
  return apiRequest('/auth/logout', {
    method: 'POST',
  });
}

export function getCurrentUser() {
  return apiRequest('/auth/me', {
    method: 'GET',
  });
}

export function updateProfileApi(profileData) {
  const body =
    profileData instanceof FormData ? profileData : JSON.stringify(profileData);
  return apiRequest('/auth/profile', {
    method: 'PUT',
    body,
  });
}
