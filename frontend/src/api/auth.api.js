import axiosClient from './axiosClient';

export const registerCustomer = (payload) => axiosClient.post('/auth/register', payload);
export const loginCustomer = (payload) => axiosClient.post('/auth/login', payload);
export const loginAdmin = (payload) => axiosClient.post('/auth/admin/login', payload);
export const refreshSession = () => axiosClient.post('/auth/refresh');
export const logoutSession = () => axiosClient.post('/auth/logout');
export const getMe = () => axiosClient.get('/auth/me');
