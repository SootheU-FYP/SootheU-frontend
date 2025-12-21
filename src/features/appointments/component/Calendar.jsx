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

  const isDateUnavailable = (day) => unavailableDates.some((d) => isSameDay(day, new Date(d)));

  return (
    <div className="bg-[#eef5ff] rounded-2xl p-5 shadow-inner overflow-hidden">
      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => {
            setDirection('prev');
            setViewMonth((prev) => subMonths(prev, 1));
          }}
          className="text-[#310b5a] hover:scale-110 transition"
        >
          <IoIosArrowBack size={18} />
        </button>

        <div className="font-semibold text-[#310b5a]">{format(viewMonth, 'MMMM yyyy')}</div>

        <button
          onClick={() => {
            setDirection('next');
            setViewMonth((prev) => addMonths(prev, 1));
          }}
          className="text-[#310b5a] hover:scale-110 transition"
        >
          <IoIosArrowForward size={18} />
        </button>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 text-xs text-center text-gray-500 mb-2">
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
                ${selected ? 'bg-[#793eab] text-white scale-105 shadow-md' : ''}
                ${
                  disabled
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'hover:bg-[#e0d4ec] hover:scale-105'
                }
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
