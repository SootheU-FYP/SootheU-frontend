export const reportsApi = {
  getRevenueData: (period) => 
    axiosInstance.get(`api/therapist/reports/?group_by=${period}`),
};