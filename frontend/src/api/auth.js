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

export function forgotPasswordApi(email) {
  return apiRequest('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export function resetPasswordApi({ token, password }) {
  return apiRequest('/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify({ token, password }),
  });
}
