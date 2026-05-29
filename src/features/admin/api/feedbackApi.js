import API from '../../../utils/API';

export const feedbackApi = {
  getAllFeedback: async () => {
    const response = await API.get('/api/admin/feedback/');
    return response.data;
  },

  updateFeedbackStatus: async (feedbackId, status) => {
    const response = await API.post(`/api/admin/feedback/${feedbackId}/update_status/`, {
      status,
    });
    return response.data;
  },
};
