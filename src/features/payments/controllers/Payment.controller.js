import API from '../../../utils/API';

export const getPaymentMethods = async () => {
  const response = await API.get('/payment-methods/');
  return response.data;
};

export const addPaymentMethod = async (payload) => {
  const response = await API.post('/payment-methods/add/', payload);
  return response.data;
};

export const removePaymentMethod = async (methodId) => {
  const response = await API.delete(`/payment-methods/${methodId}/`);
  return response.data;
};
