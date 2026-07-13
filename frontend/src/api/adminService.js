import axiosInstance from './axiosInstance';

const USE_MOCK = false;
const delay = (ms = 400) => new Promise((res) => setTimeout(res, ms));

export async function getAdminOrders() {
  if (USE_MOCK) {
    await delay();
    return [];
  }
  const response = await axiosInstance.get('/admin/orders');
  return response.data;
}
