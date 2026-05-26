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

/* ---------- Appointment Time Schedule Functions ---------- */
export const getAvailableSlotsByTherapist = async (therapistId) => {
  const response = await API.get(`/slots/available/therapist/${therapistId}/`);
  return response.data;
};

export const getAvailableSlotsByAppointment = async (appointmentId) => {
  const response = await API.get(`/slots/available/appointment/${appointmentId}/`);
  return response.data;
};
