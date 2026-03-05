import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const studentAPI = {
  register: (data) => api.post('/students/register', data),
  getAll: () => api.get('/students'),
  getById: (id) => api.get(`/students/${id}`),
  payRegistration: (id) => api.post(`/students/${id}/pay-registration`),
  selectModule: (id, moduleId) => api.post(`/students/${id}/select-module`, { moduleId }),
  paySchoolFees: (id) => api.post(`/students/${id}/pay-school-fees`),
};

export const moduleAPI = {
  getAll: () => api.get('/modules'),
  create: (data) => api.post('/modules', data),
};

export default api;