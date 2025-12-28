import React, { useState, useMemo } from 'react';
import MyAppointmentTabs from './MyAppointmentTabs';
import AppointmentCard from './AppointmentCard';
import AppointmentDetail from '../views/AppointmentDetail';
import EmptyState from './EmptyState';

export default function AppointmentList({
  appointments = [],
  initialMode = 'upcoming',
  onCancel,
  onReschedule,
  onBookAgain,
  onLeaveReview,
}) {
  const [mode, setMode] = useState(initialMode);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const filtered = useMemo(
    () => appointments.filter((a) => a.status === mode),
    [appointments, mode]
  );

  // If an appointment is selected, show AppointmentDetail
  if (selectedAppointment) {
    return (
      <div className="min-h-screen bg-[#FFF3F3] p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <AppointmentDetail
            appointment={selectedAppointment}
            onClose={() => setSelectedAppointment(null)} // go back to list
          />
        </div>
      </div>
    );
  }

  // Default: show list of appointments
  return (
    <div className="min-h-screen bg-[#FFF3F3] p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <h1 className="text-xl md:text-2xl font-semibold text-[#310b5a]">My Appointment</h1>
        </div>

        {/* Tabs + Content */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <MyAppointmentTabs value={mode} onChange={setMode} />

          <div className="mt-6 space-y-4">
            {filtered.length === 0 ? (
              <EmptyState mode={mode} />
            ) : (
              filtered.map((a) => (
                <AppointmentCard
                  key={a.id}
                  appt={a}
                  mode={mode}
                  onCancel={() => onCancel?.(a)}
                  onReschedule={() => onReschedule?.(a)}
                  onView={() => setSelectedAppointment(a)} // OPEN DETAIL
                  onBookAgain={() => onBookAgain?.(a)}
                  onLeaveReview={() => onLeaveReview?.(a)}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
