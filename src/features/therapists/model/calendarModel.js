export class CalendarDayModel {
  constructor(data = {}) {
    this.id = data.id;
    this.clientName = data.client_name;
    this.issuesPreview = data.issues_preview || '';
    this.feeSubmitted = data.fee_submitted || false;
    this.startTime = data.start_time;
    this.endTime = data.end_time;
    this.status = data.status;
  }

  getTimeRange() {
    if (!this.startTime) return '';
    const start = new Date(this.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const end = new Date(this.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return `${start} - ${end}`;
  }

  getStatusColor() {
    switch (this.status?.toLowerCase()) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'scheduled': return 'text-blue-600 bg-blue-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      case 'no_show': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  }
}

export class CalendarModel {
  constructor(data = {}) {
    this.year = data.year;
    this.month = data.month;
    this.data = data.data || [];
  }

  getCountForDay(day) {
    const found = this.data.find(item => {
      const itemDay = new Date(item.day).getDate();
      return itemDay === day;
    });
    return found?.count || 0;
  }

  hasAppointments(day) {
    return this.getCountForDay(day) > 0;
  }
}