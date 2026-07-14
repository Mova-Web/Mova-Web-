import axiosClient from './axiosClient';

export const getBooks = (params) => axiosClient.get('/books', { params });
export const getBook = (idOrSlug) => axiosClient.get(`/books/${idOrSlug}`);
export const createBook = (formData) =>
  axiosClient.post('/books', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateBook = (id, formData) =>
  axiosClient.put(`/books/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteBook = (id) => axiosClient.delete(`/books/${id}`);
export const adjustStock = (id, delta) => axiosClient.patch(`/books/${id}/stock`, { delta });
