import React, { useState } from 'react';
import { FaCircleArrowLeft, FaArrowRight } from 'react-icons/fa6';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import Calendar from '../component/Calendar.jsx';
import AppointmentStatus from '../component/AppointmentStatus.jsx';
import PageLayout from '../../../components/PageLayout';
const timeSlots = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 PM',
  '11:30 PM',
  '15:00 PM',
  '15:30 PM',
  '16:00 PM',
  '16:30 PM',
  '17:00 PM',
  '17:30 PM',
];

const unavailableDates = ['2025-09-20', '2025-09-23', '2025-09-27'];

export default function AppointmentTimeSchedule() {
  const navigate = useNavigate();
  const { appointmentId } = useParams();
  const location = useLocation();

  const isReschedule = location.pathname.includes('reschedule');
  const [showStatus, setShowStatus] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(null);
  const handleContinue = async () => {
    if (isReschedule) {
      await fetch(`/api/appointments/${appointmentId}/reschedule-confirm`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: selectedDate,
          time: selectedTime,
        }),
      });

      setShowStatus(true); // ✅ success happens HERE
    } else {
      navigate('/appointments/book/intake');
    }
  };
  const pageTitle = isReschedule ? 'Reschedule Appointment' : 'Book Appointment';
  return (
    <>
      <div className="min-h-screen gradient-soft flex justify-center items-center p-6">
        <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl p-6 md:p-10 transition-all">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <FaCircleArrowLeft
              onClick={() => navigate(-1)}
              className="w-8 h-8 text-[#310b5a] cursor-pointer hover:scale-110 transition"
            />
            <h1 className="text-xl md:text-2xl font-semibold text-[#310b5a]">{pageTitle}</h1>
          </div>

          {/* Main Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Calendar */}
            <Calendar
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              unavailableDates={unavailableDates}
            />

            {/* Time Slots */}
            <div>
              <h2 className="text-sm font-medium text-[#310b5a] mb-3">Select Time</h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedTime(slot)}
                    className={`
                    py-3 rounded-full text-sm font-medium transition-all
                    ${
                      selectedTime === slot
                        ? 'bg-[#310b5a] text-white scale-105 shadow-lg'
                        : 'border border-[#793eab] text-[#310b5a] hover:bg-[#f3e9fb] hover:scale-105'
                    }
                  `}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              {/* CTA */}
              <button
                disabled={!selectedTime}
                onClick={handleContinue}
                className={`
                w-full py-4 rounded-full text-white font-semibold text-lg
                transition-all duration-300
                ${
                  selectedTime
                    ? 'bg-[#310b5a] hover:scale-105 hover:shadow-xl'
                    : 'bg-[#cbbad9] cursor-not-allowed'
                }
              `}
              >
                Continue <FaArrowRight className="inline-block ml-2" size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {showStatus && (
        <AppointmentStatus
          status="success"
          title="Rescheduling Success!"
          description="Your appointment has been successfully rescheduled."
          primaryAction={{
            label: 'View Appointment',
            onClick: () => navigate(`/appointments/${appointmentId}`),
          }}
        />
      )}
    </>
  );
}
