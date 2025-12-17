import axios from 'axios';

// Al poner solo "/api", el navegador usará automáticamente la IP desde la que cargó la página.
// Esto hace que funcione en tu casa, con datos móviles o en cualquier red.
const API_URL = "https://backend-licor-production.up.railway.app/api";
const api = axios.create({ baseURL: API_URL });

export const adminServices = {
  login: (correo, contrasena) => 
    api.get(`/Usuario/login?correo=${encodeURIComponent(correo)}&contrasena=${encodeURIComponent(contrasena)}`),
  
  getProducts: () => api.get('/Producto/mostrar'),
  
  saveProduct: (formData) => api.post('/Producto/guardar-con-imagen', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  
  updateProduct: (id, formData) => api.put(`/Producto/actualizar-con-imagen/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),

  updateUser: (id, userData) => api.put(`/Usuario/actualizar/${id}`, userData),

  deleteProduct: (id) => api.delete(`/Producto/eliminar/${id}`),

  getUsers: () => api.get('/Usuario/mostrar'),
  
  deleteUser: (id) => api.delete(`/Usuario/eliminar/${id}`),

  getSales: () => api.get('/Ticket/mostrar')
};