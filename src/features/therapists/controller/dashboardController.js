import { dashboardApi } from '../api/dashboardApi';
import { reportsApi } from '../api/reportApi';
import { DashboardOverview } from '../model/dashboardModel';

const PERIOD_TO_GROUP_BY = { weekly: 'week', monthly: 'month', yearly: 'year' };

export class DashboardController {
  static async getDashboardOverview() {
    const data = await dashboardApi.getDashboardOverview();
    return new DashboardOverview(data);
  }

  static async getRevenueData(period = 'weekly') {
    const groupBy = PERIOD_TO_GROUP_BY[period] || 'week';
    const report = await reportsApi.getReports({ groupBy });
    const revenueSeries = report.graphs?.revenue_over_time || [];

    return {
      data: revenueSeries.map((item) => ({
        period: item.period,
        total_revenue: item.value,
        appointments: 0,
      })),
    };
  }
}
