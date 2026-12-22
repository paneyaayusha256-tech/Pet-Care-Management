import { apiRequest } from './client.js';

export function getCareGuides() {
  return apiRequest('/care-guides', { method: 'GET' });
}

export function createCareGuide(guideData) {
  const body =
    guideData instanceof FormData ? guideData : JSON.stringify(guideData);
  return apiRequest('/care-guides', {
    method: 'POST',
    body,
  });
}

export function updateCareGuide(id, guideData) {
  const body =
    guideData instanceof FormData ? guideData : JSON.stringify(guideData);
  return apiRequest(`/care-guides/${id}`, {
    method: 'PUT',
    body,
  });
}

export function deleteCareGuide(id) {
  return apiRequest(`/care-guides/${id}`, {
    method: 'DELETE',
  });
}
