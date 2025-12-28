import { BrowserRouter, Routes, Route } from 'react-router-dom';

import AppointmentsPages from './features/appointments/views/AppointmentsPages';
import CancelAppointment from './features/appointments/views/CancelAppointment';
import RescheduleAppointment from './features/appointments/views/RescheduleAppointment';

import AppointmentTimeSchedule from './features/appointments/views/AppointmentTimeSchedule';
import IntakeForm from './features/appointments/views/IntakeForm';
import BookAppointmentReviewScreen from './features/appointments/views/BookAppointmentReviewScreen';
import AppointmentDetail from './features/appointments/views/AppointmentDetail';

import Payment from './features/payments/views/Payment';
import PaymentMethod from './features/payments/views/AddPaymentMethod.jsx';

import Chatbot from './features/chatbot/views/Chatbot.jsx';
import CopingMechanism from './features/coping_mechanisms/views/CopingMechanism.jsx';
import MoodTracker from './features/mood_tracker/views/MoodTracker.jsx';
import Notification from './features/notifications/views/Notifications.jsx';
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* APPOINTMENT LIST */}
        <Route path="/appointments" element={<AppointmentsPages />} />
        {/* APPOINTMENT DETAIL */}
        <Route path="/appointments/:appointmentId" element={<AppointmentDetail />} />

        {/* CANCEL */}
        <Route path="/appointments/:appointmentId/cancel" element={<CancelAppointment />} />

        {/* RESCHEDULE FLOW */}
        <Route path="/appointments/:appointmentId/reschedule" element={<RescheduleAppointment />} />
        <Route
          path="/appointments/:appointmentId/reschedule/time"
          element={<AppointmentTimeSchedule />}
        />

        {/* BOOK FLOW */}
        <Route path="/appointments/book/time" element={<AppointmentTimeSchedule />} />
        <Route path="/appointments/book/intake" element={<IntakeForm />} />
        <Route path="/appointments/book/payment" element={<Payment />} />
        <Route path="/appointments/book/review" element={<BookAppointmentReviewScreen />} />
        {/* ADD PAYMENT METHOD */}
        <Route path="/payments/add-Method" element={<PaymentMethod />} />
        {/* CHATBOT */}
        <Route path="/chatbot" element={<Chatbot />} />
        {/* COPING MECHANISMS */}
        <Route path="/coping-mechanisms" element={<CopingMechanism />} />
        {/* MOOD TRACKER */}
        <Route path="/mood-tracker" element={<MoodTracker />} />
        {/* NOTIFICATIONS */}
        <Route path="/notifications" element={<Notification />} />
      </Routes>
    </BrowserRouter>
  );
}
