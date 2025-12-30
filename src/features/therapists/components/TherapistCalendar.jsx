import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { format, addDays, subDays, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, parseISO } from 'date-fns'
import { appointments, doctorInfo } from '../model/data/mockData'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function TherapistCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [hoveredDate, setHoveredDate] = useState(null)
  const scrollRef = useRef(null)

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const getAppointmentsForDate = (date) =>
    appointments.filter((apt) => isSameDay(parseISO(apt.date), date))

  const getAppointmentDots = (date) => {
    const dateAppointments = getAppointmentsForDate(date)
    return {
      completed: dateAppointments.filter((a) => a.status === 'completed').length,
      scheduled: dateAppointments.filter((a) => a.status === 'scheduled').length,
      cancelled: dateAppointments.filter((a) => a.status === 'cancelled').length,
    }
  }

  const canNavigateBack = () => subDays(monthStart, 1) >= doctorInfo.joinDate
  const handlePrevMonth = () => canNavigateBack() && setCurrentDate(subDays(monthStart, 1))
  const handleNextMonth = () => setCurrentDate(addDays(monthEnd, 1))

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
        <h3 className="text-xl font-semibold text-primary">
          {format(currentDate, 'MMMM yyyy')}
        </h3>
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
          const dots = getAppointmentDots(day)
          const dayAppointments = getAppointmentsForDate(day)
          const isToday = isSameDay(day, new Date())

          return (
            <motion.div
              key={day.toISOString()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.02 }}
              onMouseEnter={() => setHoveredDate(day)}
              onMouseLeave={() => setHoveredDate(null)}
              className={`
                relative flex flex-col items-center gap-1 p-2 rounded-full cursor-pointer
                bg-gray-100 dark:bg-gray-800
                border-2 ${isToday ? 'bg-primary text-white border-primary' : 'border-transparent'}
                hover:bg-accent dark:hover:bg-gray-700 hover:border-primary hover:text-black
                transition-all
              `}
            >
              <div className={`w-8 h-8 flex items-center justify-center rounded-full font-semibold text-sm`}>
                {format(day, 'd')}
              </div>

              <div className="flex flex-wrap justify-center gap-1">
                {dots.completed > 0 && <span className="w-2 h-2 rounded-full bg-purple-600" title={`${dots.completed} completed`}></span>}
                {dots.scheduled > 0 && <span className="w-2 h-2 rounded-full bg-purple-400" title={`${dots.scheduled} scheduled`}></span>}
                {dots.cancelled > 0 && <span className="w-2 h-2 rounded-full bg-red-500" title={`${dots.cancelled} cancelled`}></span>}
              </div>

              {/* Tooltip */}
              {hoveredDate && isSameDay(hoveredDate, day) && dayAppointments.length > 0 && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 min-w-[180px] bg-purple-700 text-white rounded-lg p-3 shadow-lg z-50 text-xs">
                  <div className="font-semibold border-b border-white/30 pb-1 mb-1">
                    {format(day, 'EEEE, MMMM d')}
                  </div>
                  {dayAppointments.map((apt, idx) => (
                    <div key={idx} className={`flex justify-between ${apt.status === 'completed' ? 'text-green-400' : apt.status === 'scheduled' ? 'text-blue-300' : 'text-red-400'} py-0.5`}>
                      <span className="font-medium">{apt.time}</span>
                      <span className="capitalize opacity-90">{apt.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default TherapistCalendar
