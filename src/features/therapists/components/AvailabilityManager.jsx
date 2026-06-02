// import React, { useState, useEffect } from 'react';

// const MONTHS = [
//   'January', 'February', 'March', 'April', 'May', 'June',
//   'July', 'August', 'September', 'October', 'November', 'December',
// ];

// const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
// const TIME_PERIODS = ['Morning (8AM-12PM)', 'Afternoon (12PM-5PM)', 'Evening (5PM-9PM)'];
// const SESSION_DURATIONS = ['30', '45', '60', '90'];

// function ToggleChip({ label, active, onClick }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className={`px-3 py-2 rounded-xl border-2 text-sm font-medium transition-all
//         ${active
//           ? 'bg-primary text-primary-foreground border-primary'
//           : 'bg-card border-border text-muted-foreground hover:border-primary/50'}`}
//     >
//       {label}
//     </button>
//   );
// }

// function SlotCard({ slot, isSelected, onToggle }) {
//   return (
//     <button
//       type="button"
//       onClick={onToggle}
//       className={`text-left px-3 py-2 rounded-lg border-2 text-xs transition-all
//         ${isSelected
//           ? 'bg-primary text-primary-foreground border-primary shadow-md'
//           : 'bg-card border-border hover:border-primary/40 hover:shadow-sm'}`}
//     >
//       <div className="font-semibold">{slot.day}</div>
//       <div className="text-muted-foreground">
//         {slot.start} – {slot.end}
//       </div>
//     </button>
//   );
// }

// export default function AvailabilityManager({ watch, setValue, availability }) {
//   const [generatedSlots, setGeneratedSlots] = useState([]);
//   const [selectedCount, setSelectedCount] = useState(0);

//   // Load saved slots when component mounts
//   useEffect(() => {
//     if (availability?.timeSlots?.length > 0) {
//       setGeneratedSlots(availability.timeSlots);
//       setSelectedCount(availability.selectedSlots?.length || 0);
//     }
//   }, [availability?.timeSlots, availability?.selectedSlots]);

//   const toggleMonth = (m) => {
//     const cur = availability.months || [];
//     setValue('availability', {
//       ...availability,
//       months: cur.includes(m) ? cur.filter((x) => x !== m) : [...cur, m],
//       days: [],
//       timeSlots: [],
//       selectedSlots: [],
//     });
//   };

//   const toggleDay = (d) => {
//     const cur = availability.days || [];
//     setValue('availability', {
//       ...availability,
//       days: cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d],
//       timeSlots: [],
//       selectedSlots: [],
//     });
//   };

//   const generateSlots = () => {
//     if (!availability.days?.length || !availability.timePeriod || !availability.sessionDuration) {
//       alert('Please select days, time period, and session duration first');
//       return;
//     }

//     const durationMinutes = parseInt(availability.sessionDuration);
//     const slots = [];
//     const uniqueSlotKeys = new Set(); // Track unique slots to prevent duplicates
    
//     // Parse time period
//     let startHour = 8, endHour = 20;
//     if (availability.timePeriod.includes('Morning')) { 
//       startHour = 8; 
//       endHour = 12; 
//     } else if (availability.timePeriod.includes('Afternoon')) { 
//       startHour = 12; 
//       endHour = 17; 
//     } else if (availability.timePeriod.includes('Evening')) { 
//       startHour = 17; 
//       endHour = 21; 
//     }

//     // Format time from decimal hours
//     const formatTime = (hourDecimal) => {
//       const hour24 = Math.floor(hourDecimal);
//       const minute = Math.round((hourDecimal % 1) * 60);
//       const hour12 = hour24 % 12 || 12;
//       const ampm = hour24 < 12 ? 'AM' : 'PM';
//       return `${hour12}:${minute.toString().padStart(2, '0')} ${ampm}`;
//     };

//     const durationHours = durationMinutes / 60;

//     availability.days.forEach((day) => {
//       let currentHour = startHour;
      
//       while (currentHour + durationHours <= endHour + 0.01) {
//         const startTime = formatTime(currentHour);
//         const endTime = formatTime(currentHour + durationHours);
        
//         // Create a unique key for this slot
//         const slotKey = `${day}-${startTime}-${endTime}`;
        
//         // Only add if we haven't seen this exact slot before
//         if (!uniqueSlotKeys.has(slotKey)) {
//           uniqueSlotKeys.add(slotKey);
//           slots.push({
//             day,
//             start: startTime,
//             end: endTime,
//             startHour: currentHour,
//             duration: durationMinutes,
//             key: slotKey
//           });
//         }
        
//         currentHour += durationHours;
//       }
//     });

//     setGeneratedSlots(slots);
//     setValue('availability', { 
//       ...availability, 
//       timeSlots: slots, 
//       selectedSlots: [] 
//     });
//     setSelectedCount(0);
//   };

//   const toggleSlot = (slotIndex) => {
//     const cur = availability.selectedSlots || [];
//     const isSelected = cur.includes(slotIndex);
//     let newSelectedSlots;
    
//     if (isSelected) {
//       newSelectedSlots = cur.filter(i => i !== slotIndex);
//     } else {
//       newSelectedSlots = [...cur, slotIndex];
//     }
    
//     setSelectedCount(newSelectedSlots.length);
//     setValue('availability', {
//       ...availability,
//       selectedSlots: newSelectedSlots,
//     });
//   };

//   const selectAllSlots = () => {
//     const allIndices = generatedSlots.map((_, idx) => idx);
//     setSelectedCount(allIndices.length);
//     setValue('availability', {
//       ...availability,
//       selectedSlots: allIndices,
//     });
//   };

//   const clearAllSlots = () => {
//     setSelectedCount(0);
//     setValue('availability', {
//       ...availability,
//       selectedSlots: [],
//     });
//   };

//   // Group slots by day for better display
//   const slotsByDay = generatedSlots.reduce((acc, slot, idx) => {
//     if (!acc[slot.day]) {
//       acc[slot.day] = [];
//     }
//     acc[slot.day].push({ ...slot, originalIndex: idx });
//     return acc;
//   }, {});

//   return (
//     <div className="rounded-xl border-2 border-border p-5 space-y-5">
//       <div className="flex items-center justify-between">
//         <h3 className="font-semibold text-foreground">
//           Your Availability <span className="text-xs font-normal text-muted-foreground">(set your working hours)</span>
//         </h3>
//         {generatedSlots.length > 0 && (
//           <div className="flex gap-2">
//             <button
//               type="button"
//               onClick={selectAllSlots}
//               className="text-xs text-primary hover:underline"
//             >
//               Select All
//             </button>
//             <span className="text-xs text-muted-foreground">|</span>
//             <button
//               type="button"
//               onClick={clearAllSlots}
//               className="text-xs text-destructive hover:underline"
//             >
//               Clear All
//             </button>
//           </div>
//         )}
//       </div>

//       {/* Months */}
//       <div>
//         <p className="text-xs font-medium text-muted-foreground mb-2">Select Months</p>
//         <div className="flex flex-wrap gap-2">
//           {MONTHS.map((m) => (
//             <ToggleChip
//               key={m}
//               label={m.slice(0, 3)}
//               active={availability.months?.includes(m)}
//               onClick={() => toggleMonth(m)}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Days */}
//       {availability.months?.length > 0 && (
//         <div>
//           <p className="text-xs font-medium text-muted-foreground mb-2">Select Days of Week</p>
//           <div className="flex flex-wrap gap-2">
//             {WEEK_DAYS.map((d) => (
//               <ToggleChip
//                 key={d}
//                 label={d.slice(0, 3)}
//                 active={availability.days?.includes(d)}
//                 onClick={() => toggleDay(d)}
//               />
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Time Period */}
//       {availability.days?.length > 0 && (
//         <div>
//           <p className="text-xs font-medium text-muted-foreground mb-2">Select Time Period</p>
//           <div className="flex flex-wrap gap-2">
//             {TIME_PERIODS.map((p) => (
//               <ToggleChip
//                 key={p}
//                 label={p}
//                 active={availability.timePeriod === p}
//                 onClick={() => setValue('availability', { ...availability, timePeriod: p, timeSlots: [], selectedSlots: [] })}
//               />
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Session Duration */}
//       {availability.timePeriod && (
//         <div>
//           <p className="text-xs font-medium text-muted-foreground mb-2">Session Duration</p>
//           <div className="flex flex-wrap gap-2">
//             {SESSION_DURATIONS.map((d) => (
//               <ToggleChip
//                 key={d}
//                 label={`${d} min`}
//                 active={availability.sessionDuration === d}
//                 onClick={() => setValue('availability', { ...availability, sessionDuration: d, timeSlots: [], selectedSlots: [] })}
//               />
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Generate Slots Button */}
//       {availability.days?.length > 0 && availability.timePeriod && availability.sessionDuration && (
//         <div>
//           <button
//             type="button"
//             onClick={generateSlots}
//             className="w-full px-5 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-medium
//                        hover:opacity-90 transition transform hover:scale-[1.02]"
//           >
//             Generate Available Time Slots
//           </button>
//         </div>
//       )}

//       {/* Display slots grouped by day */}
//       {generatedSlots.length > 0 && (
//         <div className="mt-4">
//           <div className="flex items-center justify-between mb-3">
//             <p className="text-sm font-medium text-foreground">
//               Available Slots
//             </p>
//             <p className="text-xs text-muted-foreground">
//               {selectedCount} of {generatedSlots.length} selected
//             </p>
//           </div>
          
//           <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
//             {Object.entries(slotsByDay).map(([day, daySlots]) => (
//               <div key={day} className="space-y-2">
//                 <h4 className="font-semibold text-sm text-primary sticky top-0 bg-background py-1">
//                   {day}
//                 </h4>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                   {daySlots.map((slot) => (
//                     <SlotCard
//                       key={slot.key || slot.originalIndex}
//                       slot={slot}
//                       isSelected={availability.selectedSlots?.includes(slot.originalIndex)}
//                       onToggle={() => toggleSlot(slot.originalIndex)}
//                     />
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
// components/AvailabilityManager.jsx
import React, { useState, useEffect } from 'react';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const TIME_PERIODS = ['Morning (8AM-12PM)', 'Afternoon (12PM-5PM)', 'Evening (5PM-9PM)'];
const SESSION_DURATIONS = ['30', '45', '60', '90'];

function ToggleChip({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-2 rounded-xl border-2 text-sm font-medium transition-all
        ${active
          ? 'bg-primary text-primary-foreground border-primary'
          : 'bg-card border-border text-muted-foreground hover:border-primary/50'}`}
    >
      {label}
    </button>
  );
}

function SlotCard({ slot, isSelected, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`text-left px-3 py-2 rounded-lg border-2 text-xs transition-all
        ${isSelected
          ? 'bg-primary text-primary-foreground border-primary shadow-md'
          : 'bg-card border-border hover:border-primary/40 hover:shadow-sm'}`}
    >
      <div className="font-semibold">{slot.day}</div>
      <div className="text-muted-foreground">
        {slot.start} – {slot.end}
      </div>
    </button>
  );
}

export default function AvailabilityManager({ watch, setValue, availability }) {
  const [generatedSlots, setGeneratedSlots] = useState([]);
  const [selectedCount, setSelectedCount] = useState(0);

  useEffect(() => {
    if (availability?.timeSlots?.length > 0) {
      setGeneratedSlots(availability.timeSlots);
      setSelectedCount(availability.selectedSlots?.length || 0);
    }
  }, [availability?.timeSlots, availability?.selectedSlots]);

  const toggleMonth = (m) => {
    const cur = availability.months || [];
    setValue('availability', {
      ...availability,
      months: cur.includes(m) ? cur.filter((x) => x !== m) : [...cur, m],
      days: [],
      timeSlots: [],
      selectedSlots: [],
    });
  };

  const toggleDay = (d) => {
    const cur = availability.days || [];
    setValue('availability', {
      ...availability,
      days: cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d],
      timeSlots: [],
      selectedSlots: [],
    });
  };

  const generateSlots = () => {
    if (!availability.days?.length || !availability.timePeriod || !availability.sessionDuration) {
      alert('Please select days, time period, and session duration first');
      return;
    }

    const durationMinutes = parseInt(availability.sessionDuration);
    const slots = [];
    const uniqueSlotKeys = new Set();
    
    let startHour = 8, endHour = 20;
    if (availability.timePeriod.includes('Morning')) { 
      startHour = 8; 
      endHour = 12; 
    } else if (availability.timePeriod.includes('Afternoon')) { 
      startHour = 12; 
      endHour = 17; 
    } else if (availability.timePeriod.includes('Evening')) { 
      startHour = 17; 
      endHour = 21; 
    }

    const formatTime = (hourDecimal) => {
      const hour24 = Math.floor(hourDecimal);
      const minute = Math.round((hourDecimal % 1) * 60);
      const hour12 = hour24 % 12 || 12;
      const ampm = hour24 < 12 ? 'AM' : 'PM';
      return `${hour12}:${minute.toString().padStart(2, '0')} ${ampm}`;
    };

    const durationHours = durationMinutes / 60;

    availability.days.forEach((day) => {
      let currentHour = startHour;
      
      while (currentHour + durationHours <= endHour + 0.01) {
        const startTime = formatTime(currentHour);
        const endTime = formatTime(currentHour + durationHours);
        
        const slotKey = `${day}-${startTime}-${endTime}`;
        
        if (!uniqueSlotKeys.has(slotKey)) {
          uniqueSlotKeys.add(slotKey);
          slots.push({
            day,
            start: startTime,
            end: endTime,
            startHour: currentHour,
            duration: durationMinutes,
            key: slotKey
          });
        }
        
        currentHour += durationHours;
      }
    });

    setGeneratedSlots(slots);
    setValue('availability', { 
      ...availability, 
      timeSlots: slots, 
      selectedSlots: [] 
    });
    setSelectedCount(0);
  };

  const toggleSlot = (slotIndex) => {
    const cur = availability.selectedSlots || [];
    const isSelected = cur.includes(slotIndex);
    let newSelectedSlots;
    
    if (isSelected) {
      newSelectedSlots = cur.filter(i => i !== slotIndex);
    } else {
      newSelectedSlots = [...cur, slotIndex];
    }
    
    setSelectedCount(newSelectedSlots.length);
    setValue('availability', {
      ...availability,
      selectedSlots: newSelectedSlots,
    });
  };

  const selectAllSlots = () => {
    const allIndices = generatedSlots.map((_, idx) => idx);
    setSelectedCount(allIndices.length);
    setValue('availability', {
      ...availability,
      selectedSlots: allIndices,
    });
  };

  const clearAllSlots = () => {
    setSelectedCount(0);
    setValue('availability', {
      ...availability,
      selectedSlots: [],
    });
  };

  const slotsByDay = generatedSlots.reduce((acc, slot, idx) => {
    if (!acc[slot.day]) {
      acc[slot.day] = [];
    }
    acc[slot.day].push({ ...slot, originalIndex: idx });
    return acc;
  }, {});

  return (
    <div className="rounded-xl border-2 border-border p-5 space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">
          Your Availability <span className="text-xs font-normal text-muted-foreground">(set your working hours)</span>
        </h3>
        {generatedSlots.length > 0 && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={selectAllSlots}
              className="text-xs text-primary hover:underline"
            >
              Select All
            </button>
            <span className="text-xs text-muted-foreground">|</span>
            <button
              type="button"
              onClick={clearAllSlots}
              className="text-xs text-destructive hover:underline"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {/* Months */}
      <div>
        <p className="text-xs font-medium text-muted-foreground mb-2">Select Months</p>
        <div className="flex flex-wrap gap-2">
          {MONTHS.map((m) => (
            <ToggleChip
              key={m}
              label={m.slice(0, 3)}
              active={availability.months?.includes(m)}
              onClick={() => toggleMonth(m)}
            />
          ))}
        </div>
      </div>

      {/* Days */}
      {availability.months?.length > 0 && (
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">Select Days of Week</p>
          <div className="flex flex-wrap gap-2">
            {WEEK_DAYS.map((d) => (
              <ToggleChip
                key={d}
                label={d.slice(0, 3)}
                active={availability.days?.includes(d)}
                onClick={() => toggleDay(d)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Time Period */}
      {availability.days?.length > 0 && (
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">Select Time Period</p>
          <div className="flex flex-wrap gap-2">
            {TIME_PERIODS.map((p) => (
              <ToggleChip
                key={p}
                label={p}
                active={availability.timePeriod === p}
                onClick={() => setValue('availability', { ...availability, timePeriod: p, timeSlots: [], selectedSlots: [] })}
              />
            ))}
          </div>
        </div>
      )}

      {/* Session Duration */}
      {availability.timePeriod && (
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">Session Duration</p>
          <div className="flex flex-wrap gap-2">
            {SESSION_DURATIONS.map((d) => (
              <ToggleChip
                key={d}
                label={`${d} min`}
                active={availability.sessionDuration === d}
                onClick={() => setValue('availability', { ...availability, sessionDuration: d, timeSlots: [], selectedSlots: [] })}
              />
            ))}
          </div>
        </div>
      )}

      {/* Generate Slots Button */}
      {availability.days?.length > 0 && availability.timePeriod && availability.sessionDuration && (
        <div>
          <button
            type="button"
            onClick={generateSlots}
            className="w-full px-5 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-medium
                       hover:opacity-90 transition transform hover:scale-[1.02]"
          >
            Generate Available Time Slots
          </button>
        </div>
      )}

      {/* Display slots grouped by day */}
      {generatedSlots.length > 0 && (
        <div className="mt-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-foreground">
              Available Slots
            </p>
            <p className="text-xs text-muted-foreground">
              {selectedCount} of {generatedSlots.length} selected
            </p>
          </div>
          
          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {Object.entries(slotsByDay).map(([day, daySlots]) => (
              <div key={day} className="space-y-2">
                <h4 className="font-semibold text-sm text-primary sticky top-0 bg-background py-1">
                  {day}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {daySlots.map((slot) => (
                    <SlotCard
                      key={slot.key || slot.originalIndex}
                      slot={slot}
                      isSelected={availability.selectedSlots?.includes(slot.originalIndex)}
                      onToggle={() => toggleSlot(slot.originalIndex)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}