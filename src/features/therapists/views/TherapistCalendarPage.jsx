import React from 'react';
import { motion } from 'framer-motion';
import PageLayout from '../../../components/PageLayout';
import TherapistCalendar from '../components/TherapistCalendar';
import { CalendarProvider } from '../context/CalendarContext';

function TherapistCalendarPage() {
  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
      className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
          My <span className="text-primary">Calendar</span>
        </h1>
        <p className="text-muted-foreground">View and manage your appointments</p>
      </motion.div>

      <CalendarProvider>
        <TherapistCalendar />
      </CalendarProvider>
        
      
    </PageLayout>
  );
}

export default TherapistCalendarPage;


// import React, { useState, useRef } from 'react'
// import { createPortal } from 'react-dom'
// import { motion } from 'framer-motion'
// import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday } from 'date-fns'
// import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
// import { useCalendar } from '../context/CalendarContext'//../../therapist_calendar/context/CalendarContext

// const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// function TherapistCalendarPage() {
//   const {
//     currentDate,
//     monthlyData,
//     selectedDateAppointments,
//     loading,
//     refreshing,
//     fetchAppointmentsForDate,
//     goToPrevMonth,
//     goToNextMonth,
//   } = useCalendar()

//   const [hoveredDate, setHoveredDate] = useState(null)
//   const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0, above: false })
//   const [tooltipData, setTooltipData] = useState([])
//   const [selectedDayAppointments, setSelectedDayAppointments] = useState([])
//   const [showModal, setShowModal] = useState(false)
//   const gridRef = useRef(null)

//   const monthStart = startOfMonth(currentDate)
//   const monthEnd = endOfMonth(currentDate)
//   const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

//   const getAppointmentCount = (day) => {
//     return monthlyData?.getCountForDay(day.getDate()) || 0
//   }

//   const getStatusDotColor = (count) => {
//     if (count === 0) return ''
//     if (count <= 2) return 'bg-green-500'
//     if (count <= 5) return 'bg-yellow-500'
//     return 'bg-red-500'
//   }

//   const handleDayClick = async (day) => {
//     const appointments = await fetchAppointmentsForDate(day)
//     setSelectedDayAppointments(appointments)
//     setShowModal(true)
//   }

//   const handleMouseEnter = async (day, e) => {
//     const count = getAppointmentCount(day)
//     if (count === 0) return

//     const appointments = await fetchAppointmentsForDate(day)
//     if (!appointments.length) return

//     const rect = e.currentTarget.getBoundingClientRect()
//     const tooltipHeight = 150
//     const spaceAbove = rect.top
//     const spaceBelow = window.innerHeight - rect.bottom

//     setTooltipData(appointments)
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
//       <div className="w-full max-w-3xl mx-auto bg-card rounded-2xl p-4 sm:p-6 shadow-soft">
//         <div className="animate-pulse">
//           <div className="h-10 bg-muted rounded mb-4"></div>
//           <div className="grid grid-cols-7 gap-2">
//             {[...Array(35)].map((_, i) => (
//               <div key={i} className="aspect-square bg-muted rounded-full"></div>
//             ))}
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className={`w-full max-w-3xl mx-auto bg-card rounded-2xl p-4 sm:p-6 shadow-soft transition-opacity duration-200 ${refreshing ? 'opacity-50' : ''}`}>
//       {/* Header */}
//       <div className="flex justify-between items-center mb-4 sm:mb-6">
//         <button
//           onClick={goToPrevMonth}
//           className="w-10 h-10 border-2 border-border rounded-xl flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all"
//         >
//           <IoIosArrowBack size={24} />
//         </button>
//         <h3 className="text-lg sm:text-xl font-semibold text-primary">
//           {format(currentDate, 'MMMM yyyy')}
//         </h3>
//         <button
//           onClick={goToNextMonth}
//           className="w-10 h-10 border-2 border-border rounded-xl flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all"
//         >
//           <IoIosArrowForward size={24} />
//         </button>
//       </div>

//       {/* Weekday header */}
//       <div className="grid grid-cols-7 text-center font-semibold text-primary mb-2">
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
//           const appointmentCount = getAppointmentCount(day)
//           const isCurrentDay = isToday(day)

//           return (
//             <motion.div
//               key={day.toISOString()}
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: idx * 0.02 }}
//               onClick={() => handleDayClick(day)}
//               onMouseEnter={(e) => handleMouseEnter(day, e)}
//               onMouseLeave={handleMouseLeave}
//               className={`relative flex flex-col items-center justify-center aspect-square cursor-pointer
//                 rounded-full bg-secondary
//                 border-2 transition-all hover:bg-primary/10 hover:border-primary
//                 ${isCurrentDay ? 'bg-primary text-white border-primary' : 'border-transparent'}
//                 ${appointmentCount > 0 ? 'ring-2 ring-primary/30' : ''}
//               `}
//             >
//               <div className="flex items-center justify-center w-full h-full font-semibold text-sm sm:text-base">
//                 {format(day, 'd')}
//               </div>

//               {/* Appointment dot indicator */}
//               {appointmentCount > 0 && (
//                 <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
//                   <div className={`w-2 h-2 rounded-full ${getStatusDotColor(appointmentCount)}`} />
//                 </div>
//               )}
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
//           className="min-w-[200px] bg-card border border-border rounded-lg p-3 shadow-lg text-xs"
//         >
//           <div className="font-semibold border-b border-border pb-1 mb-1">
//             {format(hoveredDate, 'EEEE, MMMM d')}
//           </div>
//           {tooltipData.slice(0, 3).map((apt, idx) => (
//             <div key={idx} className="flex justify-between py-1 text-muted-foreground">
//               <span className="font-medium">{apt.getTimeRange()}</span>
//               <span className={`capitalize ${apt.getStatusColor()}`}>
//                 {apt.status}
//               </span>
//             </div>
//           ))}
//           {tooltipData.length > 3 && (
//             <div className="text-center text-primary text-xs pt-1">
//               +{tooltipData.length - 3} more
//             </div>
//           )}
//         </div>,
//         document.body
//       )}

//       {/* Modal for day appointments */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowModal(false)}>
//           <div className="bg-card rounded-2xl p-6 max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
//             <h3 className="text-xl font-bold text-foreground mb-4">
//               Appointments for {selectedDayAppointments[0]?.startTime ? format(new Date(selectedDayAppointments[0].startTime), 'MMMM d, yyyy') : ''}
//             </h3>
//             <div className="space-y-3 max-h-96 overflow-y-auto">
//               {selectedDayAppointments.map((apt) => (
//                 <div key={apt.id} className="p-3 bg-secondary rounded-xl">
//                   <div className="flex justify-between items-start">
//                     <div>
//                       <p className="font-semibold text-foreground">{apt.clientName}</p>
//                       <p className="text-sm text-muted-foreground">{apt.getTimeRange()}</p>
//                       {apt.issuesPreview && (
//                         <p className="text-xs text-muted-foreground mt-1">{apt.issuesPreview}</p>
//                       )}
//                     </div>
//                     <span className={`text-xs px-2 py-1 rounded-full capitalize ${apt.getStatusColor()}`}>
//                       {apt.status}
//                     </span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <button
//               onClick={() => setShowModal(false)}
//               className="mt-4 w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary-dark transition"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default TherapistCalendarPage