import axios from 'axios';

const api = axios.create({
  baseURL: 'https://6a3192147bc5e1c61265f568.mockapi.io',
});

export default api;
