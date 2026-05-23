export const calendarApi = {
  getCalendarData: (year, month) => 
    axiosInstance.get(`api/therapist/calendar/month?year=${year}&month=${month}`),
};