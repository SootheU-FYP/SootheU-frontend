// import React, { useState } from 'react'
// import CalendarPicker from '../CalendarPicker'

// function Step1PersonalInfo({ register, errors, watch, setValue }) {
//   const [showOptionalFields, setShowOptionalFields] = useState({
//     mobile: false,
//     landline: false,
//     emergencyContact: false,
//   })

//   const dateOfBirth = watch('dateOfBirth')

//   const LANGUAGES_LIST = [
//     'English','Urdu','Arabic','French','Spanish',
//     'German','Chinese','Hindi','Punjabi','Other',
//   ]

//   const selectedLanguages = watch('languages') || []
//   const [languageInput, setLanguageInput] = useState('')
//   const [showLanguageDropdown, setShowLanguageDropdown] = useState(false)

//   const toggleOptionalField = (field) => {
//     setShowOptionalFields(prev => ({ ...prev, [field]: !prev[field] }))
//     if (!showOptionalFields[field]) setValue(field, '')
//   }

//   const inputBase =
//     'w-full px-4 py-3 rounded-xl border-2 bg-background text-foreground transition focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'

//   return (
//     <div className="animate-fade-in">
//       <h2 className="text-2xl font-bold mb-1">Personal Information</h2>
//       <p className="text-sm text-muted-foreground mb-8">
//         Please provide your personal details
//       </p>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

//         {/* Full Name */}
//         <div>
//           <label className="block text-sm font-semibold mb-2">
//             Full Name <span className="text-destructive">*</span>
//           </label>
//           <input
//             {...register('fullName')}
//             className={`${inputBase} ${errors.fullName ? 'border-destructive' : ''}`}
//           />
//         </div>

//         {/* Date of Birth */}
//         <div>
//           <label className="block text-sm font-semibold mb-2">
//             Date of Birth <span className="text-destructive">*</span>
//           </label>
//           <CalendarPicker
//             value={dateOfBirth}
//             onChange={(d) => setValue('dateOfBirth', d)}
//           />
//         </div>

//         {/* Age */}
//         <div>
//           <label className="block text-sm font-semibold mb-2">
//             Age <span className="text-destructive">*</span>
//           </label>
//           <input
//             type="number"
//             {...register('age')}
//             className={`${inputBase} ${errors.age ? 'border-destructive' : ''}`}
//           />
//         </div>

//         {/* Gender */}
//         <div>
//           <label className="block text-sm font-semibold mb-2">
//             Gender <span className="text-destructive">*</span>
//           </label>
//           <select {...register('gender')} className={inputBase}>
//             <option value="">Select gender</option>
//             <option value="male">Male</option>
//             <option value="female">Female</option>
//             <option value="other">Other</option>
//             <option value="prefer-not-to-say">Prefer not to say</option>
//           </select>
//         </div>

//         {/* Email */}
//         <div>
//           <label className="block text-sm font-semibold mb-2">
//             Email <span className="text-destructive">*</span>
//           </label>
//           <input {...register('email')} className={inputBase} />
//         </div>

//         {/* Phone */}
//         <div>
//           <label className="block text-sm font-semibold mb-2">
//             Phone <span className="text-destructive">*</span>
//           </label>
//           <input {...register('phone')} className={inputBase} />
//         </div>

//         {/* CNIC */}
//         <div>
//           <label className="block text-sm font-semibold mb-2">
//             CNIC Number <span className="text-destructive">*</span>
//           </label>
//           <input {...register('cnicNumber')} className={inputBase} />
//         </div>

//         {/* Nationality */}
//         <div>
//           <label className="block text-sm font-semibold mb-2">
//             Nationality <span className="text-destructive">*</span>
//           </label>
//           <input {...register('nationality')} className={inputBase} />
//         </div>

//         {/* Address – Full Width */}
//         <div className="md:col-span-2">
//           <label className="block text-sm font-semibold mb-2">
//             Street Address <span className="text-destructive">*</span>
//           </label>
//           <input {...register('address.street')} className={inputBase} />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold mb-2">
//             City <span className="text-destructive">*</span>
//           </label>
//           <input {...register('address.city')} className={inputBase} />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold mb-2">
//             Country <span className="text-destructive">*</span>
//           </label>
//           <input {...register('address.country')} className={inputBase} />
//         </div>

//         {/* Languages */}
//         <div className="md:col-span-2">
//           <label className="block text-sm font-semibold mb-2">
//             Languages <span className="text-destructive">*</span>
//           </label>

//           <div className="flex flex-wrap gap-2 p-3 border-2 rounded-xl bg-muted">
//             {selectedLanguages.map(lang => (
//               <span key={lang} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
//                 {lang}
//                 <button
//                   type="button"
//                   className="ml-2"
//                   onClick={() =>
//                     setValue('languages', selectedLanguages.filter(l => l !== lang))
//                   }
//                 >
//                   ×
//                 </button>
//               </span>
//             ))}
//             <input
//               value={languageInput}
//               onChange={(e) => {
//                 setLanguageInput(e.target.value)
//                 setShowLanguageDropdown(true)
//               }}
//               className="flex-1 bg-transparent outline-none"
//               placeholder="Type to search..."
//             />
//           </div>
//         </div>

//         {/* Emergency Contact Toggle */}
//         <div className="md:col-span-2">
//           <button
//             type="button"
//             onClick={() => toggleOptionalField('emergencyContact')}
//             className="text-sm font-semibold text-primary"
//           >
//             + Add Emergency Contact
//           </button>

//           {showOptionalFields.emergencyContact && (
//             <input
//               {...register('emergencyContact')}
//               className={`${inputBase} mt-3`}
//               placeholder="Emergency contact number"
//             />
//           )}
//         </div>

//       </div>
//     </div>
//   )
// }

// export default Step1PersonalInfo

import React, { useState } from 'react';
import CalendarPicker from '../CalendarPicker';
import { useTherapist } from '../../context/TherapistContext';
import { Lock } from 'lucide-react';

const inputCls = (err, locked) =>
  `w-full px-4 py-3 rounded-xl border-2 bg-background text-foreground transition
   focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
   ${err    ? 'border-destructive'                 : 'border-border'}
   ${locked ? 'opacity-60 cursor-not-allowed bg-muted' : ''}`;

function Field({ label, required, children, error }) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">
        {label}{required && <span className="text-destructive ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-destructive text-xs mt-1">{error}</p>}
    </div>
  );
}

export default function Step1PersonalInfo({ register, errors, watch, setValue }) {
  const { isLocked } = useTherapist();
  const locked = isLocked('personal');

  const [showEmergency, setShowEmergency] = useState(!!watch('emergencyContact'));
  const dateOfBirth = watch('dateOfBirth');

  return (
    <div>
      {locked && (
        <div className="mb-6 flex items-center gap-2 rounded-xl bg-amber-50 dark:bg-amber-900/20
                        border border-amber-200 dark:border-amber-700 px-4 py-3 text-sm text-amber-700 dark:text-amber-400">
          <Lock className="w-4 h-4 shrink-0" />
          <span>
            Core identity fields are locked after first submission to protect your record.
            Contact support if you need changes.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <Field label="Full Name" required error={errors.fullName?.message}>
          <input
            {...register('fullName')}
            readOnly={locked}
            className={inputCls(errors.fullName, locked)}
            placeholder="Dr. Jane Smith"
          />
        </Field>

        <Field label="Date of Birth" required error={errors.dateOfBirth?.message}>
          {locked ? (
            <div className={inputCls(false, true)}>
              {watch('dateOfBirth') || '—'}
            </div>
          ) : (
            <CalendarPicker
              value={dateOfBirth}
              onChange={(d) => setValue('dateOfBirth', d)}
              maxDate={new Date('2010-12-31').toISOString().split('T')[0]}
            />
          )}
        </Field>

        <Field label="Age" error={errors.age?.message}>
          <input
            type="number"
            {...register('age')}
            readOnly={locked}
            className={inputCls(errors.age, locked)}
            placeholder="30"
          />
        </Field>

        <Field label="Gender" error={errors.gender?.message}>
          <select
            {...register('gender')}
            disabled={locked}
            className={inputCls(errors.gender, locked)}
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer-not-to-say">Prefer not to say</option>
          </select>
        </Field>

        <Field label="Email" required error={errors.email?.message}>
          <input
            {...register('email')}
            readOnly={locked}
            className={inputCls(errors.email, locked)}
            placeholder="jane@example.com"
          />
        </Field>

        <Field label="Phone" required error={errors.phone?.message}>
          <input
            {...register('phone')}
            readOnly={locked}
            className={inputCls(errors.phone, locked)}
            placeholder="+92 300 1234567"
          />
        </Field>

        <Field label="CNIC Number" error={errors.cnicNumber?.message}>
          <input
            {...register('cnicNumber')}
            readOnly={locked}
            className={inputCls(errors.cnicNumber, locked)}
            placeholder="35xxx-xxxxxxx-x"
          />
        </Field>

        <Field label="Blood Group">
          <select
            {...register('bloodGroup')}
            disabled={locked}
            className={inputCls(false, locked)}
          >
            <option value="">Select blood group</option>
            {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </Field>

        <Field label="Nationality" error={errors.nationality?.message}>
          <input
            {...register('nationality')}
            readOnly={locked}
            className={inputCls(errors.nationality, locked)}
            placeholder="Pakistani"
          />
        </Field>

        {/* Address */}
        <div className="md:col-span-2">
          <Field label="Street Address" error={errors.address?.street?.message}>
            <input
              {...register('address.street')}
              readOnly={locked}
              className={inputCls(errors.address?.street, locked)}
              placeholder="123 Main Street"
            />
          </Field>
        </div>

        <Field label="City" error={errors.address?.city?.message}>
          <input
            {...register('address.city')}
            readOnly={locked}
            className={inputCls(errors.address?.city, locked)}
            placeholder="Lahore"
          />
        </Field>

        <Field label="Country" error={errors.address?.country?.message}>
          <input
            {...register('address.country')}
            readOnly={locked}
            className={inputCls(errors.address?.country, locked)}
            placeholder="Pakistan"
          />
        </Field>

        {/* Optional: emergency contact */}
        <div className="md:col-span-2">
          {!showEmergency && !locked && (
            <button
              type="button"
              onClick={() => setShowEmergency(true)}
              className="text-sm text-primary font-medium hover:underline"
            >
              + Add Emergency Contact (optional)
            </button>
          )}
          {showEmergency && (
            <Field label="Emergency Contact">
              <input
                {...register('emergencyContact')}
                readOnly={locked}
                className={inputCls(false, locked)}
                placeholder="+92 300 0000000"
              />
            </Field>
          )}
        </div>

      </div>
    </div>
  );
}