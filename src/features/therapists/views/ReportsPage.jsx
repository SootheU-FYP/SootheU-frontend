import React, { useState } from 'react'
import { motion } from 'framer-motion';
import RevenueChart from '../components/RevenueChart'
import PatientIntakeChart from '../components/PatientIntakeChart'
import PageLayout from '../../../components/PageLayout';
function ReportsPage() {
  const [period, setPeriod] = useState('weekly')

  return (
    <PageLayout title="Reports & Analytics">

      {/* ===== Header ===== */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-end">
        <div className="flex items-center gap-3">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="
              cursor-pointer rounded-xl border-2 border-border
              bg-card px-5 py-3 text-sm font-medium text-primary
              transition-all duration-300
              focus:border-primary focus:outline-none
            "
          >
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>
      </div>

      {/* ===== Grid ===== */}
      <div className="grid grid-cols-1 gap-6">

        {/* Revenue */}
        <div className="rounded-2xl bg-card p-6 shadow-soft">
          <h3 className="mb-6 text-xl font-semibold ">
            Revenue Chart
          </h3>
          <RevenueChart view={period} onViewChange={setPeriod} simplified={false} />
        </div>

        {/* Patient Intake */}
        <div className="rounded-2xl bg-card p-6 shadow-soft">
          <h3 className="mb-6 text-xl font-semibold">
            Patient Intake
          </h3>
          <PatientIntakeChart period={period} />
        </div>
      </div>
    </PageLayout>
  )
}

export default ReportsPage
