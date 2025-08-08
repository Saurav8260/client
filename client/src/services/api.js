import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000', // Backend server URL
  withCredentials: true,
});

API.interceptors.request.use((req) => {
  const token = JSON.parse(localStorage.getItem('user'))?.token;
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
