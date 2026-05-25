import { Calendar, CreditCard, CheckCircle, XCircle, Bell } from 'lucide-react';
import { FcServices } from 'react-icons/fc';
export const NOTIFICATION_CONFIG = {
  appointment_cancelled: {
    icon: XCircle,
    bg: 'bg-red-100',
  },
  appointment_scheduled: {
    icon: Calendar,
    bg: 'bg-green-100',
  },
  appointment_rescheduled: {
    icon: Calendar,
    bg: 'bg-green-100',
  },
  appointment_no_show: {
    icon: XCircle,
    bg: 'bg-red-100',
  },
  appointment_completed: {
    icon: CheckCircle,
    bg: 'bg-green-100',
  },
  appointment_success: {
    icon: CheckCircle,
    bg: 'bg-blue-100',
  },
  payment: {
    icon: CreditCard,
    bg: 'bg-indigo-100',
  },
  new_services: {
    icon: FcServices,
    bg: 'bg-orange-100',
  },
};
