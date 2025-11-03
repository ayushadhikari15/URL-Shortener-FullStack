import axios from 'axios';

// Ek naya 'instance' banayein
const api = axios.create({
  baseURL: 'http://localhost:8080', // Aapka Spring Boot backend yahan chal raha hai
});

// Request Interceptor: Har request ke saath token bhejna
// Yeh 'api' instance se bheji gayi har request se pehle chalega
api.interceptors.request.use(
  (config) => {
    // localStorage se token nikaalo
    const token = localStorage.getItem('token');
    
    // Agar token hai, toh usse request ke Authorization header mein daal do
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    // Request error hone par
    return Promise.reject(error);
  }
);

export default api;