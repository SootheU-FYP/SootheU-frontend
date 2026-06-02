// import React, { useState, useMemo } from 'react';
// import { X } from 'lucide-react';
// import AvailabilityManager from '../AvailabilityManager';

// const SPECIALITIES_LIST = [
//   'OCD', 'PTSD', 'Anxiety Disorders', 'Depression', 'Bipolar Disorder', 'ADHD',
//   'Trauma', 'Eating Disorders', 'Substance Abuse', 'Personality Disorders',
//   'Schizophrenia', 'Autism Spectrum', 'Learning Disabilities', 'Grief and Loss',
//   'Relationship Issues', 'Family Therapy', 'Couples Therapy', 'Child Psychology',
//   'Adolescent Psychology', 'Geriatric Psychology', 'Stress Management',
//   'Anger Management', 'Sleep Disorders', 'Phobias', 'Panic Disorders',
// ];

// const LANGUAGES_LIST = [
//   'English', 'Urdu', 'Arabic', 'French', 'Spanish', 'German',
//   'Chinese', 'Hindi', 'Punjabi', 'Pashto', 'Sindhi', 'Balochi',
//   'Turkish', 'Persian', 'Russian', 'Japanese', 'Korean', 'Other',
// ];

// // ─── Combobox tag input ──────────────────────────────────────────────────────
// function TagCombobox({ label, value = [], onChange, suggestions, placeholder, required, error }) {
//   const [input, setInput] = useState('');
//   const [open, setOpen] = useState(false);

//   const filtered = useMemo(() =>
//     input
//       ? suggestions.filter((s) => s.toLowerCase().includes(input.toLowerCase()) && !value.includes(s))
//       : suggestions.filter((s) => !value.includes(s)),
//     [input, suggestions, value]
//   );

//   const add = (item) => {
//     if (!value.includes(item)) onChange([...value, item]);
//     setInput('');
//     setOpen(false);
//   };

//   const addCustom = () => {
//     const t = input.trim();
//     if (t && !value.includes(t)) {
//       onChange([...value, t]);
//       setInput('');
//     }
//   };

//   const remove = (item) => onChange(value.filter((v) => v !== item));

//   return (
//     <div className="relative">
//       <label className="block text-sm font-medium text-foreground mb-1.5">
//         {label}{required && <span className="text-destructive ml-0.5">*</span>}
//       </label>

//       <div
//         className={`flex flex-wrap gap-2 p-2.5 border-2 rounded-xl bg-background
//                    min-h-[48px] cursor-text focus-within:border-primary transition
//                    ${error ? 'border-destructive' : 'border-border'}`}
//         onClick={() => setOpen(true)}
//       >
//         {value.map((v) => (
//           <span
//             key={v}
//             className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary
//                        text-primary-foreground text-xs font-medium"
//           >
//             {v}
//             <button
//               type="button"
//               onClick={(e) => { e.stopPropagation(); remove(v); }}
//               className="hover:opacity-70 transition"
//             >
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
//             if (e.key === 'Enter') {
//               e.preventDefault();
//               if (filtered[0]) {
//                 add(filtered[0]);
//               } else if (input.trim()) {
//                 addCustom();
//               }
//             }
//             if (e.key === 'Escape') setOpen(false);
//           }}
//           placeholder={value.length === 0 ? placeholder : ''}
//           className="flex-1 min-w-[140px] text-sm bg-transparent outline-none"
//         />
//       </div>

//       {open && filtered.length > 0 && (
//         <div className="absolute z-50 mt-1 w-full max-h-52 overflow-y-auto
//                         rounded-xl border-2 border-border bg-card shadow-lg">
//           {filtered.map((s) => (
//             <div
//               key={s}
//               onMouseDown={(e) => { e.preventDefault(); add(s); }}
//               className="px-4 py-2.5 text-sm hover:bg-muted hover:text-primary cursor-pointer"
//             >
//               {s}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// // ─── Step5 ───────────────────────────────────────────────────────────────────
// export default function Step5Specialities({ register, errors, watch, setValue }) {
//   const selectedSpecialities = watch('specialities') || [];
//   const selectedLanguages = watch('languages') || [];
//   const sessionCharge = watch('session_charge') || '';
//   const availability = watch('availability') || {
//     months: [],
//     days: [],
//     timePeriod: '',
//     sessionDuration: '',
//     sessionCharge: '',
//     timeSlots: [],
//     selectedSlots: [],
//   };

//   return (
//     <div className="space-y-8">

//       {/* Session Charge Only - Duration is inside Availability Manager */}
//       <div className="rounded-xl border-2 border-border p-5 space-y-4">
//         <h3 className="font-semibold text-foreground">
//           Session Settings <span className="text-xs font-normal text-muted-foreground">(required)</span>
//         </h3>
        
//         <div>
//           <label className="block text-sm font-medium text-foreground mb-1.5">
//             Session Charge (PKR) <span className="text-destructive">*</span>
//           </label>
//           <input
//             type="number"
//             {...register('session_charge')}
//             className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background
//                        focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
//             placeholder="e.g., 3000"
//             min="0"
//             step="100"
//           />
//           {errors.session_charge && (
//             <p className="text-destructive text-xs mt-1">{errors.session_charge.message}</p>
//           )}
//         </div>
//       </div>

//       {/* Specialities */}
//       <TagCombobox
//         label="Specialities"
//         required
//         value={selectedSpecialities}
//         onChange={(v) => setValue('specialities', v)}
//         suggestions={SPECIALITIES_LIST}
//         placeholder="Search or type a speciality…"
//         error={errors.specialities}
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
//         error={errors.languages}
//       />
//       {errors.languages && (
//         <p className="text-destructive text-xs -mt-6">{errors.languages.message}</p>
//       )}

//       {/* Availability Manager - Includes Session Duration for slot generation */}
//       <AvailabilityManager 
//         watch={watch} 
//         setValue={setValue} 
//         availability={availability}
//       />

//       {/* Consent */}
//       <div className="flex items-start gap-3 pt-4 border-t border-border">
//         <input
//           id="consent"
//           type="checkbox"
//           {...register('consent')}
//           className="w-5 h-5 accent-primary mt-0.5 shrink-0"
//         />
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


// components/steps/Step5Specialities.jsx
import React, { useState, useMemo, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import AvailabilityManager from '../AvailabilityManager';
import { therapistsApi } from '../../api/therapistsApi';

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

// Helper function to parse time string "2:30 PM" to hours and minutes
const parseTimeString = (timeStr) => {
  const [time, modifier] = timeStr.split(' ');
  let [hours, minutes] = time.split(':');
  
  if (modifier === 'PM' && hours !== '12') {
    hours = parseInt(hours) + 12;
  }
  if (modifier === 'AM' && hours === '12') {
    hours = 0;
  }
  
  return { hours: parseInt(hours), minutes: parseInt(minutes) };
};

// Convert frontend slots to backend datetime slots
const convertToBackendSlots = (availability, year = 2024) => {
  const slots = [];
  const selectedSlotIndices = availability.selectedSlots || [];
  const generatedSlots = availability.timeSlots || [];
  const selectedMonths = availability.months || [];
  
  // Month name to number mapping
  const months = {
    'January': 0, 'February': 1, 'March': 2, 'April': 3,
    'May': 4, 'June': 5, 'July': 6, 'August': 7,
    'September': 8, 'October': 9, 'November': 10, 'December': 11
  };
  
  selectedSlotIndices.forEach(index => {
    const slot = generatedSlots[index];
    if (!slot) return;
    
    // Parse start time
    const { hours, minutes } = parseTimeString(slot.start);
    
    selectedMonths.forEach(monthName => {
      const monthNum = months[monthName];
      if (monthNum === undefined) return;
      
      // Get all dates in this month that match the day of week
      const firstDayOfMonth = new Date(year, monthNum, 1);
      const lastDayOfMonth = new Date(year, monthNum + 1, 0);
      
      for (let date = firstDayOfMonth.getDate(); date <= lastDayOfMonth.getDate(); date++) {
        const currentDate = new Date(year, monthNum, date);
        const dayName = currentDate.toLocaleDateString('en-US', { weekday: 'long' });
        
        if (dayName === slot.day) {
          // Create datetime for this slot
          const startDateTime = new Date(year, monthNum, date, hours, minutes);
          
          slots.push({
            start_time: startDateTime.toISOString(),
            duration: slot.duration,
            is_booked: false
          });
        }
      }
    });
  });
  
  return slots;
};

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

export default function Step5Specialities({ register, errors, watch, setValue, control }) {
  const [isCreatingSlots, setIsCreatingSlots] = useState(false);
  
  const selectedSpecialities = watch('specialities') || [];
  const selectedLanguages = watch('languages') || [];
  const sessionCharge = watch('session_charge') || '';
  const availability = watch('availability') || {
    months: [],
    days: [],
    timePeriod: '',
    sessionDuration: '',
    timeSlots: [],
    selectedSlots: [],
  };

  // UPDATED: Fixed createSlotsInBackend function with correct Authorization header
  const createSlotsInBackend = async (therapistId) => {
    if (!availability.selectedSlots?.length) {
      console.log('No slots selected');
      return [];
    }

    if (therapistId) {
      console.log('Creating slots for therapist', therapistId);
    }

    setIsCreatingSlots(true);

    try {
      const backendSlots = convertToBackendSlots(availability, new Date().getFullYear());
      if (backendSlots.length === 0) return [];

      const created = [];
      const failed = [];

      for (let i = 0; i < backendSlots.length; i++) {
        const slot = backendSlots[i];
        try {
          // Backend expects { start_time, duration }
          const res = await therapistsApi.createSlot({ start_time: slot.start_time, duration: slot.duration });
          created.push(res);
        } catch (err) {
          console.error('Slot creation failed for', slot, err);
          failed.push({ slot, error: err });
        }
      }

      if (created.length) {
        // notify user
        alert(`Created ${created.length} time slots`);
      }

      if (failed.length) console.warn(`${failed.length} slots failed to create`);

      return created;
    } catch (err) {
      console.error('Error creating slots:', err);
      alert('Error creating slots. Your profile was saved but slots could not be created.');
      return [];
    } finally {
      setIsCreatingSlots(false);
    }
  };

  // Expose the createSlotsInBackend function to the parent
  useEffect(() => {
    window.__step5CreateSlots = createSlotsInBackend;
    
    return () => {
      delete window.__step5CreateSlots;
    };
  }, [availability]);

  return (
    <div className="space-y-8">
      {/* Session Settings */}
      <div className="rounded-xl border-2 border-border p-5 space-y-4">
        <h3 className="font-semibold text-foreground">
          Session Settings <span className="text-xs font-normal text-muted-foreground">(required)</span>
        </h3>
        
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Session Charge (PKR) <span className="text-destructive">*</span>
          </label>
          <input
            type="number"
            {...register('session_charge')}
            className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background
                       focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            placeholder="e.g., 3000"
            min="0"
            step="100"
          />
          {errors.session_charge && (
            <p className="text-destructive text-xs mt-1">{errors.session_charge.message}</p>
          )}
        </div>
      </div>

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

      {/* Availability Manager */}
      <AvailabilityManager 
        watch={watch} 
        setValue={setValue} 
        availability={availability}
      />

      {/* Slot creation indicator */}
      {isCreatingSlots && (
        <div className="fixed bottom-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm">Creating slots...</span>
        </div>
      )}

      {/* Note about backend endpoint */}
      {availability.selectedSlots?.length > 0 && (
        <div className="text-xs text-muted-foreground bg-muted/50 p-3 rounded-lg">
          <p className="font-medium mb-1">ℹ️ Note:</p>
          <p>Your backend needs a POST endpoint at <code className="bg-background px-1 rounded">/api/slots/available/therapist/{'{therapist_id}'}/</code> to create slots.</p>
          <p className="mt-1">Until then, the availability pattern will be saved with your profile.</p>
        </div>
      )}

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