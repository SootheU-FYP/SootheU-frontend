// import React, { useState, useMemo, useEffect } from 'react';
// import { X, ChevronDown } from 'lucide-react';

// const SPECIALITIES_LIST = [
//   'OCD','PTSD','Anxiety Disorders','Depression','Bipolar Disorder','ADHD',
//   'Trauma','Eating Disorders','Substance Abuse','Personality Disorders',
//   'Schizophrenia','Autism Spectrum','Learning Disabilities','Grief and Loss',
//   'Relationship Issues','Family Therapy','Couples Therapy','Child Psychology',
//   'Adolescent Psychology','Geriatric Psychology','Stress Management',
//   'Anger Management','Sleep Disorders','Phobias','Panic Disorders',
// ];

// const LANGUAGES_LIST = [
//   'English','Urdu','Arabic','French','Spanish','German',
//   'Chinese','Hindi','Punjabi','Pashto','Sindhi','Balochi',
//   'Turkish','Persian','Russian','Japanese','Korean','Other',
// ];

// const MONTHS = [
//   'January','February','March','April','May','June',
//   'July','August','September','October','November','December',
// ];
// const WEEK_DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
// const TIME_PERIODS = ['Morning','Noon','Afternoon','Evening','Night'];
// const SESSION_DURATIONS = ['15','30','45','60'];

// // ─── Combobox tag input ──────────────────────────────────────────────────────
// function TagCombobox({ label, value = [], onChange, suggestions, placeholder, required }) {
//   const [input, setInput]   = useState('');
//   const [open, setOpen]     = useState(false);

//   const filtered = useMemo(() =>
//     input
//       ? suggestions.filter((s) => s.toLowerCase().includes(input.toLowerCase()) && !value.includes(s))
//       : suggestions.filter((s) => !value.includes(s)),
//     [input, suggestions, value]
//   );

//   const add = (item) => {
//     if (!value.includes(item)) onChange([...value, item]);
//     setInput(''); setOpen(false);
//   };
//   const addCustom = () => {
//     const t = input.trim();
//     if (t && !value.includes(t)) { onChange([...value, t]); setInput(''); }
//   };
//   const remove = (item) => onChange(value.filter((v) => v !== item));

//   return (
//     <div className="relative">
//       <label className="block text-sm font-medium text-foreground mb-1.5">
//         {label}{required && <span className="text-destructive ml-0.5">*</span>}
//       </label>

//       {/* Tags + input */}
//       <div
//         className="flex flex-wrap gap-2 p-2.5 border-2 border-border rounded-xl bg-background
//                    min-h-[48px] cursor-text focus-within:border-primary transition"
//         onClick={() => { setOpen(true); }}
//       >
//         {value.map((v) => (
//           <span key={v}
//                 className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary
//                            text-primary-foreground text-xs font-medium">
//             {v}
//             <button type="button" onClick={(e) => { e.stopPropagation(); remove(v); }}
//                     className="hover:opacity-70 transition">
//               <X className="w-3 h-3" />
//             </button>
//           </span>
//         ))}
//         <input
//           value={input}
//           onChange={(e) => { setInput(e.target.value); setOpen(true); }}
//           onFocus={() => setOpen(true)}
//           onBlur={() => setTimeout(() => setOpen(false), 150)}
//           onKeyDown={(e) => {
//             if (e.key === 'Enter') { e.preventDefault(); filtered[0] ? add(filtered[0]) : addCustom(); }
//             if (e.key === 'Escape') setOpen(false);
//           }}
//           placeholder={value.length === 0 ? placeholder : ''}
//           className="flex-1 min-w-[140px] text-sm bg-transparent outline-none"
//         />
//       </div>

//       {/* Dropdown */}
//       {open && filtered.length > 0 && (
//         <div className="absolute z-50 mt-1 w-full max-h-52 overflow-y-auto
//                         rounded-xl border-2 border-border bg-card shadow-lg">
//           {filtered.map((s) => (
//             <div key={s}
//                  onMouseDown={(e) => { e.preventDefault(); add(s); }}
//                  className="px-4 py-2.5 text-sm hover:bg-muted hover:text-primary cursor-pointer">
//               {s}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// // ─── Toggle chip ─────────────────────────────────────────────────────────────
// function ToggleChip({ label, active, onClick }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className={`px-3 py-2 rounded-xl border-2 text-sm font-medium transition-all
//         ${active
//           ? 'bg-primary text-primary-foreground border-primary'
//           : 'bg-card border-border text-muted-foreground hover:border-primary/50 hover:-translate-y-0.5'}`}
//     >
//       {label}
//     </button>
//   );
// }

// // ─── Step5 ───────────────────────────────────────────────────────────────────
// export default function Step5Specialities({ register, errors, watch, setValue }) {
//   const selectedSpecialities = watch('specialities') || [];
//   const selectedLanguages    = watch('languages')    || [];
//   const availability = watch('availability') || {
//     months: [], days: [], timePeriod: '', sessionDuration: '', timeSlots: [], selectedSlots: [],
//   };

//   // Availability helpers
//   const toggleMonth = (m) => {
//     const cur = availability.months || [];
//     setValue('availability', {
//       ...availability,
//       months: cur.includes(m) ? cur.filter((x) => x !== m) : [...cur, m],
//       days: [], // reset days when months change
//     });
//   };

//   const toggleDay = (d) => {
//     const cur = availability.days || [];
//     setValue('availability', {
//       ...availability,
//       days: cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d],
//     });
//   };

//   const generateSlots = () => {
//     if (!availability.days?.length || !availability.timePeriod || !availability.sessionDuration) return;
//     const dur = parseInt(availability.sessionDuration);
//     const ranges = {
//       Morning:   {s:8, e:12}, Noon: {s:12,e:14}, Afternoon:{s:14,e:17},
//       Evening:{s:17,e:20}, Night:{s:20,e:22},
//     };
//     const range = ranges[availability.timePeriod];
//     if (!range) return;
//     const slots = [];
//     availability.days.forEach((day) => {
//       let h = range.s;
//       while (h + dur/60 <= range.e) {
//         const fmt = (x) => `${Math.floor(x).toString().padStart(2,'0')}:${((x%1)*60).toString().padStart(2,'0')}`;
//         slots.push(`${day}  ${fmt(h)} – ${fmt(h+dur/60)}`);
//         h += dur/60;
//       }
//     });
//     setValue('availability', { ...availability, timeSlots: slots });
//   };

//   const toggleSlot = (slot) => {
//     const cur = availability.selectedSlots || [];
//     setValue('availability', {
//       ...availability,
//       selectedSlots: cur.includes(slot) ? cur.filter((s) => s !== slot) : [...cur, slot],
//     });
//   };

//   return (
//     <div className="space-y-8">

//       {/* Specialities */}
//       <TagCombobox
//         label="Specialities"
//         required
//         value={selectedSpecialities}
//         onChange={(v) => setValue('specialities', v)}
//         suggestions={SPECIALITIES_LIST}
//         placeholder="Search or type a speciality…"
//       />
//       {errors.specialities && (
//         <p className="text-destructive text-xs -mt-6">{errors.specialities.message}</p>
//       )}

//       {/* Languages */}
//       <TagCombobox
//         label="Languages Spoken"
//         required
//         value={selectedLanguages}
//         onChange={(v) => setValue('languages', v)}
//         suggestions={LANGUAGES_LIST}
//         placeholder="Search or type a language…"
//       />
//       {errors.languages && (
//         <p className="text-destructive text-xs -mt-6">{errors.languages.message}</p>
//       )}

//       {/* Availability */}
//       <div className="rounded-xl border-2 border-border p-5 space-y-5">
//         <h3 className="font-semibold text-foreground">Availability <span className="text-xs font-normal text-muted-foreground">(optional)</span></h3>

//         {/* Months */}
//         <div>
//           <p className="text-xs font-medium text-muted-foreground mb-2">Months</p>
//           <div className="flex flex-wrap gap-2">
//             {MONTHS.map((m) => (
//               <ToggleChip key={m} label={m.slice(0,3)} active={availability.months?.includes(m)} onClick={() => toggleMonth(m)} />
//             ))}
//           </div>
//         </div>

//         {/* Days (only if months selected) */}
//         {availability.months?.length > 0 && (
//           <div>
//             <p className="text-xs font-medium text-muted-foreground mb-2">Days</p>
//             <div className="flex flex-wrap gap-2">
//               {WEEK_DAYS.map((d) => (
//                 <ToggleChip key={d} label={d.slice(0,3)} active={availability.days?.includes(d)} onClick={() => toggleDay(d)} />
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Time period */}
//         <div>
//           <p className="text-xs font-medium text-muted-foreground mb-2">Time Period</p>
//           <div className="flex flex-wrap gap-2">
//             {TIME_PERIODS.map((p) => (
//               <ToggleChip key={p} label={p} active={availability.timePeriod === p}
//                 onClick={() => setValue('availability', { ...availability, timePeriod: p })} />
//             ))}
//           </div>
//         </div>

//         {/* Session duration */}
//         <div>
//           <p className="text-xs font-medium text-muted-foreground mb-2">Session Duration</p>
//           <div className="flex flex-wrap gap-2">
//             {SESSION_DURATIONS.map((d) => (
//               <ToggleChip key={d} label={`${d} min`} active={availability.sessionDuration === d}
//                 onClick={() => setValue('availability', { ...availability, sessionDuration: d })} />
//             ))}
//           </div>
//         </div>

//         {/* Generate slots */}
//         {availability.days?.length > 0 && availability.timePeriod && availability.sessionDuration && (
//           <div>
//             <button
//               type="button"
//               onClick={generateSlots}
//               className="px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium
//                          hover:opacity-90 transition mb-3"
//             >
//               Generate Time Slots
//             </button>
//             {availability.timeSlots?.length > 0 && (
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-52 overflow-y-auto pr-1">
//                 {availability.timeSlots.map((slot, i) => {
//                   const sel = availability.selectedSlots?.includes(slot);
//                   return (
//                     <button key={i} type="button" onClick={() => toggleSlot(slot)}
//                             className={`text-left px-3 py-2 rounded-lg border-2 text-xs transition
//                               ${sel ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border hover:border-primary/40'}`}>
//                       {slot}
//                     </button>
//                   );
//                 })}
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       {/* Consent */}
//       <div className="flex items-start gap-3 pt-4 border-t border-border">
//         <input id="consent" type="checkbox" {...register('consent')}
//                className="w-5 h-5 accent-primary mt-0.5 shrink-0" />
//         <label htmlFor="consent" className="text-sm text-foreground leading-relaxed">
//           I agree to the{' '}
//           <a href="/terms" target="_blank" className="text-primary underline">Terms & Conditions</a>
//           {' '}and{' '}
//           <a href="/privacy" target="_blank" className="text-primary underline">Privacy Policy</a>.
//           I confirm the information provided is accurate.
//         </label>
//       </div>
//       {errors.consent && (
//         <p className="text-destructive text-xs">{errors.consent.message}</p>
//       )}
//     </div>
//   );
// }



import React, { useState, useMemo } from 'react';
import { X } from 'lucide-react';

const SPECIALITIES_LIST = [
  'OCD', 'PTSD', 'Anxiety Disorders', 'Depression', 'Bipolar Disorder', 'ADHD',
  'Trauma', 'Eating Disorders', 'Substance Abuse', 'Personality Disorders',
  'Schizophrenia', 'Autism Spectrum', 'Learning Disabilities', 'Grief and Loss',
  'Relationship Issues', 'Family Therapy', 'Couples Therapy', 'Child Psychology',
  'Adolescent Psychology', 'Geriatric Psychology', 'Stress Management',
  'Anger Management', 'Sleep Disorders', 'Phobias', 'Panic Disorders',
];

const LANGUAGES_LIST = [
  'English', 'Urdu', 'Arabic', 'French', 'Spanish', 'German',
  'Chinese', 'Hindi', 'Punjabi', 'Pashto', 'Sindhi', 'Balochi',
  'Turkish', 'Persian', 'Russian', 'Japanese', 'Korean', 'Other',
];

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const TIME_PERIODS = ['Morning', 'Noon', 'Afternoon', 'Evening', 'Night'];
const SESSION_DURATIONS = ['15', '30', '45', '60', '90', '120'];

// ─── Combobox tag input ──────────────────────────────────────────────────────
function TagCombobox({ label, value = [], onChange, suggestions, placeholder, required, error }) {
  const [input, setInput] = useState('');
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() =>
    input
      ? suggestions.filter((s) => s.toLowerCase().includes(input.toLowerCase()) && !value.includes(s))
      : suggestions.filter((s) => !value.includes(s)),
    [input, suggestions, value]
  );

  const add = (item) => {
    if (!value.includes(item)) onChange([...value, item]);
    setInput('');
    setOpen(false);
  };

  const addCustom = () => {
    const t = input.trim();
    if (t && !value.includes(t)) {
      onChange([...value, t]);
      setInput('');
    }
  };

  const remove = (item) => onChange(value.filter((v) => v !== item));

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-foreground mb-1.5">
        {label}{required && <span className="text-destructive ml-0.5">*</span>}
      </label>

      <div
        className={`flex flex-wrap gap-2 p-2.5 border-2 rounded-xl bg-background
                   min-h-[48px] cursor-text focus-within:border-primary transition
                   ${error ? 'border-destructive' : 'border-border'}`}
        onClick={() => setOpen(true)}
      >
        {value.map((v) => (
          <span
            key={v}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary
                       text-primary-foreground text-xs font-medium"
          >
            {v}
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); remove(v); }}
              className="hover:opacity-70 transition"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
        <input
          value={input}
          onChange={(e) => { setInput(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              if (filtered[0]) {
                add(filtered[0]);
              } else if (input.trim()) {
                addCustom();
              }
            }
            if (e.key === 'Escape') setOpen(false);
          }}
          placeholder={value.length === 0 ? placeholder : ''}
          className="flex-1 min-w-[140px] text-sm bg-transparent outline-none"
        />
      </div>

      {open && filtered.length > 0 && (
        <div className="absolute z-50 mt-1 w-full max-h-52 overflow-y-auto
                        rounded-xl border-2 border-border bg-card shadow-lg">
          {filtered.map((s) => (
            <div
              key={s}
              onMouseDown={(e) => { e.preventDefault(); add(s); }}
              className="px-4 py-2.5 text-sm hover:bg-muted hover:text-primary cursor-pointer"
            >
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Toggle chip ─────────────────────────────────────────────────────────────
function ToggleChip({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-2 rounded-xl border-2 text-sm font-medium transition-all
        ${active
          ? 'bg-primary text-primary-foreground border-primary'
          : 'bg-card border-border text-muted-foreground hover:border-primary/50 hover:-translate-y-0.5'}`}
    >
      {label}
    </button>
  );
}

// ─── Step5 ───────────────────────────────────────────────────────────────────
export default function Step5Specialities({ register, errors, watch, setValue }) {
  const selectedSpecialities = watch('specialities') || [];
  const selectedLanguages = watch('languages') || [];
  const availability = watch('availability') || {
    months: [],
    days: [],
    timePeriod: '',
    sessionDuration: '',
    sessionCharge: '',
    timeSlots: [],
    selectedSlots: [],
  };

  // Availability helpers
  const toggleMonth = (m) => {
    const cur = availability.months || [];
    setValue('availability', {
      ...availability,
      months: cur.includes(m) ? cur.filter((x) => x !== m) : [...cur, m],
      days: [], // reset days when months change
      timeSlots: [], // reset slots
      selectedSlots: [],
    });
  };

  const toggleDay = (d) => {
    const cur = availability.days || [];
    setValue('availability', {
      ...availability,
      days: cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d],
      timeSlots: [], // reset slots when days change
      selectedSlots: [],
    });
  };

  const generateSlots = () => {
    if (!availability.days?.length || !availability.timePeriod || !availability.sessionDuration) {
      alert('Please select days, time period, and session duration first');
      return;
    }

    const dur = parseInt(availability.sessionDuration);
    const ranges = {
      Morning: { s: 8, e: 12 },
      Noon: { s: 12, e: 14 },
      Afternoon: { s: 14, e: 17 },
      Evening: { s: 17, e: 20 },
      Night: { s: 20, e: 22 },
    };
    
    const range = ranges[availability.timePeriod];
    if (!range) return;

    const slots = [];
    availability.days.forEach((day) => {
      let h = range.s;
      while (h + dur / 60 <= range.e) {
        const formatTime = (hours) => {
          const hour24 = Math.floor(hours);
          const minute = Math.round((hours % 1) * 60);
          const hour12 = hour24 % 12 || 12;
          const ampm = hour24 < 12 ? 'AM' : 'PM';
          return `${hour12}:${minute.toString().padStart(2, '0')} ${ampm}`;
        };
        
        slots.push({
          day,
          start: formatTime(h),
          end: formatTime(h + dur / 60),
          startHour: h,
          duration: dur
        });
        h += dur / 60;
      }
    });
    
    setValue('availability', { ...availability, timeSlots: slots, selectedSlots: [] });
  };

  const toggleSlot = (slotIndex) => {
    const cur = availability.selectedSlots || [];
    const isSelected = cur.includes(slotIndex);
    setValue('availability', {
      ...availability,
      selectedSlots: isSelected ? cur.filter(i => i !== slotIndex) : [...cur, slotIndex],
    });
  };

  return (
    <div className="space-y-8">

      {/* Specialities */}
      <TagCombobox
        label="Specialities"
        required
        value={selectedSpecialities}
        onChange={(v) => setValue('specialities', v)}
        suggestions={SPECIALITIES_LIST}
        placeholder="Search or type a speciality…"
        error={errors.specialities}
      />
      {errors.specialities && (
        <p className="text-destructive text-xs -mt-6">{errors.specialities.message}</p>
      )}

      {/* Languages */}
      <TagCombobox
        label="Languages Spoken"
        required
        value={selectedLanguages}
        onChange={(v) => setValue('languages', v)}
        suggestions={LANGUAGES_LIST}
        placeholder="Search or type a language…"
        error={errors.languages}
      />
      {errors.languages && (
        <p className="text-destructive text-xs -mt-6">{errors.languages.message}</p>
      )}

      {/* Availability */}
      <div className="rounded-xl border-2 border-border p-5 space-y-5">
        <h3 className="font-semibold text-foreground">
          Availability <span className="text-xs font-normal text-muted-foreground">(optional)</span>
        </h3>

        {/* Session Charge */}
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-2">
            Session Charge (PKR)
          </label>
          <input
            type="number"
            {...register('availability.sessionCharge')}
            className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background
                       focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            placeholder="e.g., 3000"
            min="0"
            step="100"
          />
        </div>

        {/* Months */}
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">Months</p>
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

        {/* Days (only if months selected) */}
        {availability.months?.length > 0 && (
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2">Days</p>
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

        {/* Time period */}
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">Time Period</p>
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

        {/* Session duration */}
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">Session Duration (minutes)</p>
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

        {/* Generate slots button */}
        {availability.days?.length > 0 && availability.timePeriod && availability.sessionDuration && (
          <div>
            <button
              type="button"
              onClick={generateSlots}
              className="px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium
                         hover:opacity-90 transition mb-3"
            >
              Generate Time Slots
            </button>
            
            {/* Display generated slots */}
            {availability.timeSlots?.length > 0 && (
              <div className="mt-3">
                <p className="text-xs font-medium text-muted-foreground mb-2">
                  Available Slots ({availability.timeSlots.length} generated)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-52 overflow-y-auto pr-1">
                  {availability.timeSlots.map((slot, idx) => {
                    const isSelected = availability.selectedSlots?.includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleSlot(idx)}
                        className={`text-left px-3 py-2 rounded-lg border-2 text-xs transition
                          ${isSelected
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'bg-card border-border hover:border-primary/40'}`}
                      >
                        <div className="font-medium">{slot.day}</div>
                        <div className="text-muted-foreground">
                          {slot.start} – {slot.end}
                        </div>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Selected: {availability.selectedSlots?.length || 0} slots
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Consent */}
      <div className="flex items-start gap-3 pt-4 border-t border-border">
        <input
          id="consent"
          type="checkbox"
          {...register('consent')}
          className="w-5 h-5 accent-primary mt-0.5 shrink-0"
        />
        <label htmlFor="consent" className="text-sm text-foreground leading-relaxed">
          I agree to the{' '}
          <a href="/terms" target="_blank" className="text-primary underline">Terms & Conditions</a>
          {' '}and{' '}
          <a href="/privacy" target="_blank" className="text-primary underline">Privacy Policy</a>.
          I confirm the information provided is accurate.
        </label>
      </div>
      {errors.consent && (
        <p className="text-destructive text-xs">{errors.consent.message}</p>
      )}
    </div>
  );
}