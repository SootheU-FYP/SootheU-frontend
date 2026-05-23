export class PatientModel {
  constructor(data = {}) {
    this.id = data.id;
    this.name = data.name;
    this.latestAppointmentStatus = data.latest_appointment_status;
    this.activeStatus = data.active_status;
    this.lastAppointmentTime = data.last_appointment_time;
    this.totalAppointments = data.total_appointments || 0;
  }

  getFormattedLastVisit() {
    if (!this.lastAppointmentTime) return 'No visits yet';
    const date = new Date(this.lastAppointmentTime);
    return date.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
  }

  getStatusColor() {
    switch (this.activeStatus) {
      case 'active': return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30';
      case 'inactive': return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-800';
      default: return 'text-gray-600 bg-gray-100';
    }
  }

  getAppointmentStatusColor() {
    switch (this.latestAppointmentStatus) {
      case 'completed': return 'text-green-600';
      case 'scheduled': return 'text-blue-600';
      case 'cancelled': return 'text-red-600';
      case 'no_show': return 'text-gray-600';
      default: return 'text-muted-foreground';
    }
  }
}

export class PatientDetailModel {
  constructor(data = {}) {
    this.id = data.id;
    this.name = data.name;
    this.email = data.email;
    this.summary = {
      totalAppointments: data.summary?.total_appointments || 0,
      firstAppointmentDate: data.summary?.first_appointment_date,
      lastAppointmentDate: data.summary?.last_appointment_date,
    };
    this.latestIntakeForm = data.latest_intake_form ? {
      reasons: data.latest_intake_form.reasons || [],
      otherReason: data.latest_intake_form.other_reason,
      description: data.latest_intake_form.description,
      emotionalState: data.latest_intake_form.emotional_state,
      sessionStyle: data.latest_intake_form.session_style,
      consent: data.latest_intake_form.consent,
      submittedAt: data.latest_intake_form.submitted_at,
    } : null;
    this.latestAppointment = data.latest_appointment ? {
      status: data.latest_appointment.status,
      scheduledStart: data.latest_appointment.scheduled_start,
      scheduledEnd: data.latest_appointment.scheduled_end,
    } : null;
  }

  getFirstAppointmentDate() {
    if (!this.summary.firstAppointmentDate) return 'N/A';
    return new Date(this.summary.firstAppointmentDate).toLocaleDateString();
  }

  getLastAppointmentDate() {
    if (!this.summary.lastAppointmentDate) return 'N/A';
    return new Date(this.summary.lastAppointmentDate).toLocaleDateString();
  }

  getLatestAppointmentStatusColor() {
    switch (this.latestAppointment?.status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'scheduled': return 'text-blue-600 bg-blue-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  }
}