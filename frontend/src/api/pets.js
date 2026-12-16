import { apiRequest } from './client.js';

export function getPets() {
  return apiRequest('/pets', { method: 'GET' });
}

export function getPetById(id) {
  return apiRequest(`/pets/${id}`, { method: 'GET' });
}

export function createPet(petData) {
  return apiRequest('/pets', {
    method: 'POST',
    body: JSON.stringify(petData),
  });
}

export function updatePet(id, petData) {
  return apiRequest(`/pets/${id}`, {
    method: 'PUT',
    body: JSON.stringify(petData),
  });
}

export function deletePet(id) {
  return apiRequest(`/pets/${id}`, {
    method: 'DELETE',
  });
}
