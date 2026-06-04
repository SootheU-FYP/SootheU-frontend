// export default TherapistCalendar;
import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday } from 'date-fns';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { useCalendar } from '../context/CalendarContext';

const WEEK_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Status → dot colour (Google-calendar-style)
const STATUS_DOT = {
  scheduled:  'bg-blue-500',
  completed:  'bg-green-500',
  cancelled:  'bg-red-500',
  no_show:    'bg-gray-400',
  expired:    'bg-amber-500',
};

// Derive the "dominant" dot colour for a day from its appointment list
function dominantDot(appointments) {
  // Priority order if mixed statuses
  const order = ['cancelled', 'no_show', 'scheduled', 'completed', 'expired'];
  for (const s of order) {
    if (appointments.some((a) => a.status?.toLowerCase() === s)) {
      return STATUS_DOT[s] || 'bg-primary';
    }
  }
  return 'bg-primary';
}

function TherapistCalendar() {
  const {
    currentDate,
    monthlyData,
    loading,
    refreshing,
    fetchAppointmentsForDate,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
  } = useCalendar();

  const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, items: [], date: null });
  const [modal, setModal] = useState({ open: false, date: '', items: [] });

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getCount = (day) => monthlyData?.getCountForDay(day.getDate()) || 0;

  const handleMouseEnter = async (day, e) => {
    if (!getCount(day)) return;
    const apts = await fetchAppointmentsForDate(day);
    if (!apts.length) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      visible: true,
      x: rect.left + rect.width / 2,
      y: rect.bottom + window.scrollY + 8,
      items: apts,
      date: format(day, 'EEE, MMM d'),
    });
  };

  const handleMouseLeave = () => setTooltip((t) => ({ ...t, visible: false }));

  const handleDayClick = async (day) => {
    const apts = await fetchAppointmentsForDate(day);
    setModal({ open: true, date: format(day, 'MMMM d, yyyy'), items: apts });
  };

  if (loading && !monthlyData) {
    return (
      <div className="w-full max-w-3xl mx-auto bg-card rounded-2xl p-6 border border-border">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded" />
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 35 }).map((_, i) => (
              <div key={i} className="aspect-square bg-muted rounded-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        className={`w-full max-w-3xl mx-auto bg-card rounded-2xl p-4 sm:p-6 border border-border shadow-soft
          transition-opacity duration-200 ${refreshing ? 'opacity-60' : ''}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <button
            type="button"
            onClick={goToPrevMonth}
            className="w-10 h-10 border-2 border-border rounded-xl flex items-center justify-center
              text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <IoIosArrowBack size={22} />
          </button>
          <div className="text-center">
            <h3 className="text-lg font-semibold text-primary">
              {format(currentDate, 'MMMM yyyy')}
            </h3>
            <button
              type="button"
              onClick={goToToday}
              className="text-xs text-primary hover:underline"
            >
              Today
            </button>
          </div>
          <button
            type="button"
            onClick={goToNextMonth}
            className="w-10 h-10 border-2 border-border rounded-xl flex items-center justify-center
              text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <IoIosArrowForward size={22} />
          </button>
        </div>

        {/* Legend ill add it later -> dont remove*/}
        {/* <div className="flex flex-wrap gap-3 mb-4 text-xs text-muted-foreground">
          {Object.entries(STATUS_DOT).map(([status, cls]) => (
            <span key={status} className="flex items-center gap-1.5 capitalize">
              <span className={`w-2.5 h-2.5 rounded-full ${cls}`} />
              {status.replace('_', ' ')}
            </span>
          ))}
        </div> */}

        {/* Weekday labels */}
        <div className="grid grid-cols-7 text-center font-semibold text-primary mb-2">
          {WEEK_DAYS.map((d) => (
            <div key={d} className="text-xs sm:text-sm">{d}</div>
          ))}
        </div>

        {/* Day grid */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {Array.from({ length: monthStart.getDay() }).map((_, i) => (
            <div key={`e${i}`} />
          ))}
          {days.map((day, idx) => {
            const count = getCount(day);
            const today = isToday(day);
            return (
              <motion.button
                type="button"
                key={day.toISOString()}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.012 }}
                onClick={() => handleDayClick(day)}
                onMouseEnter={(e) => handleMouseEnter(day, e)}
                onMouseLeave={handleMouseLeave}
                className={`relative flex flex-col items-center justify-center aspect-square rounded-full
                  text-sm font-semibold transition-all
                  ${today
                    ? 'bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2'
                    : 'bg-secondary hover:bg-primary/10'
                  }
                  ${count > 0 && !today ? 'ring-1 ring-primary/20' : ''}`}
              >
                {format(day, 'd')}
                {/* Coloured status dot — positioned below the number */}
                {count > 0 && (
                  <DayDotPreview day={day} fetchFn={fetchAppointmentsForDate} today={today} />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Hover tooltip */}
      {tooltip.visible &&
        createPortal(
          <div
            style={{
              position: 'absolute',
              top: tooltip.y,
              left: tooltip.x,
              transform: 'translateX(-50%)',
              zIndex: 9999,
            }}
            className="min-w-[210px] bg-card border border-border rounded-xl p-3 shadow-xl text-xs pointer-events-none"
          >
            <p className="font-semibold text-foreground border-b border-border pb-1.5 mb-1.5">
              {tooltip.date}
            </p>
            {tooltip.items.slice(0, 4).map((apt) => (
              <div key={apt.id} className="flex items-center justify-between py-1 gap-2">
                <span className="text-muted-foreground truncate">{apt.clientName}</span>
                <span className="flex items-center gap-1 shrink-0">
                  <span
                    className={`w-2 h-2 rounded-full ${STATUS_DOT[apt.status?.toLowerCase()] || 'bg-primary'}`}
                  />
                  <span className="capitalize text-muted-foreground">
                    {apt.status?.toLowerCase().replace('_', ' ')}
                  </span>
                </span>
              </div>
            ))}
            {tooltip.items.length > 4 && (
              <p className="text-primary text-center pt-1">+{tooltip.items.length - 4} more</p>
            )}
          </div>,
          document.body
        )}

      {/* Click modal */}
      {modal.open && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setModal((m) => ({ ...m, open: false }))}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-2xl p-6 max-w-md w-full max-h-[80vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-foreground mb-4">
              Appointments — {modal.date}
            </h3>
            <div className="space-y-3 overflow-y-auto flex-1 pr-1">
              {modal.items.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No appointments this day</p>
              ) : (
                modal.items.map((apt) => (
                  <div
                    key={apt.id}
                    className="p-3 bg-secondary rounded-xl flex items-start justify-between gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-foreground truncate">{apt.clientName}</p>
                      <p className="text-sm text-muted-foreground">{apt.getTimeRange()}</p>
                      {apt.issuesPreview && (
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {apt.issuesPreview}
                        </p>
                      )}
                    </div>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize shrink-0
                        ${apt.getStatusColor()}`}
                    >
                      {apt.status?.toLowerCase().replace('_', ' ')}
                    </span>
                  </div>
                ))
              )}
            </div>
            <button
              type="button"
              onClick={() => setModal((m) => ({ ...m, open: false }))}
              className="mt-4 w-full py-2.5 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition font-medium"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </>
  );
}

// Small helper that lazily fetches the appointments for a day to pick the right dot colour
function DayDotPreview({ day, fetchFn, today }) {
  const [dotClass, setDotClass] = useState('bg-primary');

  React.useEffect(() => {
    let cancelled = false;
    fetchFn(day).then((apts) => {
      if (!cancelled && apts.length) setDotClass(dominantDot(apts));
    }).catch(() => {});
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [day.toISOString()]);

  return (
    <span
      className={`absolute bottom-0.5 w-2 h-2 rounded-full border border-card ${dotClass}`}
    />
  );
}

export default TherapistCalendar;