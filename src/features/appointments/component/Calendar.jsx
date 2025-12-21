import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isSameDay } from 'date-fns';

export default function Calendar({ selectedDate, onSelectDate, unavailableDates = [] }) {
  const daysInMonth = eachDayOfInterval({
    start: startOfMonth(selectedDate),
    end: endOfMonth(selectedDate),
  });

  const startDay = getDay(startOfMonth(selectedDate));

  const isDateUnavailable = (day) => unavailableDates.some((d) => isSameDay(day, new Date(d)));

  return (
    <div className="bg-[#eef5ff] rounded-2xl p-5 shadow-inner">
      <div className="text-center font-semibold text-[#310b5a] mb-4">
        {format(selectedDate, 'MMMM yyyy')}
      </div>

      <div className="grid grid-cols-7 text-xs text-center text-gray-500 mb-2">
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2 text-sm">
        {Array.from({ length: startDay === 0 ? 6 : startDay - 1 }).map((_, i) => (
          <div key={i}></div>
        ))}

        {daysInMonth.map((day) => {
          const disabled = isDateUnavailable(day);
          const selected = isSameDay(day, selectedDate);

          return (
            <button
              key={day}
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
