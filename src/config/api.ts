import axios from 'axios';

// Fixed backend base URL for all frontend API calls
export const API_BASE_URL = 'https://weddingappv2-backend-production.up.railway.app';

export const api = axios.create({
  baseURL: API_BASE_URL,
});