import axiosInstance from '../../../api/axios';

export const patientsApi = {
  // Get list of patients for the therapist
  getPatientsList: async (limit = 10, offset = 0) => {
    const response = await axiosInstance.get(`api/therapist/patients/?limit=${limit}&offset=${offset}`);
    return response.data;
  },

  // Get patient details by ID
  getPatientDetail: async (patientId) => {
    const response = await axiosInstance.get(`api/therapist/patients/${patientId}/`);
    return response.data;
  },
 
  getPatientsList: (limit, offset) => 
    axiosInstance.get(`api/therapist/patients/?limit=${limit}&offset=${offset}`),
};