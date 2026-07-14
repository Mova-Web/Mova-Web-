import axiosClient from './axiosClient';

export const getAllUsers = (params) => axiosClient.get('/users', { params });
export const getUser = (id) => axiosClient.get(`/users/${id}`);
export const toggleUserActive = (id) => axiosClient.patch(`/users/${id}/toggle-active`);
export const updateProfile = (payload) => axiosClient.put('/users/profile', payload);
export const changePassword = (payload) => axiosClient.put('/users/change-password', payload);
