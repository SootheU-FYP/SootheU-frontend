import { FaCircleArrowLeft } from 'react-icons/fa6';
import { FaVideo } from 'react-icons/fa';
import { useParams, useNavigate } from 'react-router-dom';
import { sampleAppointments } from '../models/Appointments.model';
export default function AppointmentDetail() {
  const navigate = useNavigate();
  const { appointmentId } = useParams();
  const appointment = sampleAppointments.find((a) => a.id === appointmentId);
  const {
    doctor: { name: doctorName, specialty, hospital, avatar: doctorAvatar } = {},
    schedule: { date, time } = {},
    patientIntake = {},
    package: pkg = {},
  } = appointment || {};

  const { reasons = [], otherReason, description, emotionalState, sessionStyle } = patientIntake;

  return (
    <div className="bg-[#FFF3F3] min-h-screen p-6">
      <div className="bg-white rounded-2xl p-6 shadow-md max-w-5xl mx-auto mt-4 mb-12 ">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/appointments')} className="p-2">
            <FaCircleArrowLeft className="w-8 h-8 text-[#310b5a] cursor-pointer hover:scale-110 transition" />
          </button>
          <h2 className="text-2xl font-semibold text-[#310b5a]">Appointment Details</h2>
        </div>
        {/* Header */}
        <div className="flex items-start justify-between my-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-lg bg-[#793eab]/10 flex items-center justify-center text-[#310b5a] font-semibold overflow-hidden">
                {doctorAvatar ? (
                  <img src={doctorAvatar} alt={doctorName} className="w-full h-full object-cover" />
                ) : (
                  initials(doctorName)
                )}
              </div>

              <div>
                <h2 className="text-lg font-semibold text-[#310b5a]">{doctorName}</h2>
                <p className="text-xs text-[#793eab]">{specialty}</p>
                <p className="text-xs text-[#793eab] mt-1">{hospital}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scheduled Appointment */}
        <section className="mt-6">
          <h3 className="text-sm font-semibold text-[#310b5a]">Scheduled Appointment</h3>
          <p className="text-xs text-[#793eab] mt-2">{date}</p>
          <p className="text-sm text-[#310b5a] mt-1">{time}</p>
        </section>

        {/* Patient Information */}
        <section className="mt-6">
          <h3 className="text-sm font-semibold text-[#310b5a]">Client Intake Summary</h3>

          <div className="mt-3 space-y-3 text-sm text-[#310b5a]">
            {/* Reasons */}
            <div>
              <p className="text-xs text-[#793eab]">Reasons for visit</p>
              <p className="mt-1">{[...reasons, otherReason].filter(Boolean).join(', ') || '—'}</p>
            </div>

            {/* Description */}
            <div>
              <p className="text-xs text-[#793eab]">Patient notes</p>
              <p className="mt-1 text-[#6b2f99]">
                {description || 'No additional notes provided.'}
              </p>
            </div>

            {/* Emotional State */}
            <div>
              <p className="text-xs text-[#793eab]">Emotional state</p>
              <p className="mt-1">{emotionalState || 'Not specified'}</p>
            </div>

            {/* Session Style */}
            <div>
              <p className="text-xs text-[#793eab]">Preferred session style</p>
              <p className="mt-1">{sessionStyle || 'No preference'}</p>
            </div>
          </div>
        </section>

        {/* Package */}
        <section className="mt-6">
          <h3 className="text-sm font-semibold text-[#310b5a]">Your Package</h3>

          <div className="mt-3 bg-[#FFF3F3] border border-[#793eab]/20 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-lg bg-white flex items-center justify-center text-[#310b5a] font-semibold shadow-sm">
                <FaVideo className="w-5 h-5" />
              </div>

              <div>
                <p className="text-sm font-semibold text-[#310b5a]">{pkg.name}</p>
                <p className="text-xs text-[#793eab]">{pkg.note}</p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-sm font-semibold text-[#310b5a]">${pkg.price}</p>
              <p className="text-xs text-[#793eab]">{pkg.paid ? '(paid)' : '(pending)'}</p>
            </div>
          </div>
        </section>

        {/* Primary CTA */}
        <div className="mt-6">
          <button
            className="w-full flex justify-center py-3 rounded-full text-white font-semibold text-sm shadow-lg"
            style={{
              background: 'linear-gradient(90deg, #310b5a 0%, #793eab 100%)',
            }}
            onClick={() => {
              // place your start call logic here
              alert('Starting video call (mock)');
            }}
          >
            <span className="inline-block mr-2">
              <FaVideo className="w-5 h-5" />
            </span>
            Video Call (Start at {time} )
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Helpers ---------- */
function initials(name = '') {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}
