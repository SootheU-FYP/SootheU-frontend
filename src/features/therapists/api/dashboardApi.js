import axiosInstance from '../../../api/axios';

export const dashboardApi = {
  // Get dashboard overview data
  getDashboardOverview: async () => {
    const response = await axiosInstance.get('api/therapist/dashboard/overview/');
    return response.data;
  },

//   // Get revenue data (if you need separate endpoint)
//   getRevenueData: async (period = 'weekly') => {
//     const response = await axiosInstance.get(`/therapist-dashboard/revenue/?period=${period}`);
//     return response.data;
//   },

//   // Get visits today (if you need separate endpoint)
//   getVisitsToday: async () => {
//     const response = await axiosInstance.get('/therapist-dashboard/visits-today/');
//     return response.data;
//   },

//   // Get patient stats (if you need separate endpoint)
//   getPatientStats: async () => {
//     const response = await axiosInstance.get('/therapist-dashboard/patient-stats/');
//     return response.data;
//   },

//   // Get appointments summary (if you need separate endpoint)
//   getAppointmentsSummary: async () => {
//     const response = await axiosInstance.get('/therapist-dashboard/appointments-summary/');
//     return response.data;
//   },
//   // Add to dashboardApi object
// getAppointmentsByMonth: async (yearMonth) => {
//   const response = await axiosInstance.get(`/therapist-dashboard/appointments/?month=${yearMonth}`);
//   return response;
// },
// ============  Calendar Methods ============
  
  getCalendarMonthlyAggregation: async (year, month) => {
    const response = await axiosInstance.get(`api/therapist/calendar/month?year=${year}&month=${month}`);
    return response.data;
  },

  getCalendarAppointmentsForDate: async (date) => {
    const response = await axiosInstance.get(`api/therapist/calendar/date/${date}/`);
    return response.data;
  },
};