// import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
// import { CalendarController } from '../controller/calendarController';

// const CalendarContext = createContext();

// export const useCalendar = () => {
//   const context = useContext(CalendarContext);
//   if (!context) {
//     throw new Error('useCalendar must be used within CalendarProvider');
//   }
//   return context;
// };

// export const CalendarProvider = ({ children }) => {
//   const [currentDate, setCurrentDate] = useState(new Date());
//   const [monthlyData, setMonthlyData] = useState(null);
//   const [selectedDateAppointments, setSelectedDateAppointments] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [refreshing, setRefreshing] = useState(false);

//   const currentYear = currentDate.getFullYear();
//   const currentMonth = currentDate.getMonth() + 1;

//   const fetchMonthlyData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const data = await CalendarController.getMonthlyAggregation(currentYear, currentMonth);
//       setMonthlyData(data);
//     } catch (error) {
//       console.error('Failed to fetch monthly data:', error);
//     } finally {
//       setLoading(false);
//     }
//   }, [currentYear, currentMonth]);

//   const fetchAppointmentsForDate = useCallback(async (date) => {
//     const formattedDate = date.toISOString().split('T')[0];
//     try {
//       const appointments = await CalendarController.getAppointmentsForDate(formattedDate);
//       setSelectedDateAppointments(appointments);
//       return appointments;
//     } catch (error) {
//       console.error('Failed to fetch appointments:', error);
//       return [];
//     }
//   }, []);

//   const refreshCalendar = useCallback(async () => {
//     setRefreshing(true);
//     await fetchMonthlyData();
//     setRefreshing(false);
//   }, [fetchMonthlyData]);

//   useEffect(() => {
//     fetchMonthlyData();
//   }, [fetchMonthlyData]);

//   const goToPrevMonth = () => {
//     setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
//   };

//   const goToNextMonth = () => {
//     setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
//   };

//   const goToToday = () => {
//     setCurrentDate(new Date());
//   };

//   const value = {
//     currentDate,
//     monthlyData,
//     selectedDateAppointments,
//     loading,
//     refreshing,
//     fetchMonthlyData,
//     fetchAppointmentsForDate,
//     refreshCalendar,
//     goToPrevMonth,
//     goToNextMonth,
//     goToToday,
//   };

//   return (
//     <CalendarContext.Provider value={value}>
//       {children}
//     </CalendarContext.Provider>
//   );
// };


import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { CalendarController } from '../controller/calendarController';

const CalendarContext = createContext();

export const useCalendar = () => {
  const context = useContext(CalendarContext);
  if (!context) {
    throw new Error('useCalendar must be used within CalendarProvider');
  }
  return context;
};

export const CalendarProvider = ({ children }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [monthlyData, setMonthlyData] = useState(null);
  const [selectedDateAppointments, setSelectedDateAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1;

  const fetchMonthlyData = useCallback(async () => {
    if (!currentYear || !currentMonth) return;
    
    setLoading(true);
    try {
      const data = await CalendarController.getMonthlyAggregation(currentYear, currentMonth);
      setMonthlyData(data);
    } catch (error) {
      console.error('Failed to fetch monthly data:', error);
      setMonthlyData(null);
    } finally {
      setLoading(false);
    }
  }, [currentYear, currentMonth]);

  const fetchAppointmentsForDate = useCallback(async (date) => {
    const formattedDate = date.toISOString().split('T')[0];
    try {
      const appointments = await CalendarController.getAppointmentsForDate(formattedDate);
      setSelectedDateAppointments(appointments);
      return appointments;
    } catch (error) {
      console.error('Failed to fetch appointments:', error);
      return [];
    }
  }, []);

  const refreshCalendar = useCallback(async () => {
    setRefreshing(true);
    await fetchMonthlyData();
    setRefreshing(false);
  }, [fetchMonthlyData]);

  useEffect(() => {
    fetchMonthlyData();
  }, [fetchMonthlyData]);

  const goToPrevMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const value = {
    currentDate,
    monthlyData,
    selectedDateAppointments,
    loading,
    refreshing,
    fetchMonthlyData,
    fetchAppointmentsForDate,
    refreshCalendar,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
  };

  return (
    <CalendarContext.Provider value={value}>
      {children}
    </CalendarContext.Provider>
  );
};