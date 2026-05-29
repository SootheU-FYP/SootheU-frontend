import API from '../../../utils/API';

export const therapistsApi = {
  getPendingTherapists: async () => {
    const response = await API.get('/api/admin/therapists/');
    return response.data;
  },

  approveTherapist: async (therapistId) => {
    const response = await API.post(`/api/admin/therapists/${therapistId}/decision/`, {
      action: 'approve',
    });
    return response.data;
  },

  rejectTherapist: async (therapistId) => {
    const response = await API.post(`/api/admin/therapists/${therapistId}/decision/`, {
      action: 'reject',
    });
    return response.data;
  },
};
