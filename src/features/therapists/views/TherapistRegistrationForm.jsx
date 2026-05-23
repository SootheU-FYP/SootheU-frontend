// import React, { useState } from 'react'
// import { useForm } from 'react-hook-form'
// import { zodResolver } from '@hookform/resolvers/zod'
// import { registrationSchema } from '../../../utils/validation'
// import ProgressBar from '../components/ProgressBar'
// import Step1PersonalInfo from '../components/steps/Step1PersonalInfo'
// import Step2CNICVerification from '../components/steps/Step2CNICVerification'
// import Step3Education from '../components/steps/Step3Education'
// import Step4Experience from '../components/steps/Step4Experience'
// import Step5Specialities from '../components/steps/Step5Specialities'
// import { useNavigate } from 'react-router-dom'

// const TOTAL_STEPS = 5
// export default function TherapistRegistrationForm() {
//   const [currentStep, setCurrentStep] = useState(1)
//   const [formData, setFormData] = useState({})
//   const navigate = useNavigate()
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     trigger,
//     watch,
//     setValue,
//     control,
//   } = useForm({
//     resolver: zodResolver(registrationSchema),
//     mode: 'onChange',
//     defaultValues: {
//       // Step 1
//       fullName: '',
//       dateOfBirth: '',
//       age: '',
//       gender: '',
//       email: '',
//       phone: '',
//       mobile: '',
//       landline: '',
//       emergencyContact: '',
//       cnicNumber: '',
//       bloodGroup: '',
//       address: {
//         street: '',
//         city: '',
//         country: '',
//       },
//       nationality: '',
//       // Step 2
//       cnicFormatted: '',
//       cnicDocument: undefined,
//       // Step 3
//       education: [
//         {
//           degreeTitle: '',
//           instituteName: '',
//           startDate: '',
//           endDate: '',
//           grade: '',
//           degreeFile: null,
//         },
//       ],
//       // Step 4
//       experience: [],
//       certificates: [],
//       achievements: [],
//       skills: [],
//       otherProfessionalInfo: [],
//       // Step 5
//       specialities: [],
//       availability: {
//         months: [],
//         days: [],
//         timePeriod: '',
//         sessionDuration: '',
//         timeSlots: [],
//       },
//       consent: false,
//     },
//   })

//   const dob = watch('dateOfBirth')

// React.useEffect(() => {
//   if (!dob) return

//   const birthDate = new Date(dob)
//   const today = new Date()

//   let age = today.getFullYear() - birthDate.getFullYear()
//   const m = today.getMonth() - birthDate.getMonth()

//   if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
//     age--
//   }

//   setValue('age', age)
// }, [dob, setValue])


//   const updateFormData = (stepData) => {
//     setFormData((prev) => ({ ...prev, ...stepData }))
//   }

//   const [warnedSteps, setWarnedSteps] = useState([])


//   const nextStep = async () => {
//     // Allow skipping steps - only validate if user has entered data
//     const fieldsToValidate = getFieldsForStep(currentStep)
//     const isValid = await trigger(fieldsToValidate)
//     if (!isValid && !warnedSteps.includes(currentStep)) {
//         alert('You are moving forward without completing this step. Data may be discarded.')
//         setWarnedSteps(prev => [...prev, currentStep])
//         return
//     }
//     // Allow proceeding even if validation fails (step can be skipped)
//     // But show errors if user has entered invalid data
//     if (currentStep < TOTAL_STEPS) {
//       setCurrentStep((prev) => prev + 1)
//     }
//   }

//   const prevStep = () => {
//     if (currentStep > 1) {
//       setCurrentStep((prev) => prev - 1)
//     }
//   }

//   const getFieldsForStep = (step) => {
//     switch (step) {
//       case 1:
//         return [
//           'fullName',
//           'dateOfBirth',
//           'age',
//           'gender',
//           'email',
//           'phone',
//           'cnicNumber',
//           'bloodGroup',
//           'address.street',
//           'address.city',
//           'address.country',
//           'nationality',
//         ]
//       case 2:
//         return ['cnicFormatted', 'cnicDocument']
//       case 3:
//         return ['education']
//       case 4:
//         return ['experience']
//       case 5:
//         return ['specialities', 'availability', 'consent']
//       default:
//         return []
//     }
//   }

//   const onSubmit = async (data) => {
//     // Filter out empty/undefined values before saving
//     const cleanedData = Object.fromEntries(
//       Object.entries(data).filter(([_, value]) => {
//         if (value === null || value === undefined || value === '') return false
//         if (typeof value === 'object' && !Array.isArray(value)) {
//           return Object.values(value).some(v => v !== null && v !== undefined && v !== '')
//         }
//         if (Array.isArray(value)) {
//           return value.length > 0 && value.some(v => {
//             if (typeof v === 'object') {
//               return Object.values(v).some(v2 => v2 !== null && v2 !== undefined && v2 !== '')
//             }
//             return v !== null && v !== undefined && v !== ''
//           })
//         }
//         return true
//       })
      
      
//     )

//     console.log('Form submitted (cleaned data):', cleanedData)
//     // Here you would typically send cleanedData to backend
//     // Only completed steps will have data
//     // window.location.href = '/dashboard'
//   }

//   const renderStep = () => {
//     const commonProps = {
//       register,
//       errors,
//       watch,
//       setValue,
//       control,
//       updateFormData,
//     }

//     switch (currentStep) {
//       case 1:
//         return <Step1PersonalInfo {...commonProps} />
//       case 2:
//         return <Step2CNICVerification {...commonProps} />
//       case 3:
//         return <Step3Education {...commonProps} />
//       case 4:
//         return <Step4Experience {...commonProps} />
//       case 5:
//         return <Step5Specialities {...commonProps} />
//       default:
//         return null
//     }
//   }
//   return (
//     <div className="w-full max-w-[900px] mx-auto px-4 my-7">
//       <div className="bg-card rounded-2xl p-10 shadow-soft animate-fade-up md:p-6">
//         <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
//           Therapist Registration
//         </h1>

//         <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />

//         <form onSubmit={handleSubmit(onSubmit)} className="mt-8">
//           <div className="min-h-[400px] animate-fade-in">
//             {renderStep()}
//           </div>

//           <p className="text-xs text-muted-foreground opacity-70 mt-4 text-center italic">
//             * You can skip any step, but incomplete data will not be saved
//           </p>

//           <div className="flex justify-between mt-10 pt-6 border-t border-border md:flex-col md:gap-3">
//             {currentStep > 1 && (
//               <button
//                 type="button"
//                 onClick={prevStep}
//                 className="
//                   px-8 py-3 rounded-xl font-semibold
//                   bg-secondary text-secondary-foreground
//                   border-2 border-border
//                   transition-all duration-300
//                   hover:bg-muted hover:-translate-y-0.5
//                   disabled:opacity-50 disabled:cursor-not-allowed
//                 "
//               >
//                 Previous
//               </button>
//             )}

//             {currentStep < TOTAL_STEPS ? (
//               <button
//                 type="button"
//                 onClick={nextStep}
//                 className="
//                   px-8 py-3 rounded-xl font-semibold
//                   bg-primary text-primary-foreground ml-auto
//                   transition-all duration-300
//                   hover:bg-primary-dark hover:-translate-y-0.5 hover:shadow-lg
//                   active:translate-y-0
//                   md:ml-0
//                 "
//               >
//                 Next
//               </button>
//             ) : (
//               <button
//                 type="submit"
//                 className="
//                   px-8 py-3 rounded-xl font-semibold
//                   bg-primary text-primary-foreground ml-auto
//                   transition-all duration-300
//                   hover:bg-primary-dark hover:-translate-y-0.5 hover:shadow-lg
//                   active:translate-y-0
//                   md:ml-0
//                 "
//               >
//                 Submit
//               </button>
//             )}
//           </div>
//         </form>
//       </div>
//     </div>
//   )
// }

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
import { useAuth } from '../../../context/AuthContext'
import { TherapistController } from '../controller/therapistController'

const TOTAL_STEPS = 5

export default function TherapistRegistrationForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  const navigate = useNavigate()
  const { user } = useAuth()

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
      email: user?.email || '',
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
      languages: [],
      availability: {
        months: [],
        days: [],
        timePeriod: '',
        sessionDuration: '',
        timeSlots: [],
        selectedSlots: [],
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
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
      setSubmitError(null)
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
        return ['specialities', 'consent']
      default:
        return []
    }
  }

  // Convert form data to backend format
  const prepareBackendData = (data) => {
    const backendData = {
      // Basic profile info
      prof_details: JSON.stringify({
        fullName: data.fullName,
        dateOfBirth: data.dateOfBirth,
        age: data.age,
        gender: data.gender,
        phone: data.phone,
        mobile: data.mobile,
        landline: data.landline,
        emergencyContact: data.emergencyContact,
        cnicNumber: data.cnicNumber,
        bloodGroup: data.bloodGroup,
        address: data.address,
        nationality: data.nationality,
        cnicFormatted: data.cnicFormatted,
      }),
      session_charge: data.availability?.sessionCharge || 0,
      session_duration: parseInt(data.availability?.sessionDuration) || 45,
      
      // Specialities (as IDs - you may need to fetch or create these)
      speciality_ids: data.specialities || [],
      language_ids: data.languages || [],
      
      // Nested data for separate API calls
      education: data.education?.filter(edu => edu.degreeTitle && edu.instituteName),
      certificates: data.certificates?.filter(cert => cert.title && cert.issuer),
      achievements: data.achievements?.filter(ach => ach.title),
      skills: data.skills,
      otherProfessionalInfo: data.otherProfessionalInfo,
      availability: data.availability,
    }
    
    return backendData
  }

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    setSubmitError(null)
    
    try {
      // Filter out empty/undefined values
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
      
      console.log('Submitting therapist registration:', cleanedData)
      
      // Prepare data for backend
      const backendData = prepareBackendData(cleanedData)
      
      // Submit to backend using TherapistController
      const result = await TherapistController.submitTherapistProfile(backendData)
      
      console.log('Registration successful:', result)
      
      // Navigate to therapist dashboard on success
      navigate('/therapist/dashboard', { 
        replace: true,
        state: { registrationComplete: true }
      })
      
    } catch (error) {
      console.error('Registration failed:', error)
      
      // Handle different error types
      let errorMessage = 'Failed to submit registration. Please try again.'
      
      if (error.response?.data) {
        // Handle DRF validation errors
        if (typeof error.response.data === 'object') {
          const errors = Object.values(error.response.data).flat()
          errorMessage = errors.join(', ')
        } else {
          errorMessage = error.response.data.message || error.response.data.detail || errorMessage
        }
      } else if (error.message) {
        errorMessage = error.message
      }
      
      setSubmitError(errorMessage)
      
      // Scroll to top to show error
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } finally {
      setIsSubmitting(false)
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
        <p className="text-muted-foreground text-sm mb-6">
          Complete your profile to start offering therapy sessions
        </p>

        <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />

        {/* Error Display */}
        {submitError && (
          <div className="mt-4 p-4 rounded-lg bg-destructive/10 border border-destructive/20 animate-fade-in">
            <div className="flex items-start gap-3">
              <div className="text-destructive text-lg">⚠️</div>
              <div className="flex-1">
                <p className="font-semibold text-destructive">Submission Failed</p>
                <p className="text-sm text-destructive/90">{submitError}</p>
              </div>
              <button
                onClick={() => setSubmitError(null)}
                className="text-destructive hover:text-destructive/80"
              >
                ✕
              </button>
            </div>
          </div>
        )}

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
                disabled={isSubmitting}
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
                disabled={isSubmitting}
                className="
                  px-8 py-3 rounded-xl font-semibold
                  bg-primary text-primary-foreground ml-auto
                  transition-all duration-300
                  hover:bg-primary-dark hover:-translate-y-0.5 hover:shadow-lg
                  active:translate-y-0
                  disabled:opacity-50 disabled:cursor-not-allowed
                  md:ml-0
                "
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  px-8 py-3 rounded-xl font-semibold
                  bg-primary text-primary-foreground ml-auto
                  transition-all duration-300
                  hover:bg-primary-dark hover:-translate-y-0.5 hover:shadow-lg
                  active:translate-y-0
                  disabled:opacity-50 disabled:cursor-not-allowed
                  flex items-center gap-2
                  md:ml-0
                "
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Submitting...
                  </>
                ) : (
                  'Submit Registration'
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}