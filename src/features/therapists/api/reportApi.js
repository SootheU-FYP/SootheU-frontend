import API from '../../../utils/API';

export const reportsApi = {
  getReports: ({ groupBy = 'week', points = 12, inactivityDays = 60 } = {}) =>
    API.get('/therapist/reports/', {
      params: { group_by: groupBy, points, inactivity_days: inactivityDays },
    }).then((r) => r.data),
};
