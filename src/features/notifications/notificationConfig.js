import { FaTimes, FaCalendarCheck, FaCreditCard } from 'react-icons/fa';
import { FcServices } from 'react-icons/fc';
export const NOTIFICATION_CONFIG = {
  appointment_cancelled: {
    icon: FaTimes,
    bg: 'bg-red-100',
  },
  appointment_scheduled: {
    icon: FaCalendarCheck,
    bg: 'bg-green-100',
  },
  appointment_rescheduled: {
    icon: FaCalendarCheck,
    bg: 'bg-green-100',
  },
  appointment_success: {
    icon: FaCalendarCheck,
    bg: 'bg-blue-100',
  },
  payment: {
    icon: FaCreditCard,
    bg: 'bg-indigo-100',
  },
  new_services: {
    icon: FcServices,
    bg: 'bg-orange-100',
  },
};
