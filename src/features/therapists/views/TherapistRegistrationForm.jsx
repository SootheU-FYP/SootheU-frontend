import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registrationSchema } from '../../../utils/validation'
import ProgressBar from '../components/ProgressBar'
import Step1PersonalInfo from '../components/steps/Step1PersonalInfo'
import Step2CNICVerification from '../components/steps/Step2CNICVerification'
import Step3Education from '../components/steps/Step3Education'
import Step4Experience from '../components/steps/Step4Experience'
import Step5Specialities from '../components/steps/Step5Specialities'
import { useNavigate } from 'react-router-dom'

const TOTAL_STEPS = 5
export default function TherapistRegistrationForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({})
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    watch,
    setValue,
    control,
  } = useForm({
    resolver: zodResolver(registrationSchema),
    mode: 'onChange',
    defaultValues: {
      // Step 1
      fullName: '',
      dateOfBirth: '',
      age: '',
      gender: '',
      email: '',
      phone: '',
      mobile: '',
      landline: '',
      emergencyContact: '',
      cnicNumber: '',
      bloodGroup: '',
      address: {
        street: '',
        city: '',
        country: '',
      },
      nationality: '',
      // Step 2
      cnicFormatted: '',
      cnicDocument: undefined,
      // Step 3
      education: [
        {
          degreeTitle: '',
          instituteName: '',
          startDate: '',
          endDate: '',
          grade: '',
          degreeFile: null,
        },
      ],
      // Step 4
      experience: [],
      certificates: [],
      achievements: [],
      skills: [],
      otherProfessionalInfo: [],
      // Step 5
      specialities: [],
      availability: {
        months: [],
        days: [],
        timePeriod: '',
        sessionDuration: '',
        timeSlots: [],
      },
      consent: false,
    },
  })

  const dob = watch('dateOfBirth')

React.useEffect(() => {
  if (!dob) return

  const birthDate = new Date(dob)
  const today = new Date()

  let age = today.getFullYear() - birthDate.getFullYear()
  const m = today.getMonth() - birthDate.getMonth()

  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }

  setValue('age', age)
}, [dob, setValue])


  const updateFormData = (stepData) => {
    setFormData((prev) => ({ ...prev, ...stepData }))
  }

  const [warnedSteps, setWarnedSteps] = useState([])


  const nextStep = async () => {
    // Allow skipping steps - only validate if user has entered data
    const fieldsToValidate = getFieldsForStep(currentStep)
    const isValid = await trigger(fieldsToValidate)
    if (!isValid && !warnedSteps.includes(currentStep)) {
        alert('You are moving forward without completing this step. Data may be discarded.')
        setWarnedSteps(prev => [...prev, currentStep])
        return
    }
    // Allow proceeding even if validation fails (step can be skipped)
    // But show errors if user has entered invalid data
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const getFieldsForStep = (step) => {
    switch (step) {
      case 1:
        return [
          'fullName',
          'dateOfBirth',
          'age',
          'gender',
          'email',
          'phone',
          'cnicNumber',
          'bloodGroup',
          'address.street',
          'address.city',
          'address.country',
          'nationality',
        ]
      case 2:
        return ['cnicFormatted', 'cnicDocument']
      case 3:
        return ['education']
      case 4:
        return ['experience']
      case 5:
        return ['specialities', 'availability', 'consent']
      default:
        return []
    }
  }

  const onSubmit = async (data) => {
    // Filter out empty/undefined values before saving
    const cleanedData = Object.fromEntries(
      Object.entries(data).filter(([_, value]) => {
        if (value === null || value === undefined || value === '') return false
        if (typeof value === 'object' && !Array.isArray(value)) {
          return Object.values(value).some(v => v !== null && v !== undefined && v !== '')
        }
        if (Array.isArray(value)) {
          return value.length > 0 && value.some(v => {
            if (typeof v === 'object') {
              return Object.values(v).some(v2 => v2 !== null && v2 !== undefined && v2 !== '')
            }
            return v !== null && v !== undefined && v !== ''
          })
        }
        return true
      })
      
    )

    console.log('Form submitted (cleaned data):', cleanedData)
    // Here you would typically send cleanedData to backend
    // Only completed steps will have data
    // window.location.href = '/dashboard'
    try {
    console.log('Form submitted (cleaned data):', cleanedData)

    // 🔹 API call goes here
    // await registerTherapist(cleanedData)

    // 🔹 Navigate after successful submit
    navigate('/therapist/dashboard')
  } catch (error) {
    console.error('Registration failed:', error)
  }
  }

  const renderStep = () => {
    const commonProps = {
      register,
      errors,
      watch,
      setValue,
      control,
      updateFormData,
    }

    switch (currentStep) {
      case 1:
        return <Step1PersonalInfo {...commonProps} />
      case 2:
        return <Step2CNICVerification {...commonProps} />
      case 3:
        return <Step3Education {...commonProps} />
      case 4:
        return <Step4Experience {...commonProps} />
      case 5:
        return <Step5Specialities {...commonProps} />
      default:
        return null
    }
  }
  return (
    <div className="w-full max-w-[900px] mx-auto px-4 my-7">
      <div className="bg-card rounded-2xl p-10 shadow-soft animate-fade-up md:p-6">
        <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
          Therapist Registration
        </h1>

        <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8">
          <div className="min-h-[400px] animate-fade-in">
            {renderStep()}
          </div>

          <p className="text-xs text-muted-foreground opacity-70 mt-4 text-center italic">
            * You can skip any step, but incomplete data will not be saved
          </p>

          <div className="flex justify-between mt-10 pt-6 border-t border-border md:flex-col md:gap-3">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={prevStep}
                className="
                  px-8 py-3 rounded-xl font-semibold
                  bg-secondary text-secondary-foreground
                  border-2 border-border
                  transition-all duration-300
                  hover:bg-muted hover:-translate-y-0.5
                  disabled:opacity-50 disabled:cursor-not-allowed
                "
              >
                Previous
              </button>
            )}

            {currentStep < TOTAL_STEPS ? (
              <button
                type="button"
                onClick={nextStep}
                className="
                  px-8 py-3 rounded-xl font-semibold
                  bg-primary text-primary-foreground ml-auto
                  transition-all duration-300
                  hover:bg-primary-dark hover:-translate-y-0.5 hover:shadow-lg
                  active:translate-y-0
                  md:ml-0
                "
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                className="
                  px-8 py-3 rounded-xl font-semibold
                  bg-primary text-primary-foreground ml-auto
                  transition-all duration-300
                  hover:bg-primary-dark hover:-translate-y-0.5 hover:shadow-lg
                  active:translate-y-0
                  md:ml-0
                "
              >
                Submit
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
