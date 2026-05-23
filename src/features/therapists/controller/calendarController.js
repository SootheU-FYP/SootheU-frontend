import { dashboardApi } from '../api/dashboardApi';
import { CalendarModel, CalendarDayModel } from '../model/calendarModel';

export class CalendarController {
  static async getMonthlyAggregation(year, month) {
    try {
      const response = await dashboardApi.getCalendarMonthlyAggregation(year, month);
      return new CalendarModel(response);
    } catch (error) {
      console.error('Failed to fetch calendar aggregation:', error);
      throw error;
    }
  }

  static async getAppointmentsForDate(date) {
    try {
      const response = await dashboardApi.getCalendarAppointmentsForDate(date);
      const appointments = response.data || [];
      return appointments.map(apt => new CalendarDayModel(apt));
    } catch (error) {
      console.error('Failed to fetch appointments for date:', error);
      throw error;
    }
  }
}