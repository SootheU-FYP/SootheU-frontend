// // import React, { useState } from 'react'
// // import { useNavigate } from 'react-router-dom'
// // import { patients, appointments } from '../model/data/mockData'

// // export default function PatientList() {
// //   const navigate = useNavigate()
// //   const [showAll, setShowAll] = useState(false)

// //   const today = new Date()
// //   const thirtyDaysAgo = new Date()
// //   thirtyDaysAgo.setDate(today.getDate() - 30)

// //   // Recent appointments (last 30 days)
// //   const recentAppointments = appointments.filter(
// //     (apt) => new Date(apt.date) >= thirtyDaysAgo && new Date(apt.date) < today
// //   )

// //   // Upcoming appointments (future)
// //   const upcomingAppointments = appointments.filter(
// //     (apt) => new Date(apt.date) >= today
// //   )

// //   // Combine and sort by date
// //   const combinedList = [...upcomingAppointments, ...recentAppointments].sort(
// //     (a, b) => new Date(a.date) - new Date(b.date)
// //   )

// //   // Limit number of items shown if showAll is false
// //   const itemsToShow = showAll ? combinedList : combinedList.slice(0, 2)

// //   return (
// //     <div className="bg-white dark:bg-[#1C1C2E] rounded-2xl p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
// //       <h3 className="text-xl font-semibold mb-5">Patients & Appointments</h3>

// //       <div className="flex flex-col gap-3">
// //         {itemsToShow.map((apt) => {
// //           const patient = patients.find((p) => p.id === apt.patientId)
// //           if (!patient) return null

// //           const isUpcoming = new Date(apt.date) >= today

// //           return (
// //             <div
// //               key={apt.id}
// //               onClick={() => navigate(`/appointments/${apt.id}`)}
// //               className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer border-2 border-transparent transition-all
// //                 ${isUpcoming
// //                   ? 'hover:bg-purple-100 dark:hover:bg-gray-700 hover:border-purple-600'
// //                   : 'hover:bg-gray-100 dark:hover:bg-gray-800 hover:border-gray-400'}
// //               `}
// //             >
// //               <div className="w-12 h-12 md:w-12 md:h-12 flex-shrink-0 rounded-xl bg-purple-600 text-white font-semibold text-base flex items-center justify-center">
// //                 {patient.avatar}
// //               </div>

// //               <div className="flex-1 min-w-0">
// //                 <div className={`text-base font-semibold mb-1 ${isUpcoming ? 'text-purple-700 dark:text-purple-400' : 'text-gray-700 dark:text-gray-300'}`}>
// //                   {patient.name}
// //                 </div>
// //                 <div className="text-sm text-gray-500 dark:text-gray-300">
// //                   {apt.reason || patient.visitReason}
// //                 </div>
// //               </div>

// //               <div className={`text-sm bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-lg whitespace-nowrap ${isUpcoming ? 'text-gray-500 dark:text-gray-300' : 'text-muted-foreground'}`}>
// //                 {new Date(apt.date).toLocaleDateString('en-US', {
// //                   month: 'short',
// //                   day: 'numeric',
// //                   hour: '2-digit',
// //                   minute: '2-digit'
// //                 })}
// //               </div>
// //             </div>
// //           )
// //         })}
// //       </div>

// //       {/* Show More / Show Less Button */}
// //       {combinedList.length > 2 && (
// //         <button
// //           onClick={() => setShowAll(!showAll)}
// //           className="mt-3 text-sm text-purple-600 dark:text-purple-400 font-medium hover:underline"
// //         >
// //           {showAll ? 'Show Less' : `Show More (${combinedList.length - 2} more)`}
// //         </button>
// //       )}
// //     </div>
// //   )
// // }



// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useDashboard } from '../context/DashboardContext'
// import { motion } from 'framer-motion'

// export default function PatientList() {
//   const navigate = useNavigate()
//   const { dashboardData, loading, refreshing } = useDashboard()
//   const [showAll, setShowAll] = useState(false)

//   // Get upcoming appointments from real data
//   const upcomingAppointments = dashboardData?.upcomingToday || []
  
//   // Format appointments for display
//   const formattedAppointments = upcomingAppointments.map(apt => ({
//     id: apt.appointmentId,
//     patientName: apt.clientName,
//     date: apt.scheduledStart,
//     status: apt.status,
//     time: new Date(apt.scheduledStart).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//   }))

//   const itemsToShow = showAll ? formattedAppointments : formattedAppointments.slice(0, 2)

//   if (loading && !dashboardData) {
//     return (
//       <div className="bg-white dark:bg-[#1C1C2E] rounded-2xl p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
//         <div className="animate-pulse">
//           <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-48 mb-5"></div>
//           <div className="space-y-3">
//             <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
//             <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <motion.div 
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       className={`bg-white dark:bg-[#1C1C2E] rounded-2xl p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)] transition-opacity duration-200 ${refreshing ? 'opacity-50' : ''}`}
//     >
//       <h3 className="text-xl font-semibold mb-5">Today's Appointments</h3>

//       {formattedAppointments.length === 0 ? (
//         <div className="text-center py-8 text-gray-500 dark:text-gray-400">
//           <p>No appointments scheduled for today</p>
//         </div>
//       ) : (
//         <>
//           <div className="flex flex-col gap-3">
//             {itemsToShow.map((apt, idx) => (
//               <motion.div
//                 key={apt.id}
//                 initial={{ opacity: 0, x: -20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ delay: idx * 0.1 }}
//                 onClick={() => navigate(`/appointments/${apt.id}`)}
//                 className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer border-2 border-transparent transition-all
//                   hover:bg-purple-100 dark:hover:bg-gray-700 hover:border-purple-600`}
//               >
//                 <div className="w-12 h-12 md:w-12 md:h-12 flex-shrink-0 rounded-xl bg-purple-600 text-white font-semibold text-base flex items-center justify-center">
//                   {apt.patientName?.charAt(0) || 'P'}
//                 </div>

//                 <div className="flex-1 min-w-0">
//                   <div className="text-base font-semibold mb-1 text-purple-700 dark:text-purple-400">
//                     {apt.patientName}
//                   </div>
//                   <div className="text-sm text-gray-500 dark:text-gray-300 capitalize">
//                     Status: {apt.status}
//                   </div>
//                 </div>

//                 <div className="text-sm bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-lg text-gray-500 dark:text-gray-300">
//                   {apt.time}
//                 </div>
//               </motion.div>
//             ))}
//           </div>

//           {formattedAppointments.length > 2 && (
//             <button
//               onClick={() => setShowAll(!showAll)}
//               className="mt-3 text-sm text-purple-600 dark:text-purple-400 font-medium hover:underline"
//             >
//               {showAll ? 'Show Less' : `Show More (${formattedAppointments.length - 2} more)`}
//             </button>
//           )}
//         </>
//       )}
//     </motion.div>
//   )
// }

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Search, ChevronRight, Clock, Activity, Loader2 } from 'lucide-react';
import { usePatients } from '../context/PatientsContext';

export default function PatientList({ onPatientClick, searchQuery: externalSearchQuery, showAll = false }) {
  const navigate = useNavigate();
  const { 
    patients, 
    loading, 
    refreshing, 
    hasMore, 
    loadMorePatients,
    totalCount,
    setSelectedPatient 
  } = usePatients();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [displayCount, setDisplayCount] = useState(showAll ? 10 : 5);
  const searchQuery = externalSearchQuery || searchTerm;

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const displayedPatients = showAll 
    ? filteredPatients 
    : filteredPatients.slice(0, displayCount);

  const handlePatientClick = (patient) => {
    setSelectedPatient(patient);
    if (onPatientClick) {
      onPatientClick(patient);
    }
  };

  const handleViewProfile = (patientId) => {
    navigate(`/therapist/patients/${patientId}`);
  };

  const getStatusBadge = (patient) => {
    if (patient.activeStatus === 'active') {
      return <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Active</span>;
    }
    return <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400">Inactive</span>;
  };

  if (loading && patients.length === 0) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="flex items-center gap-3 p-4 bg-muted rounded-xl">
              <div className="w-12 h-12 rounded-xl bg-muted-foreground/20"></div>
              <div className="flex-1">
                <div className="h-4 bg-muted-foreground/20 rounded w-32 mb-2"></div>
                <div className="h-3 bg-muted-foreground/20 rounded w-24"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`space-y-3 transition-opacity duration-200 ${refreshing ? 'opacity-50' : ''}`}>
      {!externalSearchQuery && (
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search patients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      )}

      <div className="text-sm text-muted-foreground mb-3">
        {totalCount} total patients
      </div>

      {filteredPatients.length === 0 && !loading ? (
        <div className="text-center py-8 text-muted-foreground">
          <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No patients found</p>
        </div>
      ) : (
        <>
          {displayedPatients.map((patient, index) => (
            <motion.div
              key={patient.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handlePatientClick(patient)}
              className="flex items-center justify-between p-4 bg-secondary rounded-xl cursor-pointer hover:bg-primary/10 transition-all group"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-bold text-primary">
                    {patient.name?.charAt(0) || 'P'}
                  </span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition">
                      {patient.name}
                    </h3>
                    {getStatusBadge(patient)}
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Activity className="w-3 h-3" />
                      {patient.totalAppointments} sessions
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Last: {patient.getFormattedLastVisit()}
                    </span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewProfile(patient.id);
                }}
                className="p-2 rounded-lg hover:bg-primary/20 transition"
              >
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
              </button>
            </motion.div>
          ))}

          {!showAll && displayCount < filteredPatients.length && (
            <button
              onClick={() => setDisplayCount(prev => prev + 5)}
              className="w-full mt-2 text-center text-sm text-primary hover:underline py-2"
            >
              Show More ({filteredPatients.length - displayCount} more)
            </button>
          )}

          {showAll && hasMore && !loading && (
            <button
              onClick={loadMorePatients}
              className="w-full mt-4 py-3 text-center text-sm text-primary hover:bg-primary/10 rounded-lg transition"
            >
              Load More Patients
            </button>
          )}

          {loading && patients.length > 0 && (
            <div className="flex justify-center py-4">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          )}
        </>
      )}
    </div>
  );
}