import axiosClient from './axiosClient';

export const getDashboardStats = () => axiosClient.get('/dashboard/stats');
export const getSalesTrend = (days) => axiosClient.get('/dashboard/sales-trend', { params: { days } });
