import React, { useState, useMemo } from 'react';
import MyAppointmentTabs from './MyAppointmentTabs';
import AppointmentCard from './AppointmentCard';
import EmptyState from './EmptyState';
export default function AppointmentList({
  appointments = [],
  initialMode = 'upcoming',
  onCancel,
  onReschedule,
  onView,
  onBookAgain,
  onLeaveReview,
}) {
  const [mode, setMode] = useState(initialMode);

  const filtered = useMemo(
    () => appointments.filter((a) => a.status === mode),
    [appointments, mode]
  );

  return (
    <div className="min-h-screen bg-[#FFF3F3] p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-[#793eab]/10 flex items-center justify-center text-[#310b5a] font-bold">
            S
          </div>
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
                  onView={() => onView?.(a)}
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
