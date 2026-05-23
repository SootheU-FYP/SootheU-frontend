import API from '../../../utils/API';

export const dashboardApi = {
  getDashboardOverview: () => API.get('/therapist/dashboard/overview/').then((r) => r.data),
};
