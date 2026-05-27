// import { Toaster } from './components/ui/toaster';
// import { Toaster as Sonner } from './components/ui/sonner';
// import { TooltipProvider } from './components/ui/tooltip';
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import ProtectedRoute from './components/ProtectedRoute';
// import AdminRoute from './components/AdminRoute';
// import TherapistRoute from './components/TherapistRoute';
// import Home from './features/users/views/Home';
// import Onboarding from './features/users/views/Onboarding';
// import Auth from './features/users/views/Auth';
// import Dashboard from './features/users/views/Dashboard';
// import NotFound from './features/users/views/NotFound';
// import AppointmentsPages from './features/appointments/views/AppointmentsPages';
// import CancelAppointment from './features/appointments/views/CancelAppointment';
// import RescheduleAppointment from './features/appointments/views/RescheduleAppointment';
// import AppointmentTimeSchedule from './features/appointments/views/AppointmentTimeSchedule';
// import IntakeForm from './features/appointments/views/IntakeForm';
// import BookAppointmentReviewScreen from './features/appointments/views/BookAppointmentReviewScreen';
// import AppointmentDetail from './features/appointments/views/AppointmentDetail';
// import Payment from './features/payments/views/Payment';
// import PaymentMethod from './features/payments/views/AddPaymentMethod.jsx';
// import Chatbot from './features/chatbot/views/Chatbot.jsx';
// import CopingMechanism from './features/coping_mechanisms/views/CopingMechanism.jsx';
// import MoodTracker from './features/mood_tracker/views/MoodTracker.jsx';
// import Notification from './features/notifications/views/Notifications.jsx';
// import Feedback from './features/feedbacks/views/Feedback.jsx';
// import Jokes from './features/jokes/views/Jokes.jsx';
// import FAQFeedback from './features/faq_feedback/views/FAQFeedback.jsx';
// import Reviews from './features/reviews/views/Reviews.jsx';
// import AdminDashboard from './features/admin/views/AdminDashboard.jsx';
// import AdminTherapists from './features/admin/views/AdminTherapists.jsx';
// import AdminFeedback from './features/admin/views/AdminFeedback.jsx';
// import TherapistDirectory from './features/therapists/views/TherapistDirectory.jsx';
// import TherapistProfileView from './features/therapists/views/TherapistProfileView.jsx';
// import SettingsPage from './features/users/views/SettingsPage.jsx';
// import ReportsPage from './features/therapists/views/ReportsPage.jsx';
// import TherapistDashboard from './features/therapists/views/TherapistDashboard.jsx';
// import { DashboardProvider } from './features/therapists/context/DashboardContext.jsx';
// import ChatPage from './features/Messages/views/Chatpage.jsx';
// import TherapistRegistrationForm from './features/therapists/views/TherapistRegistrationForm.jsx';
// import TherapistCalendarPage from './features/therapists/views/TherapistCalendarPage.jsx';
// import TherapistPatientsPage from './features/therapists/views/TherapistPatientsPage.jsx';
// import TherapistSettingsPage from './features/therapists/views/TherapistSettingsPage.jsx';
// import PatientDetailPage from './features/therapists/views/PatientDetailPage.jsx';
// import { PatientsProvider } from './features/therapists/context/PatientsContext.jsx';
// import { CalendarProvider } from './features/therapists/context/CalendarContext.jsx';
// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <AuthProvider>
//       <TooltipProvider>
//         <Toaster />
//         <Sonner />
//         <BrowserRouter>
//           <DashboardProvider>
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/onboarding" element={<Onboarding />} />
//               <Route path="/auth" element={<Auth />} />
//               <Route
//                 path="/dashboard"
//                 element={
//                   <ProtectedRoute>
//                     <Dashboard />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/appointments"
//                 element={
//                   <ProtectedRoute>
//                     <AppointmentsPages />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/appointments/:appointmentId"
//                 element={
//                   <ProtectedRoute>
//                     <AppointmentDetail />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/appointments/:appointmentId/cancel"
//                 element={
//                   <ProtectedRoute>
//                     <CancelAppointment />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/appointments/:appointmentId/reschedule"
//                 element={
//                   <ProtectedRoute>
//                     <RescheduleAppointment />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/appointments/:appointmentId/reschedule/time"
//                 element={
//                   <ProtectedRoute>
//                     <AppointmentTimeSchedule />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/therapists/:id/appointments/book/time"
//                 element={
//                   <ProtectedRoute>
//                     <AppointmentTimeSchedule />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/appointments/book/intake"
//                 element={
//                   <ProtectedRoute>
//                     <IntakeForm />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/appointments/book/payment"
//                 element={
//                   <ProtectedRoute>
//                     <Payment />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/appointments/book/review"
//                 element={
//                   <ProtectedRoute>
//                     <BookAppointmentReviewScreen />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/payments/add-Method"
//                 element={
//                   <ProtectedRoute>
//                     <PaymentMethod />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/chatbot"
//                 element={
//                   <ProtectedRoute>
//                     <Chatbot />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/coping-mechanisms"
//                 element={
//                   <ProtectedRoute>
//                     <CopingMechanism />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/mood-tracker"
//                 element={
//                   <ProtectedRoute>
//                     <MoodTracker />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/notifications"
//                 element={
//                   <ProtectedRoute>
//                     <Notification />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/feedback"
//                 element={
//                   <ProtectedRoute>
//                     <Feedback />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/jokes"
//                 element={
//                   <ProtectedRoute>
//                     <Jokes />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/faq"
//                 element={
//                   <ProtectedRoute>
//                     <FAQFeedback />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/reviews"
//                 element={
//                   <ProtectedRoute>
//                     <Reviews />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/admin"
//                 element={
//                   <AdminRoute>
//                     <AdminDashboard />
//                   </AdminRoute>
//                 }
//               />
//               <Route
//                 path="/admin/therapists"
//                 element={
//                   <AdminRoute>
//                     <AdminTherapists />
//                   </AdminRoute>
//                 }
//               />
//               <Route
//                 path="/admin/feedback"
//                 element={
//                   <AdminRoute>
//                     <AdminFeedback />
//                   </AdminRoute>
//                 }
//               />
//               <Route path="*" element={<NotFound />} />
//               <Route path="/profile-setting" element={<SettingsPage />} />
//               {/* Therapists */}
//               <Route
//                 path="/therapists"
//                 element={
//                   <TherapistRoute>
//                   <TherapistDirectory />
//                   </TherapistRoute>
//                   } />
//               <Route path="/therapists/:id" element={<TherapistProfileView />} />
//               <Route
//                 path="/therapist/report"
//                 element={
//                   <TherapistRoute>
//                     <ReportsPage />
//                   </TherapistRoute>
//                 }
//               />
//               <Route
//                 path="/therapist/dashboard"
//                 element={
//                   <TherapistRoute>
//                     <TherapistDashboard />
//                   </TherapistRoute>
//                 }
//               />
//               <Route
//                 path="/therapist/calendar"
//                 element={
//                   <TherapistRoute>
//                     <CalendarProvider>
//                     <TherapistCalendarPage />
//                     </CalendarProvider>
//                   </TherapistRoute>
//                 }
//               />
//               <Route
//                 path="/therapist/patients"
//                 element={
//                   <TherapistRoute>
//                     <PatientsProvider>
//                       <TherapistPatientsPage />
//                     </PatientsProvider>
//                   </TherapistRoute>
//                 }
//               />
//               <Route
//                 path="/therapist/patients/:patientId"
//                 element={
//                   <TherapistRoute>
//                     <PatientsProvider>
//                     <PatientDetailPage />
//                     </PatientsProvider>
//                   </TherapistRoute>
//                 }
//               />
//               <Route
//                 path="/therapist/settings"
//                 element={
//                   <TherapistRoute>
//                     <TherapistSettingsPage />
//                   </TherapistRoute>
//                 }
//               />
//               <Route
//                 path="/message"
//                 element={
//                   <TherapistRoute>
//                     <ChatPage />
//                   </TherapistRoute>
//                 }
//               />
//               <Route path="/therapist/register" element={<TherapistRegistrationForm />} />
//             </Routes>
//           </DashboardProvider>
//         </BrowserRouter>
//       </TooltipProvider>
//     </AuthProvider>
//   </QueryClientProvider>
// );

// export default App;

import { Toaster } from './components/ui/toaster';
import { Toaster as Sonner } from './components/ui/sonner';
import { TooltipProvider } from './components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import TherapistRoute from './components/TherapistRoute';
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
import SessionRoom from './features/appointment_sessions/views/SessionRoom.jsx';
import Payment from './features/payments/views/Payment';
import PaymentMethod from './features/payments/views/AddPaymentMethod.jsx';
import Chatbot from './features/chatbot/views/Chatbot.jsx';
import CopingMechanism from './features/coping_mechanisms/views/CopingMechanism.jsx';
import MoodTracker from './features/mood_tracker/views/MoodTracker.jsx';
import Notification from './features/notifications/views/Notifications.jsx';
import Feedback from './features/feedbacks/views/Feedback.jsx';
import Jokes from './features/jokes/views/Jokes.jsx';
import FAQFeedback from './features/faq_feedback/views/FAQFeedback.jsx';
import Reviews from './features/reviews/views/Reviews.jsx';
import AdminDashboard from './features/admin/views/AdminDashboard.jsx';
import AdminTherapists from './features/admin/views/AdminTherapists.jsx';
import AdminFeedback from './features/admin/views/AdminFeedback.jsx';
import TherapistDirectory from './features/therapists/views/TherapistDirectory.jsx';
import TherapistProfileView from './features/therapists/views/TherapistProfileView.jsx';
import SettingsPage from './features/users/views/SettingsPage.jsx';
import ReportsPage from './features/therapists/views/ReportsPage.jsx';
import TherapistDashboard from './features/therapists/views/TherapistDashboard.jsx';
import { DashboardProvider } from './features/therapists/context/DashboardContext.jsx';
import { PatientsProvider } from './features/therapists/context/PatientsContext.jsx';
import { MessagesProvider } from './features/therapists/context/MessagesContext.jsx';
import ChatPage from './features/Messages/views/Chatpage.jsx';
import TherapistRegistrationForm from './features/therapists/views/TherapistRegistrationForm.jsx';
import TherapistCalendarPage from './features/therapists/views/TherapistCalendarPage.jsx';
import TherapistPatientsPage from './features/therapists/views/TherapistPatientsPage.jsx';
import TherapistSettingsPage from './features/therapists/views/TherapistSettingsPage.jsx';
import PatientDetailPage from './features/therapists/views/PatientDetailPage.jsx';
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <DashboardProvider>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/auth" element={<Auth />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/appointments"
                element={
                  <ProtectedRoute>
                    <AppointmentsPages />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/appointments/:appointmentId"
                element={
                  <ProtectedRoute>
                    <AppointmentDetail />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/appointments/:appointmentId/cancel"
                element={
                  <ProtectedRoute>
                    <CancelAppointment />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/appointments/:appointmentId/reschedule"
                element={
                  <ProtectedRoute>
                    <RescheduleAppointment />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/appointments/:appointmentId/reschedule/time"
                element={
                  <ProtectedRoute>
                    <AppointmentTimeSchedule />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/therapists/:id/appointments/book/time"
                element={
                  <ProtectedRoute>
                    <AppointmentTimeSchedule />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/appointments/:appointmentId/book/intake"
                element={
                  <ProtectedRoute>
                    <IntakeForm />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/appointments/:appointmentId/book/payment"
                element={
                  <ProtectedRoute>
                    <Payment />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/appointments/:appointmentId/book/review"
                element={
                  <ProtectedRoute>
                    <BookAppointmentReviewScreen />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/payments/add-Method"
                element={
                  <ProtectedRoute>
                    <PaymentMethod />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/sessions/:sessionId"
                element={
                  <ProtectedRoute>
                    <SessionRoom />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/chatbot"
                element={
                  <ProtectedRoute>
                    <Chatbot />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/coping-mechanisms"
                element={
                  <ProtectedRoute>
                    <CopingMechanism />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/mood-tracker"
                element={
                  <ProtectedRoute>
                    <MoodTracker />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/notifications"
                element={
                  <ProtectedRoute>
                    <Notification />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/feedback"
                element={
                  <ProtectedRoute>
                    <Feedback />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/jokes"
                element={
                  <ProtectedRoute>
                    <Jokes />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/faq"
                element={
                  <ProtectedRoute>
                    <FAQFeedback />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/reviews"
                element={
                  <ProtectedRoute>
                    <Reviews />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/therapists"
                element={
                  <AdminRoute>
                    <AdminTherapists />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/feedback"
                element={
                  <AdminRoute>
                    <AdminFeedback />
                  </AdminRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
              <Route path="/profile-setting" element={<SettingsPage />} />
              {/* Therapists */}
              <Route path="/therapists" element={<TherapistDirectory />} />
              <Route path="/therapists/:id" element={<TherapistProfileView />} />
              <Route
                path="/therapist/report"
                element={
                  <TherapistRoute>
                    <ReportsPage />
                  </TherapistRoute>
                }
              />
              <Route
                path="/therapist/dashboard"
                element={
                  <TherapistRoute>
                    <TherapistDashboard />
                  </TherapistRoute>
                }
              />
              <Route
                path="/therapist/calendar"
                element={
                  <TherapistRoute>
                    <TherapistCalendarPage />
                  </TherapistRoute>
                }
              />
              <Route
                path="/therapist/patients"
                element={
                  <TherapistRoute>
                    <PatientsProvider>
                      <TherapistPatientsPage />
                    </PatientsProvider>
                  </TherapistRoute>
                }
              />
              <Route
                path="/therapist/patients/:patientId"
                element={
                  <TherapistRoute>
                    <PatientsProvider>
                      <PatientDetailPage />
                    </PatientsProvider>
                  </TherapistRoute>
                }
              />
              <Route
                path="/therapist/settings"
                element={
                  <TherapistRoute>
                    <TherapistSettingsPage />
                  </TherapistRoute>
                }
              />
              <Route
                path="/message"
                element={
                  <TherapistRoute>
                    <MessagesProvider>
                      <ChatPage />
                    </MessagesProvider>
                  </TherapistRoute>
                }
              />
              <Route
                path="/therapist/register"
                element={
                  <TherapistRoute>
                    <TherapistRegistrationForm />
                  </TherapistRoute>
                }
              />
            </Routes>
          </DashboardProvider>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
