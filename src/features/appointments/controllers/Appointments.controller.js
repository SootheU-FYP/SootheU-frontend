import API from '../../../utils/API';

export const getAppointmentsByStatus = async (status) => {
  const response = await API.get('/appointments/', {
    params: { status },
  });

  return response.data;
};

export const getAppointmentDetail = async (appointmentId) => {
  const response = await API.get(`/appointments/${appointmentId}/`);

  return response.data;
};
