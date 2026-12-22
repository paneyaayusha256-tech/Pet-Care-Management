import { apiRequest } from './client.js';

export function getMedicalRecords() {
  return apiRequest('/medical-records', { method: 'GET' });
}

export function createMedicalRecord(recordData) {
  const body =
    recordData instanceof FormData ? recordData : JSON.stringify(recordData);
  return apiRequest('/medical-records', {
    method: 'POST',
    body,
  });
}

export function updateMedicalRecord(id, recordData) {
  const body =
    recordData instanceof FormData ? recordData : JSON.stringify(recordData);
  return apiRequest(`/medical-records/${id}`, {
    method: 'PUT',
    body,
  });
}

export function deleteMedicalRecord(id) {
  return apiRequest(`/medical-records/${id}`, {
    method: 'DELETE',
  });
}
