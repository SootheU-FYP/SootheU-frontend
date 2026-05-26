import { RiEdit2Fill } from 'react-icons/ri';
import AppointmentStatus from '../component/AppointmentStatus';
import { FaCircleArrowLeft } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { motion } from 'framer-motion';
export default function BookAppointmentReviewScreen() {
  const navigate = useNavigate();
  const [status, setStatus] = useState(null);

  const onConfirm = async () => {
    setStatus('success');
  };
  const doctor = {
    name: 'Dr. Jenny Watson',
    specialty: 'Immunologist',
    hospital: 'Christ Hospital, London',
  };

  const appointment = {
    date: 'Dec 23, 2024',
    day: 'Monday',
    startTime: '10:00 AM',
    endTime: '10:30 AM',
    duration: '30 mins',
    status: 'Pending',
  };

  const appointmentDetails = [
    { label: 'Date', value: appointment.date },
    { label: 'Day', value: appointment.day },
    { label: 'Start Time', value: appointment.startTime },
    { label: 'End Time', value: appointment.endTime },
    { label: 'Duration', value: appointment.duration },
    { label: 'Status', value: appointment.status },
  ];

  const clientIntake = {
    reasonsForVisit: ['Anger management'],
    patientNotes: 'Difficulty controlling emotional responses',
    emotionalState: 'Frustrated',
    preferredSessionStyle: 'CBT-based',
  };

  const payment = {
    total: '$20',
  };

  return (
    <>
      <PageLayout>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          {/* HEADER */}
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2">
              <FaCircleArrowLeft className="w-8 h-8 text-foreground cursor-pointer hover:scale-110 transition" />
            </button>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground">
              Review & Confirm
            </h2>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-3xl p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 relative">
            {/* LEFT COLUMN */}
            <div className="space-y-5 md:pr-8">
              {/* Doctor Info */}
              <div className="p-5 rounded-xl bg-primary/10 shadow-sm flex gap-4 items-center">
                <div>
                  <img
                    src="/doctor.jpg"
                    alt="Doctor Avatar"
                    className="w-24 h-24 rounded-full mb-3"
                  />
                </div>
                <div>
                  <div className="font-semibold text-base text-foreground">{doctor.name}</div>
                  <div className="text-sm text-primary">{doctor.specialty}</div>
                  <div className="text-xs text-muted-foreground mt-1">{doctor.hospital}</div>
                </div>
              </div>

              {/* Appointment Details */}
              <div className="p-5 rounded-xl bg-white shadow-sm">
                <h3 className="font-bold text-base pb-5">Appoinment Details</h3>
                <div className="text-sm space-y-2">
                  {appointmentDetails.map((item) => (
                    <div key={item.label} className="flex justify-between">
                      <span className="uppercase text-muted-foreground">{item.label}</span>
                      <span className="font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* DIVIDER */}
            <div className="hidden md:block absolute left-1/2 top-0 h-full border-l border-gray-200" />

            {/* RIGHT COLUMN */}
            <div className="space-y-5 md:pl-8 mt-6 md:mt-0">
              {/* Client Intake */}
              <div className="p-5 rounded-xl bg-white shadow-sm space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-base">Client Intake Summary</h3>
                  <button className="text-xs text-primary underline">
                    <RiEdit2Fill size={20} className="inline mb-0.5" />
                  </button>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1 uppercase">Reasons for visit</div>
                  <div className="flex flex-wrap gap-2">
                    {clientIntake.reasonsForVisit.map((reason) => (
                      <span
                        key={reason}
                        className="px-3 py-1 rounded-full text-xs bg-primary/30 "
                        style={{
                          boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                        }}
                      >
                        {reason}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1 uppercase">Patient notes</div>
                  <div className="rounded-2xl bg-primary/5 border border-primary/10 p-4 leading-relaxed text-primary/90">
                    {clientIntake.patientNotes || 'No additional notes provided.'}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-gray-500 text-xs uppercase">Emotional state</div>
                    <div className="font-medium text-[#310b5a]">{clientIntake.emotionalState}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs uppercase">Session style</div>
                    <div className="font-medium text-[#310b5a]">
                      {clientIntake.preferredSessionStyle}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="p-5 rounded-xl bg-white shadow-sm">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-bold text-base">Total</span>
                  <span className="font-semibold text-[#310b5a]">{payment.total}</span>
                </div>
                <div className="text-xs text-gray-400">Secure payment processing</div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <Button
            onClick={onConfirm}
            variant="lavender"
            size="lg"
            className="w-full mt-8 rounded-full font-semibold"
          >
            Confirm & Book
          </Button>
        </motion.div>
        {status === 'success' && (
          <AppointmentStatus
            status="success"
            title="Congratulations!"
            description="Your appointment has been successfully booked."
            primaryAction={{
              label: 'View Appointment',
              onClick: () => navigate(`/appointments/`), // Navigate to appointment detail page with ID when backend is ready
            }}
          />
        )}
      </PageLayout>
    </>
  );
}
