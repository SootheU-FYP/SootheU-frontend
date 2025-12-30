import React, { useState } from 'react'
import CalendarPicker from '../CalendarPicker'

function Step1PersonalInfo({ register, errors, watch, setValue }) {
  const [showOptionalFields, setShowOptionalFields] = useState({
    mobile: false,
    landline: false,
    emergencyContact: false,
  })

  const dateOfBirth = watch('dateOfBirth')

  const LANGUAGES_LIST = [
    'English','Urdu','Arabic','French','Spanish',
    'German','Chinese','Hindi','Punjabi','Other',
  ]

  const selectedLanguages = watch('languages') || []
  const [languageInput, setLanguageInput] = useState('')
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false)

  const toggleOptionalField = (field) => {
    setShowOptionalFields(prev => ({ ...prev, [field]: !prev[field] }))
    if (!showOptionalFields[field]) setValue(field, '')
  }

  const inputBase =
    'w-full px-4 py-3 rounded-xl border-2 bg-background text-foreground transition focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-1">Personal Information</h2>
      <p className="text-sm text-muted-foreground mb-8">
        Please provide your personal details
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Full Name */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Full Name <span className="text-destructive">*</span>
          </label>
          <input
            {...register('fullName')}
            className={`${inputBase} ${errors.fullName ? 'border-destructive' : ''}`}
          />
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Date of Birth <span className="text-destructive">*</span>
          </label>
          <CalendarPicker
            value={dateOfBirth}
            onChange={(d) => setValue('dateOfBirth', d)}
          />
        </div>

        {/* Age */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Age <span className="text-destructive">*</span>
          </label>
          <input
            type="number"
            {...register('age')}
            className={`${inputBase} ${errors.age ? 'border-destructive' : ''}`}
          />
        </div>

        {/* Gender */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Gender <span className="text-destructive">*</span>
          </label>
          <select {...register('gender')} className={inputBase}>
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer-not-to-say">Prefer not to say</option>
          </select>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Email <span className="text-destructive">*</span>
          </label>
          <input {...register('email')} className={inputBase} />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Phone <span className="text-destructive">*</span>
          </label>
          <input {...register('phone')} className={inputBase} />
        </div>

        {/* CNIC */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            CNIC Number <span className="text-destructive">*</span>
          </label>
          <input {...register('cnicNumber')} className={inputBase} />
        </div>

        {/* Nationality */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Nationality <span className="text-destructive">*</span>
          </label>
          <input {...register('nationality')} className={inputBase} />
        </div>

        {/* Address – Full Width */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-2">
            Street Address <span className="text-destructive">*</span>
          </label>
          <input {...register('address.street')} className={inputBase} />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            City <span className="text-destructive">*</span>
          </label>
          <input {...register('address.city')} className={inputBase} />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Country <span className="text-destructive">*</span>
          </label>
          <input {...register('address.country')} className={inputBase} />
        </div>

        {/* Languages */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-2">
            Languages <span className="text-destructive">*</span>
          </label>

          <div className="flex flex-wrap gap-2 p-3 border-2 rounded-xl bg-muted">
            {selectedLanguages.map(lang => (
              <span key={lang} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                {lang}
                <button
                  type="button"
                  className="ml-2"
                  onClick={() =>
                    setValue('languages', selectedLanguages.filter(l => l !== lang))
                  }
                >
                  ×
                </button>
              </span>
            ))}
            <input
              value={languageInput}
              onChange={(e) => {
                setLanguageInput(e.target.value)
                setShowLanguageDropdown(true)
              }}
              className="flex-1 bg-transparent outline-none"
              placeholder="Type to search..."
            />
          </div>
        </div>

        {/* Emergency Contact Toggle */}
        <div className="md:col-span-2">
          <button
            type="button"
            onClick={() => toggleOptionalField('emergencyContact')}
            className="text-sm font-semibold text-primary"
          >
            + Add Emergency Contact
          </button>

          {showOptionalFields.emergencyContact && (
            <input
              {...register('emergencyContact')}
              className={`${inputBase} mt-3`}
              placeholder="Emergency contact number"
            />
          )}
        </div>

      </div>
    </div>
  )
}

export default Step1PersonalInfo
