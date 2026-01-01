import React, { useState } from 'react';
import { FaCircleArrowLeft, FaArrowRight } from 'react-icons/fa6';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import Calendar from '../component/Calendar.jsx';
import AppointmentStatus from '../component/AppointmentStatus.jsx';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { motion as Motion } from 'framer-motion';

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
        body: JSON.stringify({ date: selectedDate, time: selectedTime }),
      });
      setShowStatus(true);
    } else {
      navigate('/appointments/book/intake');
    }
  };

  const pageTitle = isReschedule ? 'Reschedule Appointment' : 'Book Appointment';

  return (
    <>
      <PageLayout>
        <Motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)}>
              <FaCircleArrowLeft className="w-8 h-8 text-foreground hover:scale-110 transition" />
            </button>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground">
                {pageTitle}
              </h2>
              <p className="text-foreground text-lg mt-1">
                Select time and day for your appointment
              </p>
            </div>
          </div>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-3xl p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <Calendar
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              unavailableDates={unavailableDates}
            />

            <div>
              <h3 className="text-base font-bold mb-4">Select Time</h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
                {timeSlots.map((slot) => (
                  <Button
                    key={slot}
                    variant={`${selectedTime === slot ? 'lavender' : 'outline'}`}
                    size="default"
                    onClick={() => setSelectedTime(slot)}
                    className={`py-3 rounded-full text-sm font-medium transition-all`}
                  >
                    {slot}
                  </Button>
                ))}
              </div>

              <Button
                disabled={!selectedTime}
                variant="lavender"
                size="lg"
                onClick={handleContinue}
                className="w-full rounded-full font-semibold"
              >
                Continue
              </Button>
            </div>
          </div>
        </Motion.div>
      </PageLayout>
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
