import axiosClient from './axiosClient';

export const submitContactMessage = (payload) => axiosClient.post('/contact', payload);
export const getMessages = (params) => axiosClient.get('/contact', { params });
export const markMessageRead = (id) => axiosClient.patch(`/contact/${id}/read`);
export const deleteMessage = (id) => axiosClient.delete(`/contact/${id}`);
