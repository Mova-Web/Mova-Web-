import axiosClient from './axiosClient';

export const createOrder = (payload) => axiosClient.post('/orders', payload);
export const getMyOrders = (params) => axiosClient.get('/orders/my', { params });
export const getMyOrder = (id) => axiosClient.get(`/orders/my/${id}`);
export const getAllOrders = (params) => axiosClient.get('/orders', { params });
export const getOrder = (id) => axiosClient.get(`/orders/${id}`);
export const updateOrderStatus = (id, status) => axiosClient.patch(`/orders/${id}/status`, { status });
