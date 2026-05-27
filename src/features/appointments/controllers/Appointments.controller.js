import API from '../../../utils/API';

/* ---------- Appointments ---------- */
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

/* ---------- Save Selected Slot ---------- */
/* Booking flow: reserve a slot for a therapist */
export const reserveAppointment = async ({ therapistId, slotId }) => {
  const response = await API.post('/appointments/reserve/', {
    therapist_id: therapistId,
    slot_id: slotId,
  });

  return response.data;
};

/* Reschedule flow: propose a new slot for an existing appointment */
export const proposeReschedule = async ({ appointmentId, newSlotId }) => {
  const response = await API.post(`/appointments/${appointmentId}/reschedule/propose/`, {
    new_slot_id: newSlotId,
  });

  return response.data;
};

/* ---------- Intake Form ---------- */
export const submitIntakeForm = async (appointmentId, payload) => {
  const response = await API.post(`/appointments/${appointmentId}/intake/`, payload);
  return response.data;
};

/* ---------- Confirm Reschedule ---------- */
export const confirmReschedule = async ({ appointmentId, reason, details }) => {
  const response = await API.post(`/appointments/${appointmentId}/reschedule/confirm/`, {
    reason,
    details,
  });

  return response.data;
};

/*----------- Cancel Appointment ---------- */

export const cancelAppointment = async ({ appointmentId, reason, details }) => {
  const response = await API.post(`/appointments/${appointmentId}/cancel/`, {
    reason,
    details,
  });

  return response.data;
};
