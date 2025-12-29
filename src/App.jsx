import { Toaster } from './components/ui/toaster';
import { Toaster as Sonner } from './components/ui/sonner';
import { TooltipProvider } from './components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './features/users/views/Home';
import Onboarding from './features/users/views/Onboarding';
import Auth from './features/users/views/Auth';
import Dashboard from './features/users/views/Dashboard';
import NotFound from './features/users/views/NotFound';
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

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/appointments" element={<AppointmentsPages />} />
          <Route path="/appointments/:appointmentId" element={<AppointmentDetail />} />
          <Route path="/appointments/:appointmentId/cancel" element={<CancelAppointment />} />
          <Route
            path="/appointments/:appointmentId/reschedule"
            element={<RescheduleAppointment />}
          />
          <Route
            path="/appointments/:appointmentId/reschedule/time"
            element={<AppointmentTimeSchedule />}
          />
          <Route path="/appointments/book/time" element={<AppointmentTimeSchedule />} />
          <Route path="/appointments/book/intake" element={<IntakeForm />} />
          <Route path="/appointments/book/payment" element={<Payment />} />
          <Route path="/appointments/book/review" element={<BookAppointmentReviewScreen />} />
          <Route path="/payments/add-Method" element={<PaymentMethod />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/coping-mechanisms" element={<CopingMechanism />} />
          <Route path="/mood-tracker" element={<MoodTracker />} />
          <Route path="/notifications" element={<Notification />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
