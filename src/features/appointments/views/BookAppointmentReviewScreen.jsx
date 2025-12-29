import { RiEdit2Fill } from 'react-icons/ri';
import AppointmentStatus from '../component/AppointmentStatus';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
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
      <div className="min-h-screen bg-[#FFF3F3] p-6">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-[#310b5a] mb-8">Review & Confirm</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 relative">
            {/* LEFT COLUMN */}
            <div className="space-y-5 md:pr-8">
              {/* Doctor Info */}
              <div className="p-5 rounded-xl bg-[#FFF3F3] shadow-sm flex gap-4 items-center">
                <div>
                  <img
                    src="/doctor.jpg"
                    alt="Doctor Avatar"
                    className="w-30 h-30 rounded-full mb-3"
                  />
                </div>
                <div>
                  <div className="font-medium text-[#310b5a]">{doctor.name}</div>
                  <div className="text-sm text-[#793eab]">{doctor.specialty}</div>
                  <div className="text-xs text-gray-400">{doctor.hospital}</div>
                </div>
              </div>

              {/* Appointment Details */}
              <div className="p-5 rounded-xl bg-white shadow-sm">
                <h3 className="text-sm font-semibold text-[#310b5a] pb-5">Appoinment Details</h3>
                <div className="text-sm space-y-2">
                  {appointmentDetails.map((item) => (
                    <div key={item.label} className="flex justify-between">
                      <span className="text-gray-500">{item.label}</span>
                      <span className="font-medium text-[#310b5a]">{item.value}</span>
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
                  <h3 className="text-sm font-semibold text-[#310b5a]">Client Intake Summary</h3>
                  <button className="text-xs text-[#793eab] underline">
                    <RiEdit2Fill size={20} className="inline mb-0.5" />
                  </button>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1">Reasons for visit</div>
                  <div className="flex flex-wrap gap-2">
                    {clientIntake.reasonsForVisit.map((reason) => (
                      <span
                        key={reason}
                        className="px-3 py-1 rounded-full text-xs"
                        style={{
                          background: '#FFF3F3',
                          color: '#310b5a',
                          boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                        }}
                      >
                        {reason}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1">Patient notes</div>
                  <div className="font-medium text-sm text-[#310b5a]">
                    {clientIntake.patientNotes || '—'}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-gray-500">Emotional state</div>
                    <div className="font-medium text-[#310b5a]">{clientIntake.emotionalState}</div>
                  </div>
                  <div>
                    <div className="text-gray-500">Session style</div>
                    <div className="font-medium text-[#310b5a]">
                      {clientIntake.preferredSessionStyle}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="p-5 rounded-xl bg-white shadow-sm">
                <div className="flex justify-between text-sm mb-1">
                  <span>Total</span>
                  <span className="font-semibold text-[#310b5a]">{payment.total}</span>
                </div>
                <div className="text-xs text-gray-400">Secure payment processing</div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={onConfirm}
            className="w-full mt-8 py-3 rounded-full text-white font-semibold shadow"
            style={{
              background: 'linear-gradient(90deg,#310b5a,#793eab)',
            }}
          >
            Confirm & Pay
          </button>
        </div>
      </div>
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
    </>
  );
}
