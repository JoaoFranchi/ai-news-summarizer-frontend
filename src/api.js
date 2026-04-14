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

// Articles
export const createArticle = (article) => api.post('/articles', article);
export const getArticles = () => api.get('/articles');
export const getArticle = (id) => api.get(`/articles/${id}`);

// Summaries
export const getSummaries = () => api.get('/summaries');
export const summarizeText = (payload) => api.post('/summarize', payload);

export default api;
