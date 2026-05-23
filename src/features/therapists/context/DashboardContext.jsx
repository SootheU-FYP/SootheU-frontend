// import React, { createContext, useContext, useState } from 'react'

// const DashboardContext = createContext()

// export const useDashboard = () => {
//   const context = useContext(DashboardContext)
//   if (!context) {
//     throw new Error('useDashboard must be used within DashboardProvider')
//   }
//   return context
// }

// export const DashboardProvider = ({ children }) => {
//   const [activePage, setActivePage] = useState('home')
//   const [selectedPatient, setSelectedPatient] = useState(null)
//   const [chartView, setChartView] = useState('weekly') // weekly, monthly, yearly
//   const [reportPeriod, setReportPeriod] = useState('weekly')

//   return (
//     <DashboardContext.Provider
//       value={{
//         activePage,
//         setActivePage,
//         selectedPatient,
//         setSelectedPatient,
//         chartView,
//         setChartView,
//         reportPeriod,
//         setReportPeriod,
//       }}
//     >
//       {children}
//     </DashboardContext.Provider>
//   )
// }

import React, { createContext, useContext, useState, useEffect } from 'react';
import { DashboardController } from '../controller/dashboardController';

const DashboardContext = createContext();

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }
  return context;
};

export const DashboardProvider = ({ children }) => {
  // ============ UI State (existing) ============
  const [activePage, setActivePage] = useState('home');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [chartView, setChartView] = useState('weekly'); // weekly, monthly, yearly
  const [reportPeriod, setReportPeriod] = useState('weekly');

  // ============ Data State (new) ============
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // ============ Data Fetching Functions ============
  const fetchDashboardData = async (showRefresh = false) => {
    if (showRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    
    setError(null);
    
    try {
      const data = await DashboardController.getDashboardOverview();
      setDashboardData(data);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
      setError(err.response?.data?.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Auto-fetch on mount
  useEffect(() => {
    fetchDashboardData();
    // Refresh every 5 minutes
    const interval = setInterval(() => fetchDashboardData(true), 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // ============ Helper Functions ============
  const refreshDashboard = () => {
    fetchDashboardData(true);
  };

  // Get stats for display
  const getStats = () => dashboardData?.stats || null;
  const getUpcomingAppointments = () => dashboardData?.upcomingToday || [];

  // Value object combining UI and Data states
  const value = {
    // UI State (existing)
    activePage,
    setActivePage,
    selectedPatient,
    setSelectedPatient,
    chartView,
    setChartView,
    reportPeriod,
    setReportPeriod,
    
    // Data State (new)
    dashboardData,
    loading,
    error,
    refreshing,
    
    // Actions
    refreshDashboard,
    getStats,
    getUpcomingAppointments,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};