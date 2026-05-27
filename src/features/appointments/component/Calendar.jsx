import { useState } from 'react';
import '../../../styles/global.css';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  isSameDay,
  addMonths,
  subMonths,
  isBefore,
  startOfDay,
} from 'date-fns';

export default function Calendar({ selectedDate, onSelectDate, unavailableDates = [] }) {
  const [viewMonth, setViewMonth] = useState(startOfMonth(selectedDate));
  const [direction, setDirection] = useState('next');

  const daysInMonth = eachDayOfInterval({
    start: startOfMonth(viewMonth),
    end: endOfMonth(viewMonth),
  });

  const startDay = getDay(startOfMonth(viewMonth));
  const today = startOfDay(new Date());

  const getDateKey = (date) => format(date, 'yyyy-MM-dd');

  const isDateUnavailable = (day) => unavailableDates.includes(getDateKey(day));

  return (
    <div className="bg-primary/10 rounded-2xl p-5 shadow-inner overflow-hidden">
      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => {
            setDirection('prev');
            setViewMonth((prev) => subMonths(prev, 1));
          }}
          className="text-primary hover:scale-110 transition w-10 h-10 border-2 border-accent rounded-xl flex items-center justify-center"
        >
          <IoIosArrowBack size={24} />
        </button>

        <div className="text-primary font-semibold text-xl">{format(viewMonth, 'MMMM yyyy')}</div>

        <button
          onClick={() => {
            setDirection('next');
            setViewMonth((prev) => addMonths(prev, 1));
          }}
          className="text-primary hover:scale-110 transition w-10 h-10 border-2 border-accent rounded-xl flex items-center justify-center"
        >
          <IoIosArrowForward size={24} />
        </button>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 text-xs text-center text-primary mb-2">
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* Dates Grid (Animated) */}
      <div
        key={viewMonth.toISOString()}
        className={`
          grid grid-cols-7 gap-2 text-sm
          transition-all duration-300 ease-out
          ${direction === 'next' ? 'animate-slide-left' : 'animate-slide-right'}
        `}
      >
        {/* Empty cells before month start */}
        {Array.from({ length: startDay === 0 ? 6 : startDay - 1 }).map((_, i) => (
          <div key={i}></div>
        ))}

        {daysInMonth.map((day) => {
          const disabled = isBefore(day, today) || isDateUnavailable(day);
          const selected = isSameDay(day, selectedDate);

          return (
            <button
              key={day.toISOString()}
              disabled={disabled}
              onClick={() => !disabled && onSelectDate(day)}
              className={`
                aspect-square rounded-full flex items-center justify-center
                transition-all
                ${selected ? 'bg-primary text-white scale-105 shadow-md' : ''}
                ${disabled ? 'text-gray-400 cursor-not-allowed' : 'hover:bg-accent hover:scale-105'}
              `}
            >
              {format(day, 'd')}
            </button>
          );
        })}
      </div>
    </div>
  );
}
