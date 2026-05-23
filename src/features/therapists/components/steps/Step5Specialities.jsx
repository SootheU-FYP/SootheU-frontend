// import React, { useState, useMemo } from 'react'
// import { format, eachDayOfInterval, startOfMonth, endOfMonth } from 'date-fns'

// const LANGUAGES_LIST = [
//   'English', 'Urdu', 'Arabic', 'French', 'Spanish', 'German', 
//   'Chinese', 'Hindi', 'Punjabi', 'Pashto', 'Sindhi', 'Balochi',
//   'Turkish', 'Persian', 'Russian', 'Japanese', 'Korean', 'Other'
// ]

// const [languageInput, setLanguageInput] = useState('')
// const [showLanguageDropdown, setShowLanguageDropdown] = useState(false)

// const filteredLanguages = useMemo(() => {
//   if (!languageInput) return LANGUAGES_LIST
//   return LANGUAGES_LIST.filter(lang =>
//     lang.toLowerCase().includes(languageInput.toLowerCase())
//   )
// }, [languageInput])


// const SPECIALITIES_LIST = [
//   'OCD','PTSD','Anxiety Disorders','Depression','Bipolar Disorder','ADHD',
//   'Trauma','Eating Disorders','Substance Abuse','Personality Disorders','Schizophrenia',
//   'Autism Spectrum','Learning Disabilities','Grief and Loss','Relationship Issues',
//   'Family Therapy','Couples Therapy','Child Psychology','Adolescent Psychology',
//   'Geriatric Psychology','Stress Management','Anger Management','Sleep Disorders',
//   'Phobias','Panic Disorders'
// ]

// const MONTHS = [
//   'January','February','March','April','May','June','July','August','September',
//   'October','November','December'
// ]

// const WEEK_DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']

// const TIME_PERIODS = ['Morning','Noon','Afternoon','Evening','Night']
// const SESSION_DURATIONS = ['15','30','45','60']

// function Step5Specialities({ register, errors, watch, setValue }) {
//   const [specialityInput, setSpecialityInput] = useState('')
//   const [showSpecialityDropdown, setShowSpecialityDropdown] = useState(false)
//   const selectedSpecialities = watch('specialities') || []
//   const availability = watch('availability') || {
//     months: [], days: [], timePeriod: '', sessionDuration: '', timeSlots: []
//   }

//   const filteredSpecialities = useMemo(() => {
//     if (!specialityInput) return SPECIALITIES_LIST
//     return SPECIALITIES_LIST.filter(s =>
//       s.toLowerCase().includes(specialityInput.toLowerCase())
//     )
//   }, [specialityInput])

//   const addSpeciality = (speciality) => {
//     if (!selectedSpecialities.includes(speciality)) {
//       setValue('specialities', [...selectedSpecialities, speciality])
//     }
//     setSpecialityInput('')
//     setShowSpecialityDropdown(false)
//   }

//   const removeSpeciality = (speciality) => {
//     setValue(
//       'specialities',
//       selectedSpecialities.filter((s) => s !== speciality)
//     )
//   }

//   const toggleMonth = (month) => {
//     const currentMonths = availability.months || []
//     if (currentMonths.includes(month)) {
//       setValue('availability', { ...availability, months: currentMonths.filter(m => m !== month), days: [] })
//     } else {
//       setValue('availability', { ...availability, months: [...currentMonths, month] })
//     }
//   }

//   const getDaysForSelectedMonths = () => {
//     if (!availability.months || availability.months.length === 0) return []
//     const currentYear = new Date().getFullYear()
//     const days = []

//     availability.months.forEach((monthName) => {
//       const monthIndex = MONTHS.indexOf(monthName)
//       if (monthIndex === -1) return
//       const monthStart = startOfMonth(new Date(currentYear, monthIndex, 1))
//       const monthEnd = endOfMonth(monthStart)
//       const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd })

//       monthDays.forEach((day) => {
//         const dayKey = format(day, 'yyyy-MM-dd')
//         const dayName = format(day, 'EEEE')
//         const dayDate = format(day, 'd')
//         days.push({ key: dayKey, label: `${dayName}, ${dayDate}`, date: day })
//       })
//     })
//     return days
//   }

//   const toggleDay = (dayKey) => {
//     const currentDays = availability.days || []
//     if (currentDays.includes(dayKey)) {
//       setValue('availability', { ...availability, days: currentDays.filter(d => d !== dayKey) })
//     } else {
//       setValue('availability', { ...availability, days: [...currentDays, dayKey] })
//     }
//   }

//   const generateTimeSlots = () => {
//     if (!availability.days || availability.days.length === 0 || !availability.timePeriod || !availability.sessionDuration) return []
//     const slots = []
//     const duration = parseInt(availability.sessionDuration)
//     const periodRanges = {
//       Morning: { start: 8, end: 12 },
//       Noon: { start: 12, end: 14 },
//       Afternoon: { start: 14, end: 17 },
//       Evening: { start: 17, end: 20 },
//       Night: { start: 20, end: 22 }
//     }
//     const range = periodRanges[availability.timePeriod]
//     if (!range) return []

//     availability.days.forEach((dayKey) => {
//       let currentHour = range.start
//       while (currentHour + duration/60 <= range.end) {
//         const startTime = `${Math.floor(currentHour).toString().padStart(2,'0')}:${((currentHour%1)*60).toString().padStart(2,'0')}`
//         const endHour = currentHour + duration/60
//         const endTime = `${Math.floor(endHour).toString().padStart(2,'0')}:${((endHour%1)*60).toString().padStart(2,'0')}`
//         slots.push(`${dayKey} - ${startTime} to ${endTime}`)
//         currentHour += duration/60
//       }
//     })
//     setValue('availability', { ...availability, timeSlots: slots })
//     return slots
//   }

//   const availableDays = getDaysForSelectedMonths()

//   return (
//     <div className="space-y-8">
//       <h2 className="text-2xl font-semibold text-foreground">Specialities, Availability & Consent</h2>
//       <p className="text-muted-foreground text-sm">Select your specialities and set your availability</p>

//       {/* Specialities */}
//       <div>
//         <label className="block text-sm font-semibold text-foreground mb-2">Specialities <span className="text-destructive">*</span></label>
//         <div className="flex flex-wrap gap-2 p-2 border-2 border-border rounded-xl min-h-[50px] bg-card">
//           {selectedSpecialities.map(spec => (
//             <span key={spec} className="flex items-center gap-1 px-3 py-1 bg-primary text-white rounded-full text-sm font-medium animate-scale-in">
//               {spec}
//               <button type="button" onClick={() => removeSpeciality(spec)} className="bg-white/30 hover:bg-white/50 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">×</button>
//             </span>
//           ))}
//           <input
//             type="text"
//             value={specialityInput}
//             onChange={e => { setSpecialityInput(e.target.value); setShowSpecialityDropdown(true) }}
//             onFocus={() => setShowSpecialityDropdown(true)}
//             onBlur={() => setTimeout(() => setShowSpecialityDropdown(false), 200)}
//             className="flex-1 min-w-[200px] text-sm bg-transparent outline-none"
//             placeholder="Type to search specialities..."
//           />
//         </div>
//         {showSpecialityDropdown && filteredSpecialities.length > 0 && (
//           <div className="absolute z-50 mt-2 w-full max-h-48 overflow-y-auto border-2 border-border rounded-xl bg-card shadow-lg">
//             {filteredSpecialities.filter(s => !selectedSpecialities.includes(s)).map(spec => (
//               <div key={spec} onMouseDown={(e)=>{e.preventDefault(); addSpeciality(spec)}}
//                 className="px-4 py-3 hover:bg-muted hover:text-primary cursor-pointer">{spec}</div>
//             ))}
//           </div>
//         )}
//         {errors.specialities && <span className="text-destructive text-xs mt-1 block">{errors.specialities.message}</span>}
//       </div>

//       {/* Availability Section */}
//       <div className="space-y-6">
//         <h3 className="text-lg font-semibold text-foreground">Availability</h3>

//         {/* Months */}
//         <div className="space-y-2">
//           <label className="block text-sm font-semibold text-foreground">Select Months <span className="text-destructive">*</span></label>
//           <div className="flex flex-wrap gap-2">
//             {MONTHS.map(month => (
//               <button
//                 key={month}
//                 type="button"
//                 onClick={() => toggleMonth(month)}
//                 className={`px-4 py-2 rounded-2xl border-2 font-medium text-sm transition-all ${availability.months?.includes(month) ? 'bg-primary text-white border-primary-dark' : 'bg-card border-border text-muted-foreground hover:border-primary-light hover:-translate-y-1'}`}
//               >
//                 {month}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Days */}
//         {availableDays.length > 0 && (
//           <div className="space-y-2">
//             <label className="block text-sm font-semibold text-foreground">Select Days <span className="text-destructive">*</span></label>
//             <div className="flex flex-wrap gap-2 max-h-72 overflow-y-auto p-2 border-2 border-border rounded-xl bg-muted">
//               {WEEK_DAYS.map(day => (
//                 <button
//                   key={day}
//                   type="button"
//                   onClick={() => toggleDay(day)}
//                   className={`px-4 py-2 rounded-2xl border-2 font-medium text-sm transition-all ${availability.days?.includes(day) ? 'bg-primary text-white border-primary-dark' : 'bg-card border-border text-muted-foreground hover:border-primary-light hover:-translate-y-1'}`}
//                 >
//                   {day}
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Time Periods */}
//         <div className="space-y-2">
//           <label className="block text-sm font-semibold text-foreground">Time Period <span className="text-destructive">*</span></label>
//           <div className="flex flex-wrap gap-2">
//             {TIME_PERIODS.map(period => (
//               <button
//                 key={period}
//                 type="button"
//                 onClick={() => setValue('availability', {...availability, timePeriod: period})}
//                 className={`px-4 py-2 rounded-2xl border-2 font-medium text-sm transition-all ${availability.timePeriod === period ? 'bg-primary text-white border-primary-dark' : 'bg-card border-border text-muted-foreground hover:border-primary-light hover:-translate-y-1'}`}
//               >
//                 {period}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Session Duration */}
//         <div className="space-y-2">
//           <label className="block text-sm font-semibold text-foreground">Session Duration (minutes) <span className="text-destructive">*</span></label>
//           <div className="flex flex-wrap gap-2">
//             {SESSION_DURATIONS.map(duration => (
//               <button
//                 key={duration}
//                 type="button"
//                 onClick={() => setValue('availability', {...availability, sessionDuration: duration})}
//                 className={`px-4 py-2 rounded-2xl border-2 font-medium text-sm transition-all ${availability.sessionDuration === duration ? 'bg-primary text-white border-primary-dark' : 'bg-card border-border text-muted-foreground hover:border-primary-light hover:-translate-y-1'}`}
//               >
//                 {duration} min
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Generate Time Slots */}
//         {availability.days?.length > 0 && availability.timePeriod && availability.sessionDuration && (
//           <div className="space-y-2">
//             <button onClick={generateTimeSlots} className="px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark hover:-translate-y-1 transition-all">Generate Time Slots</button>
//             {availability.timeSlots?.length > 0 && (
//               <div className="p-4 bg-muted rounded-xl space-y-2 max-h-60 overflow-y-auto">
//                 {availability.timeSlots.map((slot, idx) => (
//                   <button key={idx} type="button"
//                     className={`w-full text-left px-3 py-2 rounded-lg border border-border text-sm ${availability.selectedSlots?.includes(slot) ? 'bg-primary text-white border-primary-dark' : 'bg-card text-foreground hover:bg-primary-light'}`}
//                     onClick={() => {
//                       const selected = availability.selectedSlots || []
//                       setValue('availability', {
//                         ...availability,
//                         selectedSlots: selected.includes(slot) ? selected.filter(s => s!==slot) : [...selected, slot]
//                       })
//                     }}
//                   >
//                     {slot}
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       {/* Consent */}
//       <div className="pt-6 border-t-2 border-border">
//         <div className="flex items-start gap-3">
//           <input type="checkbox" id="consent" {...register('consent')} className="w-5 h-5 accent-primary mt-1"/>
//           <label htmlFor="consent" className="text-sm text-foreground">
//             I agree to <a href="/terms" target="_blank" className="underline text-primary">Terms & Conditions</a> and <a href="/privacy" target="_blank" className="underline text-primary">Privacy Policy</a>
//           </label>
//         </div>
//         {errors.consent && <span className="text-destructive text-xs mt-1 block">{errors.consent.message}</span>}
//       </div>
//     </div>
//   )
// }

// export default Step5Specialities


import React, { useState, useMemo } from 'react'
import { format, eachDayOfInterval, startOfMonth, endOfMonth } from 'date-fns'

const SPECIALITIES_LIST = [
  'OCD','PTSD','Anxiety Disorders','Depression','Bipolar Disorder','ADHD',
  'Trauma','Eating Disorders','Substance Abuse','Personality Disorders','Schizophrenia',
  'Autism Spectrum','Learning Disabilities','Grief and Loss','Relationship Issues',
  'Family Therapy','Couples Therapy','Child Psychology','Adolescent Psychology',
  'Geriatric Psychology','Stress Management','Anger Management','Sleep Disorders',
  'Phobias','Panic Disorders'
]

const LANGUAGES_LIST = [
  'English','Urdu','Arabic','French','Spanish','German',
  'Chinese','Hindi','Punjabi','Pashto','Sindhi','Balochi',
  'Turkish','Persian','Russian','Japanese','Korean','Other'
]

const MONTHS = [
  'January','February','March','April','May','June','July','August','September',
  'October','November','December'
]

const WEEK_DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']

const TIME_PERIODS = ['Morning','Noon','Afternoon','Evening','Night']
const SESSION_DURATIONS = ['15','30','45','60']

function Step5Specialities({ register, errors, watch, setValue }) {
  // All hooks MUST be called at the top level of the component
  const [specialityInput, setSpecialityInput] = useState('')
  const [showSpecialityDropdown, setShowSpecialityDropdown] = useState(false)
  const [languageInput, setLanguageInput] = useState('')
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false)
  
  const selectedSpecialities = watch('specialities') || []
  const selectedLanguages = watch('languages') || []
  const availability = watch('availability') || {
    months: [], 
    days: [], 
    timePeriod: '', 
    sessionDuration: '', 
    timeSlots: [],
    selectedSlots: []
  }

  const filteredSpecialities = useMemo(() => {
    if (!specialityInput) return SPECIALITIES_LIST
    return SPECIALITIES_LIST.filter(s =>
      s.toLowerCase().includes(specialityInput.toLowerCase())
    )
  }, [specialityInput])

  const filteredLanguages = useMemo(() => {
    if (!languageInput) return LANGUAGES_LIST
    return LANGUAGES_LIST.filter(lang =>
      lang.toLowerCase().includes(languageInput.toLowerCase())
    )
  }, [languageInput])

  const addSpeciality = (speciality) => {
    if (!selectedSpecialities.includes(speciality)) {
      setValue('specialities', [...selectedSpecialities, speciality])
    }
    setSpecialityInput('')
    setShowSpecialityDropdown(false)
  }

  const removeSpeciality = (speciality) => {
    setValue(
      'specialities',
      selectedSpecialities.filter((s) => s !== speciality)
    )
  }

  const addLanguage = (language) => {
    if (!selectedLanguages.includes(language)) {
      setValue('languages', [...selectedLanguages, language])
    }
    setLanguageInput('')
    setShowLanguageDropdown(false)
  }

  const removeLanguage = (language) => {
    setValue(
      'languages',
      selectedLanguages.filter((l) => l !== language)
    )
  }

  const toggleMonth = (month) => {
    const currentMonths = availability.months || []
    if (currentMonths.includes(month)) {
      setValue('availability', { ...availability, months: currentMonths.filter(m => m !== month), days: [] })
    } else {
      setValue('availability', { ...availability, months: [...currentMonths, month] })
    }
  }

  const getDaysForSelectedMonths = () => {
    if (!availability.months || availability.months.length === 0) return []
    const currentYear = new Date().getFullYear()
    const days = []

    availability.months.forEach((monthName) => {
      const monthIndex = MONTHS.indexOf(monthName)
      if (monthIndex === -1) return
      const monthStart = startOfMonth(new Date(currentYear, monthIndex, 1))
      const monthEnd = endOfMonth(monthStart)
      const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd })

      monthDays.forEach((day) => {
        const dayKey = format(day, 'yyyy-MM-dd')
        const dayName = format(day, 'EEEE')
        const dayDate = format(day, 'd')
        days.push({ key: dayKey, label: `${dayName}, ${dayDate}`, date: day })
      })
    })
    return days
  }

  const toggleDay = (dayKey) => {
    const currentDays = availability.days || []
    if (currentDays.includes(dayKey)) {
      setValue('availability', { ...availability, days: currentDays.filter(d => d !== dayKey) })
    } else {
      setValue('availability', { ...availability, days: [...currentDays, dayKey] })
    }
  }

  const generateTimeSlots = () => {
    if (!availability.days || availability.days.length === 0 || !availability.timePeriod || !availability.sessionDuration) return []
    const slots = []
    const duration = parseInt(availability.sessionDuration)
    const periodRanges = {
      Morning: { start: 8, end: 12 },
      Noon: { start: 12, end: 14 },
      Afternoon: { start: 14, end: 17 },
      Evening: { start: 17, end: 20 },
      Night: { start: 20, end: 22 }
    }
    const range = periodRanges[availability.timePeriod]
    if (!range) return []

    availability.days.forEach((dayKey) => {
      let currentHour = range.start
      while (currentHour + duration/60 <= range.end) {
        const startTime = `${Math.floor(currentHour).toString().padStart(2,'0')}:${((currentHour%1)*60).toString().padStart(2,'0')}`
        const endHour = currentHour + duration/60
        const endTime = `${Math.floor(endHour).toString().padStart(2,'0')}:${((endHour%1)*60).toString().padStart(2,'0')}`
        slots.push(`${dayKey} - ${startTime} to ${endTime}`)
        currentHour += duration/60
      }
    })
    setValue('availability', { ...availability, timeSlots: slots })
    return slots
  }

  const availableDays = getDaysForSelectedMonths()

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-semibold text-foreground">Specialities, Languages & Availability</h2>
      <p className="text-muted-foreground text-sm">Select your specialities, languages, and set your availability</p>

      {/* Specialities */}
      <div className="relative">
        <label className="block text-sm font-semibold text-foreground mb-2">Specialities <span className="text-destructive">*</span></label>
        <div className="flex flex-wrap gap-2 p-2 border-2 border-border rounded-xl min-h-[50px] bg-card">
          {selectedSpecialities.map(spec => (
            <span key={spec} className="flex items-center gap-1 px-3 py-1 bg-primary text-white rounded-full text-sm font-medium animate-scale-in">
              {spec}
              <button type="button" onClick={() => removeSpeciality(spec)} className="bg-white/30 hover:bg-white/50 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">×</button>
            </span>
          ))}
          <input
            type="text"
            value={specialityInput}
            onChange={e => { setSpecialityInput(e.target.value); setShowSpecialityDropdown(true) }}
            onFocus={() => setShowSpecialityDropdown(true)}
            onBlur={() => setTimeout(() => setShowSpecialityDropdown(false), 200)}
            className="flex-1 min-w-[200px] text-sm bg-transparent outline-none"
            placeholder="Type to search specialities..."
          />
        </div>
        {showSpecialityDropdown && filteredSpecialities.length > 0 && (
          <div className="absolute z-50 mt-2 w-full max-h-48 overflow-y-auto border-2 border-border rounded-xl bg-card shadow-lg">
            {filteredSpecialities.filter(s => !selectedSpecialities.includes(s)).map(spec => (
              <div key={spec} onMouseDown={(e)=>{e.preventDefault(); addSpeciality(spec)}}
                className="px-4 py-3 hover:bg-muted hover:text-primary cursor-pointer">{spec}</div>
            ))}
          </div>
        )}
        {errors.specialities && <span className="text-destructive text-xs mt-1 block">{errors.specialities.message}</span>}
      </div>

      {/* Languages */}
      <div className="relative">
        <label className="block text-sm font-semibold text-foreground mb-2">Languages Spoken <span className="text-destructive">*</span></label>
        <div className="flex flex-wrap gap-2 p-2 border-2 border-border rounded-xl min-h-[50px] bg-card">
          {selectedLanguages.map(lang => (
            <span key={lang} className="flex items-center gap-1 px-3 py-1 bg-primary text-white rounded-full text-sm font-medium">
              {lang}
              <button type="button" onClick={() => removeLanguage(lang)} className="bg-white/30 hover:bg-white/50 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">×</button>
            </span>
          ))}
          <input
            type="text"
            value={languageInput}
            onChange={e => { setLanguageInput(e.target.value); setShowLanguageDropdown(true) }}
            onFocus={() => setShowLanguageDropdown(true)}
            onBlur={() => setTimeout(() => setShowLanguageDropdown(false), 200)}
            className="flex-1 min-w-[200px] text-sm bg-transparent outline-none"
            placeholder="Type to search languages..."
          />
        </div>
        {showLanguageDropdown && filteredLanguages.length > 0 && (
          <div className="absolute z-50 mt-2 w-full max-h-48 overflow-y-auto border-2 border-border rounded-xl bg-card shadow-lg">
            {filteredLanguages.filter(l => !selectedLanguages.includes(l)).map(lang => (
              <div key={lang} onMouseDown={(e)=>{e.preventDefault(); addLanguage(lang)}}
                className="px-4 py-3 hover:bg-muted hover:text-primary cursor-pointer">{lang}</div>
            ))}
          </div>
        )}
        {errors.languages && <span className="text-destructive text-xs mt-1 block">{errors.languages.message}</span>}
      </div>

      {/* Availability Section */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-foreground">Availability</h3>

        {/* Months */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-foreground">Select Months <span className="text-destructive">*</span></label>
          <div className="flex flex-wrap gap-2">
            {MONTHS.map(month => (
              <button
                key={month}
                type="button"
                onClick={() => toggleMonth(month)}
                className={`px-4 py-2 rounded-2xl border-2 font-medium text-sm transition-all ${availability.months?.includes(month) ? 'bg-primary text-white border-primary-dark' : 'bg-card border-border text-muted-foreground hover:border-primary-light hover:-translate-y-1'}`}
              >
                {month}
              </button>
            ))}
          </div>
        </div>

        {/* Days */}
        {availableDays.length > 0 && (
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-foreground">Select Days <span className="text-destructive">*</span></label>
            <div className="flex flex-wrap gap-2 max-h-72 overflow-y-auto p-2 border-2 border-border rounded-xl bg-muted">
              {WEEK_DAYS.map(day => (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={`px-4 py-2 rounded-2xl border-2 font-medium text-sm transition-all ${availability.days?.includes(day) ? 'bg-primary text-white border-primary-dark' : 'bg-card border-border text-muted-foreground hover:border-primary-light hover:-translate-y-1'}`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Time Periods */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-foreground">Time Period <span className="text-destructive">*</span></label>
          <div className="flex flex-wrap gap-2">
            {TIME_PERIODS.map(period => (
              <button
                key={period}
                type="button"
                onClick={() => setValue('availability', {...availability, timePeriod: period})}
                className={`px-4 py-2 rounded-2xl border-2 font-medium text-sm transition-all ${availability.timePeriod === period ? 'bg-primary text-white border-primary-dark' : 'bg-card border-border text-muted-foreground hover:border-primary-light hover:-translate-y-1'}`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {/* Session Duration */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-foreground">Session Duration (minutes) <span className="text-destructive">*</span></label>
          <div className="flex flex-wrap gap-2">
            {SESSION_DURATIONS.map(duration => (
              <button
                key={duration}
                type="button"
                onClick={() => setValue('availability', {...availability, sessionDuration: duration})}
                className={`px-4 py-2 rounded-2xl border-2 font-medium text-sm transition-all ${availability.sessionDuration === duration ? 'bg-primary text-white border-primary-dark' : 'bg-card border-border text-muted-foreground hover:border-primary-light hover:-translate-y-1'}`}
              >
                {duration} min
              </button>
            ))}
          </div>
        </div>

        {/* Generate Time Slots */}
        {availability.days?.length > 0 && availability.timePeriod && availability.sessionDuration && (
          <div className="space-y-2">
            <button type="button" onClick={generateTimeSlots} className="px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark hover:-translate-y-1 transition-all">
              Generate Time Slots
            </button>
            {availability.timeSlots?.length > 0 && (
              <div className="p-4 bg-muted rounded-xl space-y-2 max-h-60 overflow-y-auto">
                {availability.timeSlots.map((slot, idx) => (
                  <button key={idx} type="button"
                    className={`w-full text-left px-3 py-2 rounded-lg border border-border text-sm ${availability.selectedSlots?.includes(slot) ? 'bg-primary text-white border-primary-dark' : 'bg-card text-foreground hover:bg-primary-light'}`}
                    onClick={() => {
                      const selected = availability.selectedSlots || []
                      setValue('availability', {
                        ...availability,
                        selectedSlots: selected.includes(slot) ? selected.filter(s => s!==slot) : [...selected, slot]
                      })
                    }}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Consent */}
      <div className="pt-6 border-t-2 border-border">
        <div className="flex items-start gap-3">
          <input type="checkbox" id="consent" {...register('consent')} className="w-5 h-5 accent-primary mt-1"/>
          <label htmlFor="consent" className="text-sm text-foreground">
            I agree to <a href="/terms" target="_blank" className="underline text-primary">Terms & Conditions</a> and <a href="/privacy" target="_blank" className="underline text-primary">Privacy Policy</a>
          </label>
        </div>
        {errors.consent && <span className="text-destructive text-xs mt-1 block">{errors.consent.message}</span>}
      </div>
    </div>
  )
}

export default Step5Specialities