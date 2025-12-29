import { FaCircleArrowLeft } from 'react-icons/fa6';
import { MdDelete } from 'react-icons/md';
import NotificationItem from '../components/NotificationItem';
import { useNavigate } from 'react-router-dom';
const notifications = [
  {
    id: 1,
    type: 'appointment_cancelled',
    title: 'Appointment Cancelled!',
    message:
      'You have successfully canceled your appointment with Dr. Alan Watson on December 24, 2024, 13:00 p.m. 80% of the funds will be returned to your account.',
    created_at: '2025-12-24T15:36:00Z',
    is_new: true,
  },
  {
    id: 2,
    type: 'appointment_scheduled',
    title: 'Schedule Changed',
    message:
      "You have successfully changed schedule an appointment with Dr. Alan Watson on December 24, 2024, 13:00 p.m. Don't forget to activate your reminder.",
    created_at: '2025-12-23T09:23:00Z',
    is_new: true,
  },
  {
    id: 3,
    type: 'appointment_success',
    title: 'Appointment Success!',
    message:
      "You have successfully booked an appointment with Dr. Alan Watson on December 24, 2024, 10:00 am. Don't forget to activate your reminder.",
    created_at: '2025-12-19T18:35:00Z',
    is_new: false,
  },
  {
    id: 4,
    type: 'payment',
    title: 'Payment successful',
    message:
      'Payment for your appointment with Dr. Alan Watson on December 24, 2024, has been successfully processed. Thank you for using our service!',
    created_at: '2025-12-12T15:38:00Z',
    is_new: false,
  },
];

export default function Notification() {
  const navigate = useNavigate();
  return (
    <>
      {/* 🔹 Desktop floating overlay */}
      <div className="hidden md:block fixed top-16 right-6 z-50">
        <div className="w-[420px] max-h-[80vh] overflow-y-auto rounded-2xl bg-[#FFF3F3] shadow-2xl border border-[#793eab]/20 p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-lg font-semibold text-[#310b5a]">Notifications</h1>
            <MdDelete className="text-[#310b5a] cursor-pointer w-7 h-7" />
          </div>

          {/* List */}
          <div className="space-y-6">
            {notifications.map((item) => (
              <NotificationItem key={item.id} {...item} />
            ))}
          </div>
        </div>
      </div>

      {/* 🔹 Mobile full screen page */}
      <div className="md:hidden min-h-screen bg-[#FFF3F3] px-4 py-6 max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <FaCircleArrowLeft
              onClick={() => navigate(-1)}
              className="w-7 h-7 text-[#310b5a] cursor-pointer"
            />
            <h1 className="text-xl font-semibold text-[#310b5a]">Notification</h1>
          </div>
          <MdDelete className="w-7 h-7 text-[#310b5a] cursor-pointer" />
        </div>

        {/* List */}
        <div className="space-y-6">
          {notifications.map((item) => (
            <NotificationItem key={item.id} {...item} />
          ))}
        </div>
      </div>
    </>
  );
}
