import { apiRequest } from './client.js';

export function getSchedules() {
  return apiRequest('/schedules', { method: 'GET' });
}

export function createSchedule(scheduleData) {
  return apiRequest('/schedules', {
    method: 'POST',
    body: JSON.stringify(scheduleData),
  });
}

export function updateSchedule(id, scheduleData) {
  return apiRequest(`/schedules/${id}`, {
    method: 'PUT',
    body: JSON.stringify(scheduleData),
  });
}

export function deleteSchedule(id) {
  return apiRequest(`/schedules/${id}`, {
    method: 'DELETE',
  });
}
