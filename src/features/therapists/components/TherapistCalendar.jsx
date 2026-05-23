// import React, { useState, useRef } from 'react'
// import { createPortal } from 'react-dom'
// import { motion } from 'framer-motion'
// import { format, addDays, subDays, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, parseISO } from 'date-fns'
// import { appointments, doctorInfo } from '../model/data/mockData'
// import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'

// const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// function TherapistCalendar() {
//   const [currentDate, setCurrentDate] = useState(new Date())
//   const [hoveredDate, setHoveredDate] = useState(null)
//   const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0, above: false })
//   const [tooltipData, setTooltipData] = useState([])
//   const gridRef = useRef(null)

//   const monthStart = startOfMonth(currentDate)
//   const monthEnd = endOfMonth(currentDate)
//   const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

//   const getAppointmentsForDate = (date) =>
//     appointments.filter((apt) => isSameDay(parseISO(apt.date), date))

//   const getAppointmentDots = (date) => {
//     const dateAppointments = getAppointmentsForDate(date)
//     return {
//       completed: dateAppointments.filter((a) => a.status === 'completed').length,
//       scheduled: dateAppointments.filter((a) => a.status === 'scheduled').length,
//       cancelled: dateAppointments.filter((a) => a.status === 'cancelled').length,
//     }
//   }

//   const canNavigateBack = () => subDays(monthStart, 1) >= doctorInfo.joinDate
//   const handlePrevMonth = () => canNavigateBack() && setCurrentDate(subDays(monthStart, 1))
//   const handleNextMonth = () => setCurrentDate(addDays(monthEnd, 1))

//   const handleMouseEnter = (day, e) => {
//     const dayAppointments = getAppointmentsForDate(day)
//     if (!dayAppointments.length) return

//     const rect = e.currentTarget.getBoundingClientRect()
//     const tooltipHeight = 120 // approx height
//     const spaceAbove = rect.top
//     const spaceBelow = window.innerHeight - rect.bottom

//     setTooltipData(dayAppointments)
//     setTooltipPos({
//       x: rect.left + rect.width / 2,
//       y:
//         spaceBelow > tooltipHeight
//           ? rect.bottom + window.scrollY + 4
//           : rect.top + window.scrollY - tooltipHeight - 4,
//       above: spaceBelow <= tooltipHeight,
//     })
//     setHoveredDate(day)
//   }

//   const handleMouseLeave = () => {
//     setHoveredDate(null)
//     setTooltipData([])
//   }

//   return (
//     <div className="w-full max-w-3xl mx-auto bg-white dark:bg-[#1C1C2E] rounded-2xl p-4 sm:p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-4 sm:mb-6">
//         <button
//           onClick={handlePrevMonth}
//           disabled={!canNavigateBack()}
//           className="w-10 h-10 border-2 border-accent dark:border-gray-700 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-primary hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
//         >
//           <IoIosArrowBack size={24} />
//         </button>
//         <h3 className="text-lg sm:text-xl font-semibold text-primary">
//           {format(currentDate, 'MMMM yyyy')}
//         </h3>
//         <button
//           onClick={handleNextMonth}
//           className="w-10 h-10 border-2 border-accent dark:border-gray-700 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-primary hover:text-white transition-all"
//         >
//           <IoIosArrowForward size={24} />
//         </button>
//       </div>

//       {/* Weekday header */}
//       <div className="grid grid-cols-7 text-center font-semibold text-primary dark:text-gray-400 mb-2">
//         {weekDays.map((day) => (
//           <div key={day} className="text-xs sm:text-sm">{day}</div>
//         ))}
//       </div>

//       {/* Days grid */}
//       <div
//         ref={gridRef}
//         className="grid grid-cols-7 gap-2 sm:gap-3"
//       >
//         {/* Empty cells for alignment */}
//         {Array.from({ length: monthStart.getDay() }).map((_, idx) => (
//           <div key={`empty-${idx}`} />
//         ))}

//         {days.map((day, idx) => {
//           const dots = getAppointmentDots(day)
//           const isToday = isSameDay(day, new Date())

//           const totalRows = Math.ceil((days.length + monthStart.getDay()) / 7)
//           const rowIndex = Math.floor((idx + monthStart.getDay()) / 7)
//           const isTopHalf = rowIndex < totalRows / 2

//           return (
//             <motion.div
//               key={day.toISOString()}
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: idx * 0.02 }}
//               onMouseEnter={(e) => handleMouseEnter(day, e)}
//               onMouseLeave={handleMouseLeave}
//               className={`relative flex flex-col items-center justify-center aspect-square cursor-pointer
//                 rounded-full bg-gray-100 dark:bg-gray-800
//                 border-2 ${isToday ? 'bg-primary text-white border-primary' : 'border-transparent'}
//                 hover:bg-accent dark:hover:bg-gray-700 hover:border-primary hover:text-black
//                 transition-all`}
//             >
//               <div className="flex items-center justify-center w-full h-full font-semibold text-sm sm:text-base">
//                 {format(day, 'd')}
//               </div>

//               {/* Appointment dots */}
//               <div className={`flex flex-wrap justify-center gap-1 absolute ${isTopHalf ? 'bottom-1' : 'top-1'}`}>
//                 {dots.completed > 0 && <span className="w-2 h-2 rounded-full bg-purple-600" title={`${dots.completed} completed`} />}
//                 {dots.scheduled > 0 && <span className="w-2 h-2 rounded-full bg-purple-400" title={`${dots.scheduled} scheduled`} />}
//                 {dots.cancelled > 0 && <span className="w-2 h-2 rounded-full bg-red-500" title={`${dots.cancelled} cancelled`} />}
//               </div>
//             </motion.div>
//           )
//         })}
//       </div>

//       {/* Tooltip using createPortal */}
//       {hoveredDate && tooltipData.length > 0 &&
//         createPortal(
//           <div
//             style={{
//               position: 'absolute',
//               top: tooltipPos.y,
//               left: tooltipPos.x,
//               transform: 'translateX(-50%)',
//               zIndex: 9999,
//             }}
//             className={`min-w-[180px] bg-purple-700 text-white rounded-lg p-3 shadow-lg text-xs`}
//           >
//             <div className="font-semibold border-b border-white/30 pb-1 mb-1">
//               {format(hoveredDate, 'EEEE, MMMM d')}
//             </div>
//             {tooltipData.map((apt, idx) => (
//               <div key={idx} className={`flex justify-between ${apt.status === 'completed' ? 'text-green-400' : apt.status === 'scheduled' ? 'text-blue-300' : 'text-red-400'} py-0.5`}>
//                 <span className="font-medium">{apt.time}</span>
//                 <span className="capitalize opacity-90">{apt.status}</span>
//               </div>
//             ))}
//           </div>,
//           document.body
//         )
//       }
//     </div>
//   )
// }

// export default TherapistCalendar



// import React, { useState, useRef, useEffect } from 'react'
// import { createPortal } from 'react-dom'
// import { motion } from 'framer-motion'
// import { format, addDays, subDays, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, parseISO } from 'date-fns'
// import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
// import { DashboardController } from '../controller/dashboardController'

// const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// function TherapistCalendar() {
//   const [currentDate, setCurrentDate] = useState(new Date())
//   const [hoveredDate, setHoveredDate] = useState(null)
//   const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0, above: false })
//   const [tooltipData, setTooltipData] = useState([])
//   const [appointments, setAppointments] = useState([])
//   const [loading, setLoading] = useState(true)
//   const gridRef = useRef(null)

//   useEffect(() => {
//     fetchAppointments()
//   }, [currentDate])

//   const fetchAppointments = async () => {
//     setLoading(true)
//     try {
//       // Fetch appointments for the current month
//       // You'll need to add this endpoint to your backend
//       const response = await DashboardController.getAppointmentsByMonth(
//         format(currentDate, 'yyyy-MM')
//       )
//       setAppointments(response || [])
//     } catch (error) {
//       console.error('Failed to fetch appointments:', error)
//       setAppointments([])
//     } finally {
//       setLoading(false)
//     }
//   }

//   const monthStart = startOfMonth(currentDate)
//   const monthEnd = endOfMonth(currentDate)
//   const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

//   const getAppointmentsForDate = (date) =>
//     appointments.filter((apt) => isSameDay(parseISO(apt.date), date))

//   const getAppointmentDots = (date) => {
//     const dateAppointments = getAppointmentsForDate(date)
//     return {
//       completed: dateAppointments.filter((a) => a.status === 'completed').length,
//       scheduled: dateAppointments.filter((a) => a.status === 'scheduled').length,
//       cancelled: dateAppointments.filter((a) => a.status === 'cancelled').length,
//     }
//   }

//   const handlePrevMonth = () => setCurrentDate(subDays(monthStart, 1))
//   const handleNextMonth = () => setCurrentDate(addDays(monthEnd, 1))

//   const handleMouseEnter = (day, e) => {
//     const dayAppointments = getAppointmentsForDate(day)
//     if (!dayAppointments.length) return

//     const rect = e.currentTarget.getBoundingClientRect()
//     const tooltipHeight = 120
//     const spaceAbove = rect.top
//     const spaceBelow = window.innerHeight - rect.bottom

//     setTooltipData(dayAppointments)
//     setTooltipPos({
//       x: rect.left + rect.width / 2,
//       y: spaceBelow > tooltipHeight
//         ? rect.bottom + window.scrollY + 4
//         : rect.top + window.scrollY - tooltipHeight - 4,
//       above: spaceBelow <= tooltipHeight,
//     })
//     setHoveredDate(day)
//   }

//   const handleMouseLeave = () => {
//     setHoveredDate(null)
//     setTooltipData([])
//   }

//   if (loading) {
//     return (
//       <div className="w-full max-w-3xl mx-auto bg-white dark:bg-[#1C1C2E] rounded-2xl p-4 sm:p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
//         <div className="animate-pulse">
//           <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
//           <div className="grid grid-cols-7 gap-2">
//             {[...Array(35)].map((_, i) => (
//               <div key={i} className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-full"></div>
//             ))}
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="w-full max-w-3xl mx-auto bg-white dark:bg-[#1C1C2E] rounded-2xl p-4 sm:p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-4 sm:mb-6">
//         <button
//           onClick={handlePrevMonth}
//           className="w-10 h-10 border-2 border-accent dark:border-gray-700 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-primary hover:text-white transition-all"
//         >
//           <IoIosArrowBack size={24} />
//         </button>
//         <h3 className="text-lg sm:text-xl font-semibold text-primary">
//           {format(currentDate, 'MMMM yyyy')}
//         </h3>
//         <button
//           onClick={handleNextMonth}
//           className="w-10 h-10 border-2 border-accent dark:border-gray-700 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-primary hover:text-white transition-all"
//         >
//           <IoIosArrowForward size={24} />
//         </button>
//       </div>

//       {/* Weekday header */}
//       <div className="grid grid-cols-7 text-center font-semibold text-primary dark:text-gray-400 mb-2">
//         {weekDays.map((day) => (
//           <div key={day} className="text-xs sm:text-sm">{day}</div>
//         ))}
//       </div>

//       {/* Days grid */}
//       <div ref={gridRef} className="grid grid-cols-7 gap-2 sm:gap-3">
//         {Array.from({ length: monthStart.getDay() }).map((_, idx) => (
//           <div key={`empty-${idx}`} />
//         ))}

//         {days.map((day, idx) => {
//           const dots = getAppointmentDots(day)
//           const isToday = isSameDay(day, new Date())
//           const totalRows = Math.ceil((days.length + monthStart.getDay()) / 7)
//           const rowIndex = Math.floor((idx + monthStart.getDay()) / 7)
//           const isTopHalf = rowIndex < totalRows / 2

//           return (
//             <motion.div
//               key={day.toISOString()}
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: idx * 0.02 }}
//               onMouseEnter={(e) => handleMouseEnter(day, e)}
//               onMouseLeave={handleMouseLeave}
//               className={`relative flex flex-col items-center justify-center aspect-square cursor-pointer
//                 rounded-full bg-gray-100 dark:bg-gray-800
//                 border-2 ${isToday ? 'bg-primary text-white border-primary' : 'border-transparent'}
//                 hover:bg-accent dark:hover:bg-gray-700 hover:border-primary hover:text-black
//                 transition-all`}
//             >
//               <div className="flex items-center justify-center w-full h-full font-semibold text-sm sm:text-base">
//                 {format(day, 'd')}
//               </div>

//               {/* Appointment dots */}
//               <div className={`flex flex-wrap justify-center gap-1 absolute ${isTopHalf ? 'bottom-1' : 'top-1'}`}>
//                 {dots.completed > 0 && (
//                   <span className="w-2 h-2 rounded-full bg-purple-600" title={`${dots.completed} completed`} />
//                 )}
//                 {dots.scheduled > 0 && (
//                   <span className="w-2 h-2 rounded-full bg-purple-400" title={`${dots.scheduled} scheduled`} />
//                 )}
//                 {dots.cancelled > 0 && (
//                   <span className="w-2 h-2 rounded-full bg-red-500" title={`${dots.cancelled} cancelled`} />
//                 )}
//               </div>
//             </motion.div>
//           )
//         })}
//       </div>

//       {/* Tooltip */}
//       {hoveredDate && tooltipData.length > 0 && createPortal(
//         <div
//           style={{
//             position: 'absolute',
//             top: tooltipPos.y,
//             left: tooltipPos.x,
//             transform: 'translateX(-50%)',
//             zIndex: 9999,
//           }}
//           className="min-w-[180px] bg-purple-700 text-white rounded-lg p-3 shadow-lg text-xs"
//         >
//           <div className="font-semibold border-b border-white/30 pb-1 mb-1">
//             {format(hoveredDate, 'EEEE, MMMM d')}
//           </div>
//           {tooltipData.map((apt, idx) => (
//             <div key={idx} className={`flex justify-between py-0.5
//               ${apt.status === 'completed' ? 'text-green-400' : 
//                 apt.status === 'scheduled' ? 'text-blue-300' : 'text-red-400'}`}>
//               <span className="font-medium">{apt.time}</span>
//               <span className="capitalize opacity-90">{apt.status}</span>
//             </div>
//           ))}
//         </div>,
//         document.body
//       )}
//     </div>
//   )
// }

// export default TherapistCalendar




import React, { useState, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday } from 'date-fns'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
import { useCalendar } from '../context/CalendarContext'

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function TherapistCalendar() {
  // This useCalendar call is now safe because CalendarProvider wraps this component
  const {
    currentDate,
    monthlyData,
    loading,
    refreshing,
    fetchAppointmentsForDate,
    goToPrevMonth,
    goToNextMonth,
  } = useCalendar()

  const [hoveredDate, setHoveredDate] = useState(null)
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 })
  const [tooltipData, setTooltipData] = useState([])
  const [selectedDayAppointments, setSelectedDayAppointments] = useState([])
  const [showModal, setShowModal] = useState(false)

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const getAppointmentCount = (day) => {
    return monthlyData?.getCountForDay(day.getDate()) || 0
  }

  const handleDayClick = async (day) => {
    const appointments = await fetchAppointmentsForDate(day)
    setSelectedDayAppointments(appointments)
    setShowModal(true)
  }

  const handleMouseEnter = async (day, e) => {
    const count = getAppointmentCount(day)
    if (count === 0) return

    const appointments = await fetchAppointmentsForDate(day)
    if (!appointments.length) return

    const rect = e.currentTarget.getBoundingClientRect()
    setTooltipData(appointments)
    setTooltipPos({
      x: rect.left + rect.width / 2,
      y: rect.top - 10,
    })
    setHoveredDate(day)
  }

  const handleMouseLeave = () => {
    setHoveredDate(null)
    setTooltipData([])
  }

  if (loading) {
    return (
      <div className="w-full max-w-3xl mx-auto bg-card rounded-2xl p-4 sm:p-6 shadow-soft">
        <div className="animate-pulse">
          <div className="h-10 bg-muted rounded mb-4"></div>
          <div className="grid grid-cols-7 gap-2">
            {[...Array(35)].map((_, i) => (
              <div key={i} className="aspect-square bg-muted rounded-full"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`w-full max-w-3xl mx-auto bg-card rounded-2xl p-4 sm:p-6 shadow-soft transition-opacity duration-200 ${refreshing ? 'opacity-50' : ''}`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-4 sm:mb-6">
        <button
          onClick={goToPrevMonth}
          className="w-10 h-10 border-2 border-border rounded-xl flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all"
        >
          <IoIosArrowBack size={24} />
        </button>
        <h3 className="text-lg sm:text-xl font-semibold text-primary">
          {format(currentDate, 'MMMM yyyy')}
        </h3>
        <button
          onClick={goToNextMonth}
          className="w-10 h-10 border-2 border-border rounded-xl flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all"
        >
          <IoIosArrowForward size={24} />
        </button>
      </div>

      {/* Weekday header */}
      <div className="grid grid-cols-7 text-center font-semibold text-primary mb-2">
        {weekDays.map((day) => (
          <div key={day} className="text-xs sm:text-sm">{day}</div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-2 sm:gap-3">
        {Array.from({ length: monthStart.getDay() }).map((_, idx) => (
          <div key={`empty-${idx}`} />
        ))}

        {days.map((day, idx) => {
          const appointmentCount = getAppointmentCount(day)
          const isCurrentDay = isToday(day)

          return (
            <motion.div
              key={day.toISOString()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.02 }}
              onClick={() => handleDayClick(day)}
              onMouseEnter={(e) => handleMouseEnter(day, e)}
              onMouseLeave={handleMouseLeave}
              className={`relative flex flex-col items-center justify-center aspect-square cursor-pointer
                rounded-full bg-secondary
                border-2 transition-all hover:bg-primary/10 hover:border-primary
                ${isCurrentDay ? 'bg-primary text-white border-primary' : 'border-transparent'}
                ${appointmentCount > 0 ? 'ring-2 ring-primary/30' : ''}
              `}
            >
              <div className="flex items-center justify-center w-full h-full font-semibold text-sm sm:text-base">
                {format(day, 'd')}
              </div>

              {/* Appointment dot indicator */}
              {appointmentCount > 0 && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
                  <div className={`w-2 h-2 rounded-full bg-primary`} />
                </div>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Tooltip */}
      {hoveredDate && tooltipData.length > 0 && createPortal(
        <div
          style={{
            position: 'fixed',
            top: tooltipPos.y - 80,
            left: tooltipPos.x,
            transform: 'translateX(-50%)',
            zIndex: 9999,
          }}
          className="min-w-[200px] bg-gray-900 text-white rounded-lg p-3 shadow-lg text-xs"
        >
          <div className="font-semibold border-b border-gray-700 pb-1 mb-1">
            {format(hoveredDate, 'EEEE, MMMM d')}
          </div>
          {tooltipData.slice(0, 3).map((apt, idx) => (
            <div key={idx} className="flex justify-between py-1">
              <span className="font-medium">{apt.getTimeRange()}</span>
              <span className="capitalize opacity-80">{apt.status}</span>
            </div>
          ))}
          {tooltipData.length > 3 && (
            <div className="text-center text-primary text-xs pt-1">
              +{tooltipData.length - 3} more
            </div>
          )}
        </div>,
        document.body
      )}

      {/* Modal for day appointments */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowModal(false)}>
          <div className="bg-card rounded-2xl p-6 max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-foreground mb-4">
              Appointments
            </h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {selectedDayAppointments.map((apt) => (
                <div key={apt.id} className="p-3 bg-secondary rounded-xl">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-foreground">{apt.clientName}</p>
                      <p className="text-sm text-muted-foreground">{apt.getTimeRange()}</p>
                      {apt.issuesPreview && (
                        <p className="text-xs text-muted-foreground mt-1">{apt.issuesPreview}</p>
                      )}
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full capitalize ${apt.getStatusColor()}`}>
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowModal(false)}
              className="mt-4 w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary-dark transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default TherapistCalendar