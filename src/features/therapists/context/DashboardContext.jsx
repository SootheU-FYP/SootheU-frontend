// import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
// import { DashboardController } from '../controller/dashboardController';
// import { getApiErrorMessage } from '../../../utils/errorHandler';

// const DashboardContext = createContext(null);

// export const useDashboard = () => {
//   const context = useContext(DashboardContext);
//   if (!context) {
//     throw new Error('useDashboard must be used within DashboardProvider');
//   }
//   return context;
// };

// export const DashboardProvider = ({ children }) => {
//   const [activePage, setActivePage] = useState('home');
//   const [selectedPatient, setSelectedPatient] = useState(null);
//   const [chartView, setChartView] = useState('weekly');
//   const [reportPeriod, setReportPeriod] = useState('weekly');

//   const [dashboardData, setDashboardData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [refreshing, setRefreshing] = useState(false);

//   const fetchDashboardData = useCallback(async (showRefresh = false) => {
//     if (showRefresh) setRefreshing(true);
//     else setLoading(true);

//     setError(null);

//     try {
//       const data = await DashboardController.getDashboardOverview();
//       setDashboardData(data);
//     } catch (err) {
//       console.error('Dashboard fetch error:', err);
//       setError(getApiErrorMessage(err, 'Failed to load dashboard data'));
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchDashboardData();
//     const interval = setInterval(() => fetchDashboardData(true), 5 * 60 * 1000);
//     return () => clearInterval(interval);
//   }, [fetchDashboardData]);

//   const refreshDashboard = () => fetchDashboardData(true);

//   const value = {
//     activePage,
//     setActivePage,
//     selectedPatient,
//     setSelectedPatient,
//     chartView,
//     setChartView,
//     reportPeriod,
//     setReportPeriod,
//     dashboardData,
//     loading,
//     error,
//     refreshing,
//     refreshDashboard,
//     getStats: () => dashboardData?.stats || null,
//     getUpcomingAppointments: () => dashboardData?.upcomingToday || [],
//   };

//   return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
// };
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { DashboardController } from '../controller/dashboardController';
import { getApiErrorMessage } from '../../../utils/errorHandler';
import { useAuth } from '../../../context/AuthContext';

const DashboardContext = createContext(null);

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) throw new Error('useDashboard must be used within DashboardProvider');
  return context;
};

export const DashboardProvider = ({ children }) => {
  const { user, isTherapist } = useAuth();

  const [activePage, setActivePage] = useState('home');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [chartView, setChartView] = useState('weekly');
  const [reportPeriod, setReportPeriod] = useState('weekly');

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(false);   // ← false by default, not true
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboardData = useCallback(async (showRefresh = false) => {
    // Guard: never fetch if the logged-in user isn't a therapist
    if (!isTherapist) return;

    if (showRefresh) setRefreshing(true);
    else setLoading(true);

    setError(null);

    try {
      const data = await DashboardController.getDashboardOverview();
      setDashboardData(data);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
      setError(getApiErrorMessage(err, 'Failed to load dashboard data'));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isTherapist]);

  // Only start fetching once we know the user is a therapist
  useEffect(() => {
    if (!isTherapist) {
      setDashboardData(null);
      setLoading(false);
      setError(null);
      return;
    }
    fetchDashboardData();
    const interval = setInterval(() => fetchDashboardData(true), 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [isTherapist, fetchDashboardData]);

  const refreshDashboard = () => fetchDashboardData(true);

  const value = {
    activePage, setActivePage,
    selectedPatient, setSelectedPatient,
    chartView, setChartView,
    reportPeriod, setReportPeriod,
    dashboardData, loading, error, refreshing,
    refreshDashboard,
    getStats: () => dashboardData?.stats || null,
    getUpcomingAppointments: () => dashboardData?.upcomingToday || [],
  };

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
};