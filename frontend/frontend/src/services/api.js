import axios from 'axios'; 

const API_BASE_URL = '/api';

const api = axios.create({ 
  baseURL: API_BASE_URL, 
  headers: { 
    'Content-Type': 'application/json' 
  } 
}); 

api.interceptors.request.use( 
  config => { 
    const token = localStorage.getItem('token'); 
    if (token) { 
      config.headers['Authorization'] = `Bearer ${token}`;
    } 
    return config; 
  }, 
  error => Promise.reject(error)
); 

export const studentService = { 
  getAll: () => api.get('/students'), 
  getById: (student_id) => api.get(`/students/${student_id}`), 
  create: (data) => api.post('/students', data), 
  update: (student_id, data) => api.put(`/students/${student_id}`, data), 
  delete: (student_id) => api.delete(`/students/${student_id}`) 
}; 

export default api;