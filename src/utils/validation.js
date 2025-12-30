import { z } from 'zod'

const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const cnicRegex = /^\d{5}-\d{7}-\d{1}$/

export const registrationSchema = z.object({
  // Step 1 - All optional (can skip step, but validate if provided)
  fullName: z.string().optional().refine(
    (val) => !val || val.length >= 2,
    { message: 'Full name must be at least 2 characters' }
  ),
  dateOfBirth: z.string().optional().refine(
    (date) => {
      if (!date || date === '' || date === 'current') return true
      const dob = new Date(date)
      const maxDate = new Date('2010-12-31')
      return dob <= maxDate
    },
    { message: 'Date of birth must be before 2011' }
  ),
  age: z.string().optional().refine(
    (val) => !val || /^\d+$/.test(val),
    { message: 'Age must be a number' }
  ),
  gender: z.string().optional(),
  email: z.string().optional().refine(
    (val) => !val || emailRegex.test(val),
    { message: 'Invalid email format' }
  ),
  phone: z.string().optional().refine(
    (val) => !val || phoneRegex.test(val),
    { message: 'Invalid phone format' }
  ),
  mobile: z.string().optional(),
  landline: z.string().optional(),
  emergencyContact: z.string().optional(),
  cnicNumber: z.string().optional(),
  bloodGroup: z.string().optional(),
  address: z.object({
    street: z.string().optional(),
    city: z.string().optional(),
    country: z.string().optional(),
  }).optional(),
  nationality: z.string().optional(),

  // Step 2 - All optional (can skip step, but validate if provided)
  cnicFormatted: z.string().optional().refine(
    (val) => !val || cnicRegex.test(val),
    { message: 'CNIC must be in format 35xxx-xxxxxxx-x' }
  ),
  cnicDocument: z
    .any()
    .optional()
    .refine(
      (file) => {
        if (!file) return true
        if (!(file instanceof File)) return false
        return file.size <= 1024 * 1024
      },
      'File size must be less than 1MB'
    )
    .refine(
      (file) => {
        if (!file) return true
        if (!(file instanceof File)) return false
        return ['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)
      },
      'File must be PDF, JPG, or PNG'
    ),

  // Step 3 - All optional (can skip step)
  education: z
    .array(
      z.object({
        degreeTitle: z.string().optional(),
        instituteName: z.string().optional(),
        startDate: z.string().optional(),
        endDate: z.string().optional(),
        grade: z.string().optional(),
        degreeFile: z
          .union([z.instanceof(File), z.null(), z.string()])
          .refine(
            (file) => {
              if (!file || file === 'current') return true
              if (!(file instanceof File)) return true
              return file.size <= 1024 * 1024
            },
            'File size must be less than 1MB'
          )
          .optional(),
      })
    )
    .optional(),

  // Step 4 - All optional (can skip step)
  experience: z.array(
    z.object({
      organizationName: z.string().optional(),
      designation: z.string().optional(),
      startDate: z.string().optional(),
      endDate: z.string().optional(),
      currentlyWorking: z.boolean().default(false),
      experienceCertificate: z
        .union([z.instanceof(File), z.null(), z.string()])
        .refine(
          (file) => {
            if (!file || file === 'current') return true
            if (!(file instanceof File)) return true
            return file.size <= 1024 * 1024
          },
          'File size must be less than 1MB'
        )
        .optional(),
    })
  ).optional(),

  certificates: z.array(z.any()).optional(),
  achievements: z.array(z.any()).optional(),
  skills: z.array(z.any()).optional(),
  otherProfessionalInfo: z.array(z.any()).optional(),

  // Step 5 - All optional (can skip step)
  specialities: z.array(z.string()).optional(),
  availability: z.object({
    months: z.array(z.string()).optional(),
    days: z.array(z.string()).optional(),
    timePeriod: z.string().optional(),
    sessionDuration: z.string().optional(),
    timeSlots: z.array(z.string()).optional(),
  }).optional(),
  consent: z.boolean().optional(),
})

