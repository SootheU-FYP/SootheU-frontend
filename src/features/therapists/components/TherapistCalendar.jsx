import React, { useState, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { format, addDays, subDays, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, parseISO } from 'date-fns'
import { appointments, doctorInfo } from '../model/data/mockData'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function TherapistCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [hoveredDate, setHoveredDate] = useState(null)
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0, above: false })
  const [tooltipData, setTooltipData] = useState([])
  const gridRef = useRef(null)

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

  const handleMouseEnter = (day, e) => {
    const dayAppointments = getAppointmentsForDate(day)
    if (!dayAppointments.length) return

    const rect = e.currentTarget.getBoundingClientRect()
    const tooltipHeight = 120 // approx height
    const spaceAbove = rect.top
    const spaceBelow = window.innerHeight - rect.bottom

    setTooltipData(dayAppointments)
    setTooltipPos({
      x: rect.left + rect.width / 2,
      y:
        spaceBelow > tooltipHeight
          ? rect.bottom + window.scrollY + 4
          : rect.top + window.scrollY - tooltipHeight - 4,
      above: spaceBelow <= tooltipHeight,
    })
    setHoveredDate(day)
  }

  const handleMouseLeave = () => {
    setHoveredDate(null)
    setTooltipData([])
  }

  return (
    <div className="w-full max-w-3xl mx-auto bg-white dark:bg-[#1C1C2E] rounded-2xl p-4 sm:p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 sm:mb-6">
        <button
          onClick={handlePrevMonth}
          disabled={!canNavigateBack()}
          className="w-10 h-10 border-2 border-accent dark:border-gray-700 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-primary hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          <IoIosArrowBack size={24} />
        </button>
        <h3 className="text-lg sm:text-xl font-semibold text-primary">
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
      <div className="grid grid-cols-7 text-center font-semibold text-primary dark:text-gray-400 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="text-xs sm:text-sm">{day}</div>
        ))}
      </div>

      {/* Days grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-7 gap-2 sm:gap-3"
      >
        {/* Empty cells for alignment */}
        {Array.from({ length: monthStart.getDay() }).map((_, idx) => (
          <div key={`empty-${idx}`} />
        ))}

        {days.map((day, idx) => {
          const dots = getAppointmentDots(day)
          const isToday = isSameDay(day, new Date())

          const totalRows = Math.ceil((days.length + monthStart.getDay()) / 7)
          const rowIndex = Math.floor((idx + monthStart.getDay()) / 7)
          const isTopHalf = rowIndex < totalRows / 2

          return (
            <motion.div
              key={day.toISOString()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.02 }}
              onMouseEnter={(e) => handleMouseEnter(day, e)}
              onMouseLeave={handleMouseLeave}
              className={`relative flex flex-col items-center justify-center aspect-square cursor-pointer
                rounded-full bg-gray-100 dark:bg-gray-800
                border-2 ${isToday ? 'bg-primary text-white border-primary' : 'border-transparent'}
                hover:bg-accent dark:hover:bg-gray-700 hover:border-primary hover:text-black
                transition-all`}
            >
              <div className="flex items-center justify-center w-full h-full font-semibold text-sm sm:text-base">
                {format(day, 'd')}
              </div>

              {/* Appointment dots */}
              <div className={`flex flex-wrap justify-center gap-1 absolute ${isTopHalf ? 'bottom-1' : 'top-1'}`}>
                {dots.completed > 0 && <span className="w-2 h-2 rounded-full bg-purple-600" title={`${dots.completed} completed`} />}
                {dots.scheduled > 0 && <span className="w-2 h-2 rounded-full bg-purple-400" title={`${dots.scheduled} scheduled`} />}
                {dots.cancelled > 0 && <span className="w-2 h-2 rounded-full bg-red-500" title={`${dots.cancelled} cancelled`} />}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Tooltip using createPortal */}
      {hoveredDate && tooltipData.length > 0 &&
        createPortal(
          <div
            style={{
              position: 'absolute',
              top: tooltipPos.y,
              left: tooltipPos.x,
              transform: 'translateX(-50%)',
              zIndex: 9999,
            }}
            className={`min-w-[180px] bg-purple-700 text-white rounded-lg p-3 shadow-lg text-xs`}
          >
            <div className="font-semibold border-b border-white/30 pb-1 mb-1">
              {format(hoveredDate, 'EEEE, MMMM d')}
            </div>
            {tooltipData.map((apt, idx) => (
              <div key={idx} className={`flex justify-between ${apt.status === 'completed' ? 'text-green-400' : apt.status === 'scheduled' ? 'text-blue-300' : 'text-red-400'} py-0.5`}>
                <span className="font-medium">{apt.time}</span>
                <span className="capitalize opacity-90">{apt.status}</span>
              </div>
            ))}
          </div>,
          document.body
        )
      }
    </div>
  )
}

export default TherapistCalendar
