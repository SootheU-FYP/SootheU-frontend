import API from '../../../utils/API';

export const calendarApi = {
  getCalendarMonth: (year, month) =>
    API.get('/therapist/calendar/month', { params: { year, month } }).then((r) => r.data),
  getCalendarDate: (dateStr) => API.get(`/therapist/calendar/date/${dateStr}/`).then((r) => r.data),
};
