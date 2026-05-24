// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import PageLayout from '../../../components/PageLayout';
// import PatientList from '../components/PatientList';
// import { useDashboard } from '../context/DashboardContext';
// import { Search, Filter, Users } from 'lucide-react';
// import { Input } from '../../../components/ui/input';
// import { Button } from '../../../components/ui/button';

// function TherapistPatientsPage() {
//   const navigate = useNavigate();
//   const { setSelectedPatient, selectedPatient } = useDashboard();
//   const [searchQuery, setSearchQuery] = useState('');

//   return (
//     <PageLayout>
//       <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//           <div>
//             <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
//               My <span className="text-primary">Patients</span>
//             </h1>
//             <p className="text-muted-foreground">View and manage your patient list</p>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//               <Input
//                 type="text"
//                 placeholder="Search patients..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="pl-10 w-64"
//               />
//             </div>
//             <Button variant="outline" size="icon">
//               <Filter className="w-4 h-4" />
//             </Button>
//           </div>
//         </div>
//       </motion.div>

//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.1 }}
//         className="grid grid-cols-1 lg:grid-cols-3 gap-6"
//       >
//         <div className="lg:col-span-2">
//           <div className="bg-card rounded-2xl p-6 shadow-soft">
//             <div className="flex items-center gap-2 mb-4">
//               <Users className="w-5 h-5 text-primary" />
//               <h2 className="text-xl font-semibold font-display">All Patients</h2>
//             </div>
//             <PatientList
//               onPatientClick={setSelectedPatient}
//               searchQuery={searchQuery}
//               showAll={true}
//             />
//           </div>
//         </div>

//         <div className="lg:col-span-1">
//           <div className="bg-card rounded-2xl p-6 shadow-soft sticky top-24">
//             <h2 className="text-xl font-semibold font-display mb-4">Patient Details</h2>
//             {selectedPatient ? (
//               <div className="space-y-4">
//                 <div className="flex items-center gap-4">
//                   <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
//                     <span className="text-2xl font-bold text-primary">
//                       {selectedPatient.name?.charAt(0) || 'P'}
//                     </span>
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-lg">{selectedPatient.name}</h3>
//                     <p className="text-sm text-muted-foreground">
//                       {selectedPatient.email || 'No email'}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="pt-4 border-t border-border space-y-3">
//                   <div className="flex justify-between">
//                     <span className="text-muted-foreground">Last Visit</span>
//                     <span className="font-medium">{selectedPatient.lastVisit || 'N/A'}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span className="text-muted-foreground">Status</span>
//                     <span
//                       className={`font-medium ${selectedPatient.status === 'Active' ? 'text-green-600' : 'text-muted-foreground'}`}
//                     >
//                       {selectedPatient.status || 'Active'}
//                     </span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span className="text-muted-foreground">Sessions</span>
//                     <span className="font-medium">{selectedPatient.sessions || 0}</span>
//                   </div>
//                 </div>

//                 <div className="pt-4">
//                   <Button
//                     variant="lavender"
//                     className="w-full"
//                     onClick={() => navigate(`/therapist/patients/${selectedPatient.id}`)}
//                   >
//                     View Full Profile
//                   </Button>
//                 </div>
//               </div>
//             ) : (
//               <div className="text-center py-8 text-muted-foreground">
//                 <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
//                 <p>Select a patient to view details</p>
//               </div>
//             )}
//           </div>
//         </div>
//       </motion.div>
//     </PageLayout>
//   );
// }

// export default TherapistPatientsPage;










import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageLayout from '../../../components/PageLayout';
import PatientList from '../components/PatientList';
import { usePatients } from '../context/PatientsContext';
import { Search, Filter, Users, Mail, Phone, Calendar, Activity } from 'lucide-react';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';

function TherapistPatientsPage() {
  const navigate = useNavigate();
  const { 
    selectedPatient, 
    selectedPatientDetail, 
    loading: detailLoading,
    setSelectedPatient,
    fetchPatientDetail,
    refreshPatients,
    refreshing
  } = usePatients();
  
  const [searchQuery, setSearchQuery] = useState('');

  const handlePatientSelect = async (patient) => {
    setSelectedPatient(patient);
    await fetchPatientDetail(patient.id);
  };

  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
              My <span className="text-primary">Patients</span>
            </h1>
            <p className="text-muted-foreground">View and manage your patient list</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search patients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button 
              variant="outline" 
              size="icon"
              onClick={refreshPatients}
              disabled={refreshing}
            >
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="lg:col-span-2">
          <div className="bg-card rounded-2xl p-6 shadow-soft">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold font-display">All Patients</h2>
            </div>
            <PatientList
              onPatientClick={handlePatientSelect}
              searchQuery={searchQuery}
              showAll={true}
            />
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-card rounded-2xl p-6 shadow-soft sticky top-24">
            <h2 className="text-xl font-semibold font-display mb-4">Patient Details</h2>
            
            {selectedPatient ? (
              detailLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : selectedPatientDetail ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary">
                        {selectedPatientDetail.name?.charAt(0) || 'P'}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{selectedPatientDetail.name}</h3>
                      <p className="text-sm text-muted-foreground">{selectedPatientDetail.email}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        First Visit
                      </span>
                      <span className="font-medium">{selectedPatientDetail.getFirstAppointmentDate()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <Activity className="w-4 h-4" />
                        Total Sessions
                      </span>
                      <span className="font-medium">{selectedPatientDetail.summary.totalAppointments}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Last Visit
                      </span>
                      <span className="font-medium">{selectedPatientDetail.getLastAppointmentDate()}</span>
                    </div>
                    {selectedPatientDetail.latestAppointment && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Latest Status</span>
                        <span className={`font-medium px-2 py-0.5 rounded-full capitalize text-xs ${selectedPatientDetail.getLatestAppointmentStatusColor()}`}>
                          {selectedPatientDetail.latestAppointment.status}
                        </span>
                      </div>
                    )}
                  </div>

                  {selectedPatientDetail.latestIntakeForm && (
                    <div className="pt-4 border-t border-border">
                      <h4 className="font-semibold mb-2">Latest Intake Notes</h4>
                      {selectedPatientDetail.latestIntakeForm.reasons?.length > 0 && (
                        <div className="mb-2">
                          <p className="text-xs text-muted-foreground">Reasons:</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {selectedPatientDetail.latestIntakeForm.reasons.map((reason, i) => (
                              <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                                {reason}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {selectedPatientDetail.latestIntakeForm.description && (
                        <p className="text-sm text-muted-foreground mt-2">
                          {selectedPatientDetail.latestIntakeForm.description.substring(0, 100)}...
                        </p>
                      )}
                    </div>
                  )}

                  <div className="pt-4">
                    <Button
                      variant="lavender"
                      className="w-full"
                      onClick={() => navigate(`/therapist/patients/${selectedPatient.id}`)}
                    >
                      View Full Profile
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>Failed to load patient details</p>
                </div>
              )
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Select a patient to view details</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </PageLayout>
  );
}

export default TherapistPatientsPage;