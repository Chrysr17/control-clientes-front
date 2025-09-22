import api from '../api/axiosConfig';


export const listarClientes = () => api.get('/clientes');

export const buscarPorId = (id) => api.get(`/clientes/${id}`);

export const crearCliente = (cliente) => api.post('/clientes', cliente);

export const actualizarCliente = (id, cliente) => api.put(`/clientes/${id}`, cliente);

export const eliminarCliente = (id) => api.delete(`/clientes/${id}`);
