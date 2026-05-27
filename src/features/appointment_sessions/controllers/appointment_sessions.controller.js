import API from '../../../utils/API';

export const joinSession = async (sessionId) => {
  const response = await API.post(`/appointment-sessions/${sessionId}/join/`);
  return response.data;
};

export const endSession = async (sessionId) => {
  const response = await API.post(`/appointment-sessions/${sessionId}/end/`);
  return response.data;
};
