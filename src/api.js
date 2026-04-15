import axios from 'axios';

// Use environment variable if available, otherwise default to localhost
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000';

console.log('Backend API URL:', API_BASE_URL);

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getStoredToken = () => localStorage.getItem('token');

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('token', token);
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    localStorage.removeItem('token');
    delete api.defaults.headers.common.Authorization;
  }
};

// Initialize authorization header on first load
const existingToken = getStoredToken();
if (existingToken) {
  setAuthToken(existingToken);
}

// Auth
export const registerUser = (payload) => api.post('/register', payload);
export const loginUser = (payload) => api.post('/login', payload);
export const getCurrentUser = () => api.get('/me');

// Articles
export const createArticle = (article) => api.post('/articles', article);
export const getArticles = (category) => {
  if (category && category !== 'All') {
    return api.get('/articles', { params: { category } });
  }
  return api.get('/articles');
};
export const getArticle = (id) => api.get(`/articles/${id}`);

// Summaries
export const getSummaries = () => api.get('/summaries');
export const summarizeText = (payload) => api.post('/summarize', payload);

export default api;
