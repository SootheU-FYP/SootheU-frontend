// import React from 'react'
// import { visitsToday } from '../model/data/mockData'

// function VisitsCard() {
//   return (
//     <div className="relative overflow-hidden rounded-2xl p-8 md:p-6 flex justify-between items-center
//                     gradient-lavender text-white
//                     flex-col md:flex-row">
//       {/* Left Content */}
//       <div className="flex-1 w-full md:w-auto">
//         <div className="mb-6 md:mb-6">
//           <h3 className="text-lg font-medium opacity-90 mb-2">
//             Visits for Today
//           </h3>
//           <div className="text-5xl md:text-4xl font-bold leading-none">
//             {visitsToday.total}
//           </div>
//         </div>

//         <div className="flex flex-col gap-4">
//           {/* New Patients */}
//           <div className="flex justify-between items-center">
//             <span className="text-sm opacity-90">New patients:</span>
//             <div className="flex items-center gap-3">
//               <span className="text-xl font-semibold">{visitsToday.newPatients.count}</span>
//               <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-green-200 text-green-600">
//                 +{visitsToday.newPatients.change}%
//               </span>
//             </div>
//           </div>

//           {/* Old Patients */}
//           <div className="flex justify-between items-center">
//             <span className="text-sm opacity-90">Old patients:</span>
//             <div className="flex items-center gap-3">
//               <span className="text-xl font-semibold">{visitsToday.oldPatients.count}</span>
//               <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-red-200 text-red-600">
//                 {visitsToday.oldPatients.change}%
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Right Illustration */}
//       <div className="flex items-center justify-center opacity-30 w-32 h-32 md:w-28 md:h-28 mt-6 md:mt-0">
//         <div className="text-6xl md:text-5xl">👨‍⚕️</div>
//       </div>
//     </div>
//   )
// }

// export default VisitsCard


import React from 'react'
import { motion } from 'framer-motion'
import { useDashboard } from '../context/DashboardContext'

function VisitsCard() {
  const { dashboardData, loading, refreshing } = useDashboard()
  const stats = dashboardData?.stats

  if (loading && !dashboardData) {
    return (
      <div className="relative overflow-hidden rounded-2xl p-8 md:p-6 flex justify-between items-center gradient-lavender text-white flex-col md:flex-row">
        <div className="flex-1 w-full md:w-auto">
          <div className="animate-pulse">
            <div className="h-4 bg-white/20 rounded w-32 mb-4"></div>
            <div className="h-12 bg-white/20 rounded w-24 mb-6"></div>
            <div className="space-y-3">
              <div className="h-6 bg-white/20 rounded w-40"></div>
              <div className="h-6 bg-white/20 rounded w-40"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-2xl p-8 md:p-6 flex justify-between items-center gradient-lavender text-white flex-col md:flex-row transition-opacity duration-200 ${refreshing ? 'opacity-50' : ''}`}
    >
      {/* Left Content */}
      <div className="flex-1 w-full md:w-auto">
        <div className="mb-6 md:mb-6">
          <h3 className="text-lg font-medium opacity-90 mb-2">
            Visits for Today
          </h3>
          <div className="text-5xl md:text-4xl font-bold leading-none">
            {stats?.todayTotal || 0}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {/* New Patients */}
          <div className="flex justify-between items-center">
            <span className="text-sm opacity-90">New patients:</span>
            <div className="flex items-center gap-3">
              <span className="text-xl font-semibold">{stats?.newPatientsToday || 0}</span>
              <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-green-200 text-green-700">
                +{stats?.newPatientsToday > 0 ? Math.round((stats.newPatientsToday / (stats.todayTotal || 1)) * 100) : 0}%
              </span>
            </div>
          </div>

          {/* Returning Patients */}
          <div className="flex justify-between items-center">
            <span className="text-sm opacity-90">Returning patients:</span>
            <div className="flex items-center gap-3">
              <span className="text-xl font-semibold">{stats?.returningPatientsToday || 0}</span>
              <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-blue-200 text-blue-700">
                {stats?.returningPatientsToday > 0 ? `${Math.round((stats.returningPatientsToday / (stats.todayTotal || 1)) * 100)}%` : '0%'}
              </span>
            </div>
          </div>

          {/* Completed vs Scheduled */}
          <div className="flex justify-between items-center pt-2 border-t border-white/20">
            <span className="text-sm opacity-90">Completed:</span>
            <span className="text-xl font-semibold">{stats?.completed || 0}</span>
            <span className="text-sm opacity-90">Scheduled:</span>
            <span className="text-xl font-semibold">{stats?.scheduled || 0}</span>
          </div>
        </div>
      </div>

      {/* Right Illustration */}
      <div className="flex items-center justify-center opacity-30 w-32 h-32 md:w-28 md:h-28 mt-6 md:mt-0">
        <div className="text-6xl md:text-5xl">👨‍⚕️</div>
      </div>
    </motion.div>
  )
}

export default VisitsCard