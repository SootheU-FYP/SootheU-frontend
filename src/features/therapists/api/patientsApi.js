import API from '../../../utils/API';

export const patientsApi = {
  getPatientsList: (limit = 10, offset = 0) =>
    API.get('/therapist/patients/', { params: { limit, offset } }).then((r) => r.data),
  getPatientDetail: (patientId) => API.get(`/therapist/patients/${patientId}/`).then((r) => r.data),
};
