import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const stoneAPI = {
  // Get all stones from 601stones.json
  getAllStones: () => api.get('/stones'),

  // Get all goodstone entries
  getGoodstones: () => api.get('/goodstone'),

  // Get single stone by ID
  getStoneById: (id) => api.get(`/stones/${id}`),

  // Search stones by name (english_name or thai_name)
  searchStones: (query) => api.get('/search', { params: { name: query } }),

  // Get API health status
  getHealth: () => api.get('/health'),
};

export default api;
