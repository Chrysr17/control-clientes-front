import api from '../api/axiosConfig';

export const listarPagosPorCliente = (clienteId) => api.get(`/pagos/cliente/${clienteId}`);