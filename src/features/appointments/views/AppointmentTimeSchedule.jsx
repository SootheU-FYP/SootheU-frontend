import React, { useEffect, useMemo, useState } from 'react';
import { FaCircleArrowLeft, FaArrowRight } from 'react-icons/fa6';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import Calendar from '../component/Calendar.jsx';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { motion as Motion } from 'framer-motion';
import { format } from 'date-fns';
import {
  getAvailableSlotsByTherapist,
  getAvailableSlotsByAppointment,
  reserveAppointment,
  proposeReschedule,
} from '../controllers/Appointments.controller.js';

export default function AppointmentTimeSchedule() {
  const navigate = useNavigate();
  const { id, appointmentId } = useParams();

  // Booking route: /therapists/:id/appointments/book/time
  // Reschedule route: /appointments/:appointmentId/reschedule/time
  const location = useLocation();
  const isReschedule = location.pathname.includes('reschedule');

  // Currently selected calendar date
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Selected time slot
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  // Slots fetched from backend
  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [error, setError] = useState('');

  /* ---------- Resolve therapist id for booking flow ---------- */
  const therapistId = id || location.state?.therapistId;

  const getDateKey = (value) => format(new Date(value), 'yyyy-MM-dd');

  /* ---------- Fetch available slots from backend ---------- */
  useEffect(() => {
    const fetchSlots = async () => {
      try {
        setLoadingSlots(true);
        setError('');

        // Reschedule flow: get available slots for the current appointment's therapist
        if (isReschedule && appointmentId) {
          const data = await getAvailableSlotsByAppointment(appointmentId);
          setSlots(data);
          return;
        }

        // Booking flow: get available slots for the therapist
        if (!isReschedule && therapistId) {
          const data = await getAvailableSlotsByTherapist(therapistId);
          setSlots(data);
          return;
        }

        setSlots([]);
      } catch (err) {
        console.error(err);
        setError('Failed to load available slots.');
      } finally {
        setLoadingSlots(false);
      }
    };

    fetchSlots();
  }, [isReschedule, appointmentId, therapistId]);

  /* ---------- Group slots by selected date ---------- */
  const filteredSlots = useMemo(() => {
    const selectedDateKey = getDateKey(selectedDate);

    return slots.filter((slot) => getDateKey(slot.start_time) === selectedDateKey);
  }, [slots, selectedDate]);

  /* ---------- Convert backend slots into UI-friendly data ---------- */
  const availableDates = useMemo(() => {
    return [...new Set(slots.map((slot) => getDateKey(slot.start_time)))];
  }, [slots]);

  /* ---------- Save selected slot ---------- */
  const handleContinue = async () => {
    try {
      setError('');

      if (!selectedSlotId) return;

      // Booking: reserve the slot first
      if (!isReschedule) {
        const Appointment_response = await reserveAppointment({
          therapistId,
          slotId: selectedSlotId,
        });

        // Move user to next booking step
        navigate(`/appointments/${Appointment_response.id}/book/intake`);
        return;
      }

      // Reschedule: propose new slot for the appointment
      await proposeReschedule({
        appointmentId,
        newSlotId: selectedSlotId,
      });
      navigate(`/appointments/${appointmentId}/reschedule`);
    } catch (err) {
      console.error(err);
      setError(extractErrorMessage(err));
    }
  };

  const extractErrorMessage = (err) => {
    const errorData = err?.response?.data?.error || err?.response?.data;
    const msg = errorData?.message;

    // If message is an array (validation errors), join them or grab the first one
    if (Array.isArray(msg)) {
      return msg[0];
    }

    // If message is a direct string, return it
    if (typeof msg === 'string') {
      return msg;
    }

    // Fallback chain for network or generic errors
    return err?.message || 'Unable to save the selected slot.';
  };

  const pageTitle = isReschedule ? 'Reschedule Appointment' : 'Book Appointment';
  if (error) {
    return (
      <PageLayout>
        <Motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2">
              <FaCircleArrowLeft className="w-8 h-8 text-foreground cursor-pointer hover:scale-110 transition" />
            </button>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground">
                {pageTitle}
              </h2>
              <p className="text-muted-foreground text-lg mt-1">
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
          <p className="text-red-500 text-center">{error}</p>
          <Button
            variant="lavender"
            size="lg"
            onClick={handleContinue}
            className={`w-full py-3 rounded-full mt-4`}
          >
            Retry
          </Button>
        </Motion.div>
      </PageLayout>
    );
  }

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
            {/* Calendar */}
            <Calendar
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              // Use backend slot dates instead of hardcoded unavailable dates
              unavailableDates={[]}
              availableDates={availableDates}
            />

            <div>
              <h3 className="text-2xl font-bold mb-4">Select Time</h3>

              {loadingSlots && (
                <div className="absolute inset-0 flex items-center justify-center gradient-soft">
                  <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                </div>
              )}

              {/* Render only slots that match the selected date */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
                {filteredSlots.length > 0
                  ? filteredSlots.map((slot) => {
                      // Format start time
                      const startLabel = format(new Date(slot.start_time), 'hh:mm a');

                      // Format end time
                      const endLabel = format(new Date(slot.end_time), 'hh:mm a');

                      // Final display label
                      const timeLabel = `${startLabel} - ${endLabel}`;
                      return (
                        <Button
                          key={slot.id}
                          variant={`${selectedSlotId === slot.id ? 'lavender' : 'outline'}`}
                          size="default"
                          onClick={() => setSelectedSlotId(slot.id)}
                          className={`py-3 rounded-full text-sm font-medium transition-all`}
                        >
                          {timeLabel}
                        </Button>
                      );
                    })
                  : !loadingSlots && (
                      <p className="text-sm text-muted-foreground col-span-full">
                        No available slots for the selected date.
                      </p>
                    )}
              </div>

              <Button
                disabled={!selectedSlotId}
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
    </>
  );
}
