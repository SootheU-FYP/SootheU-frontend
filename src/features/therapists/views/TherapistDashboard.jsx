import {React, useState} from 'react'
import { doctorInfo } from '../model/data/mockData'
import VisitsCard from '../components/VisitsCard'
import RevenueChart from '../components/RevenueChart'
import TherapistCalendar from '../components/TherapistCalendar'
import PatientList from '../components/PatientList'
import { useDashboard } from '../context/DashboardContext'
import PageLayout from '../../../components/PageLayout';
import { motion } from 'framer-motion';
function TherapistDashboard() {
  const { setSelectedPatient } = useDashboard()
  const [revenueView, setRevenueView] = useState('weekly') // Default view

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 14) return 'Good Noon'
    if (hour < 17) return 'Good Afternoon'
    if (hour < 20) return 'Good Evening'
    return 'Good Night'
  }

  return (
    <PageLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
      {/* Greeting Section */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
          {getGreeting()},{' '}
          <span className="text-primary">{doctorInfo.name}</span>
        </h1>
      </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-4 xl:gap-6">
        {/* Left Column */}
        <div className="flex flex-col gap-6">
          <VisitsCard />
          <RevenueChart
            view={revenueView}
            onViewChange={(view) => setRevenueView(view)}
          />
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">
          <TherapistCalendar />
          <PatientList onPatientClick={setSelectedPatient} />
        </div>
      </div>
    </motion.div>
    </PageLayout>
  )
}

export default TherapistDashboard
