import React from 'react'
import { visitsToday } from '../model/data/mockData'

function VisitsCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl p-8 md:p-6 flex justify-between items-center
                    gradient-lavender text-white
                    flex-col md:flex-row">
      {/* Left Content */}
      <div className="flex-1 w-full md:w-auto">
        <div className="mb-6 md:mb-6">
          <h3 className="text-lg font-medium opacity-90 mb-2">
            Visits for Today
          </h3>
          <div className="text-5xl md:text-4xl font-bold leading-none">
            {visitsToday.total}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {/* New Patients */}
          <div className="flex justify-between items-center">
            <span className="text-sm opacity-90">New patients:</span>
            <div className="flex items-center gap-3">
              <span className="text-xl font-semibold">{visitsToday.newPatients.count}</span>
              <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-green-200 text-green-600">
                +{visitsToday.newPatients.change}%
              </span>
            </div>
          </div>

          {/* Old Patients */}
          <div className="flex justify-between items-center">
            <span className="text-sm opacity-90">Old patients:</span>
            <div className="flex items-center gap-3">
              <span className="text-xl font-semibold">{visitsToday.oldPatients.count}</span>
              <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-red-200 text-red-600">
                {visitsToday.oldPatients.change}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Illustration */}
      <div className="flex items-center justify-center opacity-30 w-32 h-32 md:w-28 md:h-28 mt-6 md:mt-0">
        <div className="text-6xl md:text-5xl">👨‍⚕️</div>
      </div>
    </div>
  )
}

export default VisitsCard
