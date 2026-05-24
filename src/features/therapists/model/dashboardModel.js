export class DashboardStats {
  constructor(data = {}) {
    this.todayTotal = data.today_total || 0;
    this.scheduled = data.scheduled || 0;
    this.completed = data.completed || 0;
    this.cancelled = data.cancelled || 0;
    this.expired = data.expired || 0;
    this.noShow = data.no_show || 0;
    this.todayRevenue = parseFloat(data.today_revenue) || 0;
    this.newPatientsToday = data.new_patients_today || 0;
    this.returningPatientsToday = data.returning_patients_today || 0;
  }
}

export class UpcomingAppointment {
  constructor(data = {}) {
    this.appointmentId = data.appointment_id;
    this.clientName = data.client_name;
    this.scheduledStart = data.scheduled_start;
    this.status = data.status;
  }

  getFormattedTime() {
    if (!this.scheduledStart) return '';
    const date = new Date(this.scheduledStart);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  getFormattedDate() {
    if (!this.scheduledStart) return '';
    const date = new Date(this.scheduledStart);
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  }
}

export class DashboardOverview {
  constructor(data = {}) {
    this.stats = new DashboardStats(data.stats);
    this.upcomingToday = (data.upcoming_today || []).map(
      apt => new UpcomingAppointment(apt)
    );
  }
}