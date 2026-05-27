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

/* ---------- Create Payment Intent ---------- */
export const createPaymentIntent = async (appointmentId, paymentMethodId) => {
  const response = await API.post(`/payments/create-payment-intent/${appointmentId}/`, {
    payment_method_id: paymentMethodId,
  });

  return response.data;
};

export const createSetupIntent = async () => {
  const response = await API.post('/payment-methods/setup-intent/');
  return response.data;
};
