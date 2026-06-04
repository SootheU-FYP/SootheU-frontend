// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import PageLayout from '../../../components/PageLayout';
// import { Button } from '../../../components/ui/button';
// import { patients, appointments } from '../model/data/mockData';
// import {
//   ArrowLeft,
//   User,
//   Mail,
//   Phone,
//   Calendar,
//   Clock,
//   FileText,
//   MessageCircle,
//   Activity,
// } from 'lucide-react';

// function PatientDetailPage() {
//   const { patientId } = useParams();
//   const navigate = useNavigate();
//   const [patient, setPatient] = useState(null);
//   const [patientAppointments, setPatientAppointments] = useState([]);

//   useEffect(() => {
//     const foundPatient = patients.find((p) => p.id === parseInt(patientId));
//     setPatient(foundPatient);

//     const patientApts = appointments.filter((apt) => apt.patientId === parseInt(patientId));
//     setPatientAppointments(patientApts);
//   }, [patientId]);

//   if (!patient) {
//     return (
//       <PageLayout>
//         <div className="flex flex-col items-center justify-center min-h-[50vh]">
//           <h2 className="text-2xl font-bold text-primary mb-4">Patient not found</h2>
//           <Button variant="lavender" onClick={() => navigate('/therapist/patients')}>
//             <ArrowLeft className="w-4 h-4 mr-2" />
//             Back to Patients
//           </Button>
//         </div>
//       </PageLayout>
//     );
//   }

//   return (
//     <PageLayout>
//       <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
//         <Button variant="ghost" onClick={() => navigate('/therapist/patients')} className="mb-4">
//           <ArrowLeft className="w-4 h-4 mr-2" />
//           Back to Patients
//         </Button>

//         <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
//           Patient <span className="text-primary">Profile</span>
//         </h1>
//       </motion.div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="lg:col-span-1"
//         >
//           <div className="bg-card rounded-2xl p-6 shadow-soft text-center">
//             <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
//               <span className="text-4xl font-bold text-primary">
//                 {patient.avatar || patient.name?.charAt(0)}
//               </span>
//             </div>

//             <h2 className="text-2xl font-bold text-foreground mb-1">{patient.name}</h2>
//             <p className="text-muted-foreground mb-4">{patient.visitReason}</p>

//             <div className="flex items-center justify-center gap-2 text-sm mb-6">
//               <span
//                 className={`px-3 py-1 rounded-full ${
//                   patient.status === 'Active'
//                     ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
//                     : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
//                 }`}
//               >
//                 {patient.status || 'Active'}
//               </span>
//             </div>

//             <div className="space-y-3 text-left border-t border-border pt-4">
//               <div className="flex items-center gap-3">
//                 <Mail className="w-4 h-4 text-muted-foreground" />
//                 <span className="text-sm">{patient.email || 'No email provided'}</span>
//               </div>
//               <div className="flex items-center gap-3">
//                 <Phone className="w-4 h-4 text-muted-foreground" />
//                 <span className="text-sm">{patient.phone || 'No phone provided'}</span>
//               </div>
//               <div className="flex items-center gap-3">
//                 <Calendar className="w-4 h-4 text-muted-foreground" />
//                 <span className="text-sm">
//                   Last visit: {new Date(patient.lastVisit).toLocaleDateString()}
//                 </span>
//               </div>
//             </div>

//             <div className="mt-6 space-y-2">
//               <Button variant="lavender" className="w-full">
//                 <MessageCircle className="w-4 h-4 mr-2" />
//                 Send Message
//               </Button>
//               <Button variant="outline" className="w-full">
//                 <Calendar className="w-4 h-4 mr-2" />
//                 Schedule Appointment
//               </Button>
//             </div>
//           </div>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="lg:col-span-2 space-y-6"
//         >
//           <div className="bg-card rounded-2xl p-6 shadow-soft">
//             <div className="flex items-center gap-2 mb-4">
//               <Activity className="w-5 h-5 text-primary" />
//               <h3 className="text-xl font-semibold">Session History</h3>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//               <div className="bg-primary/5 rounded-xl p-4 text-center">
//                 <div className="text-3xl font-bold text-primary">{patient.sessions || 12}</div>
//                 <div className="text-sm text-muted-foreground">Total Sessions</div>
//               </div>
//               <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 text-center">
//                 <div className="text-3xl font-bold text-green-600">
//                   {patientAppointments.filter((a) => a.status === 'completed').length || 10}
//                 </div>
//                 <div className="text-sm text-muted-foreground">Completed</div>
//               </div>
//               <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4 text-center">
//                 <div className="text-3xl font-bold text-amber-600">
//                   {patientAppointments.filter((a) => a.status === 'scheduled').length || 2}
//                 </div>
//                 <div className="text-sm text-muted-foreground">Upcoming</div>
//               </div>
//             </div>
//           </div>

//           <div className="bg-card rounded-2xl p-6 shadow-soft">
//             <div className="flex items-center gap-2 mb-4">
//               <Calendar className="w-5 h-5 text-primary" />
//               <h3 className="text-xl font-semibold">Upcoming Appointments</h3>
//             </div>

//             {patientAppointments.filter((a) => a.status === 'scheduled').length > 0 ? (
//               <div className="space-y-3">
//                 {patientAppointments
//                   .filter((a) => a.status === 'scheduled')
//                   .map((apt, idx) => (
//                     <div
//                       key={idx}
//                       className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl"
//                     >
//                       <div className="flex items-center gap-3">
//                         <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
//                           <Clock className="w-5 h-5 text-primary" />
//                         </div>
//                         <div>
//                           <div className="font-medium">{apt.date}</div>
//                           <div className="text-sm text-muted-foreground">{apt.time}</div>
//                         </div>
//                       </div>
//                       <Button variant="outline" size="sm">
//                         View Details
//                       </Button>
//                     </div>
//                   ))}
//               </div>
//             ) : (
//               <div className="text-center py-8 text-muted-foreground">
//                 <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
//                 <p>No upcoming appointments</p>
//                 <Button
//                   variant="lavender"
//                   className="mt-4"
//                   onClick={() => navigate('/therapist/calendar')}
//                 >
//                   Schedule Now
//                 </Button>
//               </div>
//             )}
//           </div>

//           <div className="bg-card rounded-2xl p-6 shadow-soft">
//             <div className="flex items-center gap-2 mb-4">
//               <FileText className="w-5 h-5 text-primary" />
//               <h3 className="text-xl font-semibold">Session Notes</h3>
//             </div>

//             <div className="space-y-4">
//               <div className="p-4 bg-secondary/50 rounded-xl">
//                 <div className="flex items-center justify-between mb-2">
//                   <span className="font-medium">Session #{patient.sessions || 12}</span>
//                   <span className="text-sm text-muted-foreground">
//                     {new Date(patient.lastVisit).toLocaleDateString()}
//                   </span>
//                 </div>
//                 <p className="text-sm text-muted-foreground">
//                   Patient showed improvement in anxiety management techniques. Discussed coping
//                   strategies for work-related stress. Recommended continuing mindfulness exercises.
//                 </p>
//               </div>

//               <Button variant="outline" className="w-full">
//                 <FileText className="w-4 h-4 mr-2" />
//                 View All Notes
//               </Button>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </PageLayout>
//   );
// }

// export default PatientDetailPage;


import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { usePatients } from '../context/PatientsContext';
import {
  ArrowLeft,
  User,
  Mail,
  Calendar,
  Clock,
  FileText,
  MessageCircle,
  Activity,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';

function PatientDetailPage() {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const { selectedPatientDetail, fetchPatientDetail, loading } = usePatients();
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    const loadPatient = async () => {
      const detail = await fetchPatientDetail(parseInt(patientId));
      setPatient(detail);
    };
    loadPatient();
  }, [patientId, fetchPatientDetail]);

  if (loading && !patient) {
    return (
      <PageLayout>
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
          <p className="text-muted-foreground">Loading patient details...</p>
        </div>
      </PageLayout>
    );
  }

  if (!patient) {
    return (
      <PageLayout>
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <AlertCircle className="w-16 h-16 text-destructive mb-4" />
          <h2 className="text-2xl font-bold text-primary mb-4">Patient not found</h2>
          <Button variant="lavender" onClick={() => navigate('/therapist/patients')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Patients
          </Button>
        </div>
      </PageLayout>
    );
  }

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'scheduled': return <Clock className="w-4 h-4 text-blue-600" />;
      case 'cancelled': return <XCircle className="w-4 h-4 text-red-600" />;
      default: return <AlertCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/therapist/patients')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Patients
        </Button>

        <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
          Patient <span className="text-primary">Profile</span>
        </h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Patient Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="bg-card rounded-2xl p-6 shadow-soft text-center">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl font-bold text-primary">
                {patient.name?.charAt(0)}
              </span>
            </div>

            <h2 className="text-2xl font-bold text-foreground mb-1">{patient.name}</h2>
            <p className="text-muted-foreground mb-4">{patient.email}</p>

            <div className="space-y-3 text-left border-t border-border pt-4">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{patient.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">
                  First visit: {patient.getFirstAppointmentDate()}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Activity className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">
                  Total sessions: {patient.summary.totalAppointments}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-2">
              {/* <Button variant="lavender" className="w-full">
                <MessageCircle className="w-4 h-4 mr-2" />
                Send Message
              </Button> */}
              <Button
  variant="lavender"
  className="w-full"
  onClick={() => navigate('/message')}
>
  <MessageCircle className="w-4 h-4 mr-2" />
  Send Message
</Button>
              <Button variant="outline" className="w-full">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Appointment
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Session History & Notes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Stats Cards */}
          <div className="bg-card rounded-2xl p-6 shadow-soft">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Session Summary</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-primary/5 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-primary">{patient.summary.totalAppointments}</div>
                <div className="text-sm text-muted-foreground">Total Sessions</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-green-600">
                  {patient.latestAppointment?.status === 'completed' ? '1' : '0'}
                </div>
                <div className="text-sm text-muted-foreground">Last Session</div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-blue-600">
                  {patient.latestAppointment?.status === 'scheduled' ? '1' : '0'}
                </div>
                <div className="text-sm text-muted-foreground">Upcoming</div>
              </div>
            </div>
          </div>

          {/* Latest Appointment */}
          {patient.latestAppointment && (
            <div className="bg-card rounded-2xl p-6 shadow-soft">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-semibold">Latest Appointment</h3>
              </div>

              <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                <div className="flex items-center gap-3">
                  {getStatusIcon(patient.latestAppointment.status)}
                  <div>
                    <div className="font-medium">
                      {new Date(patient.latestAppointment.scheduledStart).toLocaleDateString()}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(patient.latestAppointment.scheduledStart).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
                <span className={`text-sm px-3 py-1 rounded-full capitalize ${patient.getLatestAppointmentStatusColor()}`}>
                  {patient.latestAppointment.status}
                </span>
              </div>
            </div>
          )}

          {/* Intake Form Notes */}
          {patient.latestIntakeForm && (
            <div className="bg-card rounded-2xl p-6 shadow-soft">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-semibold">Latest Intake Form</h3>
              </div>

              <div className="space-y-4">
                {patient.latestIntakeForm.reasons?.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Reasons for seeking help:</p>
                    <div className="flex flex-wrap gap-2">
                      {patient.latestIntakeForm.reasons.map((reason, idx) => (
                        <span key={idx} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary">
                          {reason}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {patient.latestIntakeForm.description && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Description:</p>
                    <p className="text-sm text-muted-foreground">{patient.latestIntakeForm.description}</p>
                  </div>
                )}

                {patient.latestIntakeForm.emotionalState && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Emotional State:</p>
                    <p className="text-sm text-muted-foreground">{patient.latestIntakeForm.emotionalState}</p>
                  </div>
                )}

                {patient.latestIntakeForm.sessionStyle && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Preferred Session Style:</p>
                    <p className="text-sm text-muted-foreground">{patient.latestIntakeForm.sessionStyle}</p>
                  </div>
                )}

                <div className="text-xs text-muted-foreground pt-2 border-t border-border">
                  Submitted: {new Date(patient.latestIntakeForm.submittedAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </PageLayout>
  );
}

export default PatientDetailPage;