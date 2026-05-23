// import {React, useState} from 'react'
// import { doctorInfo } from '../model/data/mockData'
// import VisitsCard from '../components/VisitsCard'
// import RevenueChart from '../components/RevenueChart'
// import TherapistCalendar from '../components/TherapistCalendar'
// import PatientList from '../components/PatientList'
// import { useDashboard } from '../context/DashboardContext'
// import PageLayout from '../../../components/PageLayout';
// import { motion } from 'framer-motion';
// import { CalendarProvider } from '../context/CalendarContext'
// function TherapistDashboard() {
//   const { setSelectedPatient } = useDashboard()
//   const [revenueView, setRevenueView] = useState('weekly') // Default view

//   const getGreeting = () => {
//     const hour = new Date().getHours()
//     if (hour < 12) return 'Good Morning'
//     if (hour < 14) return 'Good Noon'
//     if (hour < 17) return 'Good Afternoon'
//     if (hour < 20) return 'Good Evening'
//     return 'Good Night'
//   }

//   return (
//     <PageLayout>
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="mb-6"
//       >
//       {/* Greeting Section */}
//       <div className="mb-8">
//         <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
//           {getGreeting()},{' '}
//           <span className="text-primary">{doctorInfo.name}</span>
//         </h1>
//       </div>
//       </motion.div>

//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.1 }}
//       >
//       {/* Dashboard Grid */}
//       <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-4 xl:gap-6">
//         {/* Left Column */}
//         <div className="flex flex-col gap-6">
//           <VisitsCard />
//           <RevenueChart
//             view={revenueView}
//             onViewChange={(view) => setRevenueView(view)}
//           />
//         </div>

//         {/* Right Column */}
//         <div className="flex flex-col gap-6">
//           <CalendarProvider>
//             <TherapistCalendar />
//           </CalendarProvider>
//           <PatientList onPatientClick={setSelectedPatient} />
//         </div>
//       </div>
//     </motion.div>
//     </PageLayout>
//   )
// }

// export default TherapistDashboard



import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../../context/AuthContext';
import { useDashboard } from '../context/DashboardContext';
import VisitsCard from '../components/VisitsCard';
import RevenueChart from '../components/RevenueChart';
import TherapistCalendar from '../components/TherapistCalendar';
import PageLayout from '../../../components/PageLayout';
import { RefreshCw, AlertCircle } from 'lucide-react';
import { CalendarProvider } from '../context/CalendarContext';

function TherapistDashboard() {
  const { user } = useAuth();
  const { dashboardData, loading, error, refreshDashboard } = useDashboard();
  const [revenueView, setRevenueView] = useState('weekly');

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 14) return 'Good Noon';
    if (hour < 17) return 'Good Afternoon';
    if (hour < 20) return 'Good Evening';
    return 'Good Night';
  };

  const getTherapistName = () => {
    return user?.first_name || user?.name || 'Therapist';
  };

  if (error) {
    return (
      <PageLayout>
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <div className="text-center">
            <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Unable to Load Dashboard</h2>
            <p className="text-muted-foreground mb-4">{error}</p>
            <button
              onClick={refreshDashboard}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary-dark transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      {/* Header with Refresh */}
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
            {getGreeting()}, <span className="text-primary">{getTherapistName()}</span>
          </h1>
          <p className="text-muted-foreground">
            Here's what's happening with your practice today
          </p>
        </motion.div>
        
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={refreshDashboard}
          disabled={loading}
          className="p-2 rounded-lg bg-secondary hover:bg-muted transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
        </motion.button>
      </div>

      {/* Dashboard Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <VisitsCard />
      </motion.div>

      {/* Dashboard Grid - Full width calendar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="grid grid-cols-1 gap-6">
          {/* Revenue Chart */}
          <RevenueChart simplified={true}/>
          //   view={revenueView}
          //   onViewChange={(view) => setRevenueView(view)}
          //
          
          {/* Calendar */}
          <div className="bg-card rounded-xl p-6 border border-border">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-xl font-semibold text-foreground">My Calendar</h2>
            </div>
            <CalendarProvider>
              <TherapistCalendar />
            </CalendarProvider>
          </div>
        </div>
      </motion.div>
    </PageLayout>
  );
}

export default TherapistDashboard;