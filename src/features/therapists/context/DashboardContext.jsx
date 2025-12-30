import React, { createContext, useContext, useState } from 'react'

const DashboardContext = createContext()

export const useDashboard = () => {
  const context = useContext(DashboardContext)
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider')
  }
  return context
}

export const DashboardProvider = ({ children }) => {
  const [activePage, setActivePage] = useState('home')
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [chartView, setChartView] = useState('weekly') // weekly, monthly, yearly
  const [reportPeriod, setReportPeriod] = useState('weekly')

  return (
    <DashboardContext.Provider
      value={{
        activePage,
        setActivePage,
        selectedPatient,
        setSelectedPatient,
        chartView,
        setChartView,
        reportPeriod,
        setReportPeriod,
      }}
    >
      {children}
    </DashboardContext.Provider>
  )
}

