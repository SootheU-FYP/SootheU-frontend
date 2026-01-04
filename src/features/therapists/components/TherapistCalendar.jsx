import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  format,
  addDays,
  subDays,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  parseISO,
} from 'date-fns';
import { appointments, doctorInfo } from '../model/data/mockData';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { X, Clock, User, Check, XCircle, Calendar } from 'lucide-react';

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function TherapistCalendar({ onDateSelect }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [hoveredDate, setHoveredDate] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const scrollRef = useRef(null);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getAppointmentsForDate = (date) =>
    appointments.filter((apt) => isSameDay(parseISO(apt.date), date));

  const getAppointmentDots = (date) => {
    const dateAppointments = getAppointmentsForDate(date);
    return {
      completed: dateAppointments.filter((a) => a.status === 'completed').length,
      scheduled: dateAppointments.filter((a) => a.status === 'scheduled').length,
      cancelled: dateAppointments.filter((a) => a.status === 'cancelled').length,
    };
  };

  const canNavigateBack = () => subDays(monthStart, 1) >= doctorInfo.joinDate;
  const handlePrevMonth = () => canNavigateBack() && setCurrentDate(subDays(monthStart, 1));
  const handleNextMonth = () => setCurrentDate(addDays(monthEnd, 1));

  const handleDateClick = (day) => {
    setSelectedDate(day);
    const dayAppointments = getAppointmentsForDate(day);
    if (dayAppointments.length > 0) {
      setShowModal(true);
    }
    if (onDateSelect) {
      onDateSelect(day);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedDate(null);
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white dark:bg-[#1C1C2E] rounded-2xl p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={handlePrevMonth}
          disabled={!canNavigateBack()}
          className="w-10 h-10 border-2 border-accent dark:border-gray-700 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-primary hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          <IoIosArrowBack size={24} />
        </button>
        <h3 className="text-xl font-semibold text-primary">{format(currentDate, 'MMMM yyyy')}</h3>
        <button
          onClick={handleNextMonth}
          className="w-10 h-10 border-2 border-accent dark:border-gray-700 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-primary hover:text-white transition-all"
        >
          <IoIosArrowForward size={24} />
        </button>
      </div>

      {/* Weekday header */}
      <div className="grid grid-cols-7 text-center font-semibold  text-primary dark:text-gray-400 mb-2">
        {weekDays.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      {/* Days grid */}
      <div
        ref={scrollRef}
        className="grid grid-cols-7 gap-2 overflow-x-auto scrollbar-thin scrollbar-thumb-purple-300 scrollbar-track-gray-100 dark:scrollbar-thumb-purple-700 dark:scrollbar-track-gray-800"
      >
        {/* Empty cells for alignment */}
        {Array.from({ length: monthStart.getDay() }).map((_, idx) => (
          <div key={`empty-${idx}`} />
        ))}

        {days.map((day, idx) => {
          const dots = getAppointmentDots(day);
          const dayAppointments = getAppointmentsForDate(day);
          const isToday = isSameDay(day, new Date());
          const isSelected = selectedDate && isSameDay(selectedDate, day);

          return (
            <motion.div
              key={day.toISOString()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.02 }}
              onMouseEnter={() => setHoveredDate(day)}
              onMouseLeave={() => setHoveredDate(null)}
              onClick={() => handleDateClick(day)}
              className={`
                relative flex flex-col items-center gap-1 p-2 rounded-full cursor-pointer
                bg-gray-100 dark:bg-gray-800
                border-2 ${isToday ? 'bg-primary text-white border-primary' : isSelected ? 'border-primary bg-primary/20' : 'border-transparent'}
                hover:bg-accent dark:hover:bg-gray-700 hover:border-primary hover:text-black
                transition-all
              `}
            >
              <div
                className={`w-8 h-8 flex items-center justify-center rounded-full font-semibold text-sm`}
              >
                {format(day, 'd')}
              </div>

              <div className="flex flex-wrap justify-center gap-1">
                {dots.completed > 0 && (
                  <span
                    className="w-2 h-2 rounded-full bg-purple-600"
                    title={`${dots.completed} completed`}
                  ></span>
                )}
                {dots.scheduled > 0 && (
                  <span
                    className="w-2 h-2 rounded-full bg-purple-400"
                    title={`${dots.scheduled} scheduled`}
                  ></span>
                )}
                {dots.cancelled > 0 && (
                  <span
                    className="w-2 h-2 rounded-full bg-red-500"
                    title={`${dots.cancelled} cancelled`}
                  ></span>
                )}
              </div>

              {/* Tooltip */}
              {hoveredDate && isSameDay(hoveredDate, day) && dayAppointments.length > 0 && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 min-w-[180px] bg-purple-700 text-white rounded-lg p-3 shadow-lg z-50 text-xs">
                  <div className="font-semibold border-b border-white/30 pb-1 mb-1">
                    {format(day, 'EEEE, MMMM d')}
                  </div>
                  {dayAppointments.map((apt, idx) => (
                    <div
                      key={idx}
                      className={`flex justify-between ${apt.status === 'completed' ? 'text-green-400' : apt.status === 'scheduled' ? 'text-blue-300' : 'text-red-400'} py-0.5`}
                    >
                      <span className="font-medium">{apt.time}</span>
                      <span className="capitalize opacity-90">{apt.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {showModal && selectedDate && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-2xl p-6 max-w-md w-full mx-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-semibold">
                  {format(selectedDate, 'EEEE, MMMM d, yyyy')}
                </h3>
              </div>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {getAppointmentsForDate(selectedDate).map((apt, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border-2 ${
                    apt.status === 'completed'
                      ? 'border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-900/20'
                      : apt.status === 'scheduled'
                        ? 'border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-900/20'
                        : 'border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-900/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">{apt.time}</span>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-lg text-xs font-medium capitalize ${
                        apt.status === 'completed'
                          ? 'bg-green-200 text-green-700 dark:bg-green-800 dark:text-green-300'
                          : apt.status === 'scheduled'
                            ? 'bg-blue-200 text-blue-700 dark:bg-blue-800 dark:text-blue-300'
                            : 'bg-red-200 text-red-700 dark:bg-red-800 dark:text-red-300'
                      }`}
                    >
                      {apt.status}
                    </span>
                  </div>
                  {apt.patientName && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="w-4 h-4" />
                      <span>{apt.patientName}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-border">
              <button
                onClick={closeModal}
                className="w-full py-3 px-4 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default TherapistCalendar;
