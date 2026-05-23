import { dashboardApi } from '../api/dashboardApi';
import { DashboardOverview } from '../model/dashboardModel';

export class DashboardController {
  static async getDashboardOverview() {
    try {
      const data = await dashboardApi.getDashboardOverview();
      return new DashboardOverview(data);
    } catch (error) {
      console.error('Failed to fetch dashboard overview:', error);
      throw error;
    }
  }

  static async getRevenueData(period = 'weekly') {
    try {
      const response = await dashboardApi.getRevenueData(period);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch revenue data:', error);
      throw error;
    }
  }

  static async getVisitsToday() {
    try {
      const response = await dashboardApi.getVisitsToday();
      return response.visits_today;
    } catch (error) {
      console.error('Failed to fetch visits today:', error);
      throw error;
    }
  }

  static async getPatientStats() {
    try {
      const response = await dashboardApi.getPatientStats();
      return response;
    } catch (error) {
      console.error('Failed to fetch patient stats:', error);
      throw error;
    }
  }

  static async getAppointmentsSummary() {
    try {
      const response = await dashboardApi.getAppointmentsSummary();
      return response;
    } catch (error) {
      console.error('Failed to fetch appointments summary:', error);
      throw error;
    }
  }
  // Add this method for calendar appointments
    static async getAppointmentsByMonth(yearMonth) {
    try {
        const response = await dashboardApi.getAppointmentsByMonth(yearMonth);
        return response.data;
    } catch (error) {
        console.error('Failed to fetch appointments:', error);
        throw error;
    }
    }
}