import axiosClient from './axiosClient';

export const createPaymentIntent = (orderId) => axiosClient.post(`/payments/${orderId}/intent`);
export const verifyPayment = (orderId) => axiosClient.get(`/payments/${orderId}/verify`);
