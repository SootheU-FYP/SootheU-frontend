import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { patients, appointments } from '../model/data/mockData'

export default function PatientList() {
  const navigate = useNavigate()
  const [showAll, setShowAll] = useState(false)

  const today = new Date()
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(today.getDate() - 30)

  // Recent appointments (last 30 days)
  const recentAppointments = appointments.filter(
    (apt) => new Date(apt.date) >= thirtyDaysAgo && new Date(apt.date) < today
  )

  // Upcoming appointments (future)
  const upcomingAppointments = appointments.filter(
    (apt) => new Date(apt.date) >= today
  )

  // Combine and sort by date
  const combinedList = [...upcomingAppointments, ...recentAppointments].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  )

  // Limit number of items shown if showAll is false
  const itemsToShow = showAll ? combinedList : combinedList.slice(0, 2)

  return (
    <div className="bg-white dark:bg-[#1C1C2E] rounded-2xl p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
      <h3 className="text-xl font-semibold mb-5">Patients & Appointments</h3>

      <div className="flex flex-col gap-3">
        {itemsToShow.map((apt) => {
          const patient = patients.find((p) => p.id === apt.patientId)
          if (!patient) return null

          const isUpcoming = new Date(apt.date) >= today

          return (
            <div
              key={apt.id}
              onClick={() => navigate(`/appointments/${apt.id}`)}
              className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer border-2 border-transparent transition-all
                ${isUpcoming
                  ? 'hover:bg-purple-100 dark:hover:bg-gray-700 hover:border-purple-600'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800 hover:border-gray-400'}
              `}
            >
              <div className="w-12 h-12 md:w-12 md:h-12 flex-shrink-0 rounded-xl bg-purple-600 text-white font-semibold text-base flex items-center justify-center">
                {patient.avatar}
              </div>

              <div className="flex-1 min-w-0">
                <div className={`text-base font-semibold mb-1 ${isUpcoming ? 'text-purple-700 dark:text-purple-400' : 'text-gray-700 dark:text-gray-300'}`}>
                  {patient.name}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-300">
                  {apt.reason || patient.visitReason}
                </div>
              </div>

              <div className={`text-sm bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-lg whitespace-nowrap ${isUpcoming ? 'text-gray-500 dark:text-gray-300' : 'text-muted-foreground'}`}>
                {new Date(apt.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>
          )
        })}
      </div>

      {/* Show More / Show Less Button */}
      {combinedList.length > 2 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-3 text-sm text-purple-600 dark:text-purple-400 font-medium hover:underline"
        >
          {showAll ? 'Show Less' : `Show More (${combinedList.length - 2} more)`}
        </button>
      )}
    </div>
  )
}
