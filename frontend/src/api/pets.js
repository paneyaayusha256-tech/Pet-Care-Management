import { apiRequest } from './client.js';

export function getPets() {
  return apiRequest('/pets', { method: 'GET' });
}

export function getPetById(id) {
  return apiRequest(`/pets/${id}`, { method: 'GET' });
}

export function createPet(petData) {
  const body = petData instanceof FormData ? petData : JSON.stringify(petData);
  return apiRequest('/pets', {
    method: 'POST',
    body,
  });
}

export function updatePet(id, petData) {
  const body = petData instanceof FormData ? petData : JSON.stringify(petData);
  return apiRequest(`/pets/${id}`, {
    method: 'PUT',
    body,
  });
}

export function deletePet(id) {
  return apiRequest(`/pets/${id}`, {
    method: 'DELETE',
  });
}
