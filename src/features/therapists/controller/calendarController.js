import { calendarApi } from '../api/calendarApi';
import { CalendarModel, CalendarDayModel } from '../model/calendarModel';

export class CalendarController {
  static async getMonthlyAggregation(year, month) {
    const response = await calendarApi.getCalendarMonth(year, month);
    return new CalendarModel(response);
  }

  static async getAppointmentsForDate(date) {
    const response = await calendarApi.getCalendarDate(date);
    const appointments = response.data?.data || response.data || [];
    return appointments.map((apt) => new CalendarDayModel(apt));
  }
}
