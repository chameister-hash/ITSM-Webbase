import axios from 'axios';
import { useAuthStore } from '../stores/authStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  register: (data: any) => api.post('/auth/register', data),
};

export const changesAPI = {
  getAll: (params?: any) => api.get('/changes', { params }),
  getOne: (id: string) => api.get(`/changes/${id}`),
  search: (query: string) => api.get('/changes/search', { params: { q: query } }),
  getChangeOfTheDay: () => api.get('/changes/change-of-the-day'),
  getLinkedIncidents: (id: string) => api.get(`/changes/${id}/incidents`),
  create: (data: any) => api.post('/changes', data),
  update: (id: string, data: any) => api.put(`/changes/${id}`, data),
  delete: (id: string) => api.delete(`/changes/${id}`),
};

export const kpisAPI = {
  getCurrent: () => api.get('/kpis/current'),
  getByPeriod: (period: string, filters?: any) =>
    api.get('/kpis/period', { params: { period, ...filters } }),
  getBreakdown: (dimension: string) =>
    api.get('/kpis/breakdown', { params: { dimension } }),
};

export const freezeAPI = {
  getAll: () => api.get('/freeze'),
  getActive: () => api.get('/freeze/active'),
  create: (data: any) => api.post('/freeze', data),
  update: (id: string, data: any) => api.put(`/freeze/${id}`, data),
  delete: (id: string) => api.delete(`/freeze/${id}`),
};

export const costAPI = {
  getAll: () => api.get('/cost'),
  getBySite: (site: string) => api.get(`/cost/site/${site}`),
  getSummary: (site: string) => api.get(`/cost/summary/${site}`),
  create: (data: any) => api.post('/cost', data),
  update: (id: string, data: any) => api.put(`/cost/${id}`, data),
};

export const exportAPI = {
  exportChanges: (filters?: any) =>
    api.get('/export/changes/excel', { params: filters, responseType: 'blob' }),
  exportKpis: () => api.get('/export/kpis/excel', { responseType: 'blob' }),
};

export default api;
