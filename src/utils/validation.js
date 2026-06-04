// // import { z } from 'zod'

// // const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/
// // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// // const cnicRegex = /^\d{5}-\d{7}-\d{1}$/

// // export const registrationSchema = z.object({
// //   // Step 1 - All optional (can skip step, but validate if provided)
// //   fullName: z.string().optional().refine(
// //     (val) => !val || val.length >= 2,
// //     { message: 'Full name must be at least 2 characters' }
// //   ),
// //   dateOfBirth: z.string().optional().refine(
// //     (date) => {
// //       if (!date || date === '' || date === 'current') return true
// //       const dob = new Date(date)
// //       const maxDate = new Date('2010-12-31')
// //       return dob <= maxDate
// //     },
// //     { message: 'Date of birth must be before 2011' }
// //   ),
// //   age: z.string().optional().refine(
// //     (val) => !val || /^\d+$/.test(val),
// //     { message: 'Age must be a number' }
// //   ),
// //   gender: z.string().optional(),
// //   email: z.string().optional().refine(
// //     (val) => !val || emailRegex.test(val),
// //     { message: 'Invalid email format' }
// //   ),
// //   phone: z.string().optional().refine(
// //     (val) => !val || phoneRegex.test(val),
// //     { message: 'Invalid phone format' }
// //   ),
// //   mobile: z.string().optional(),
// //   landline: z.string().optional(),
// //   emergencyContact: z.string().optional(),
// //   cnicNumber: z.string().optional(),
// //   bloodGroup: z.string().optional(),
// //   address: z.object({
// //     street: z.string().optional(),
// //     city: z.string().optional(),
// //     country: z.string().optional(),
// //   }).optional(),
// //   nationality: z.string().optional(),

// //   // Step 2 - All optional (can skip step, but validate if provided)
// //   cnicFormatted: z.string().optional().refine(
// //     (val) => !val || cnicRegex.test(val),
// //     { message: 'CNIC must be in format 35xxx-xxxxxxx-x' }
// //   ),
// //   cnicDocument: z
// //     .any()
// //     .optional()
// //     .refine(
// //       (file) => {
// //         if (!file) return true
// //         if (!(file instanceof File)) return false
// //         return file.size <= 1024 * 1024
// //       },
// //       'File size must be less than 1MB'
// //     )
// //     .refine(
// //       (file) => {
// //         if (!file) return true
// //         if (!(file instanceof File)) return false
// //         return ['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)
// //       },
// //       'File must be PDF, JPG, or PNG'
// //     ),

// //   // Step 3 - All optional (can skip step)
// //   education: z
// //     .array(
// //       z.object({
// //         degreeTitle: z.string().optional(),
// //         instituteName: z.string().optional(),
// //         startDate: z.string().optional(),
// //         endDate: z.string().optional(),
// //         grade: z.string().optional(),
// //         degreeFile: z
// //           .union([z.instanceof(File), z.null(), z.string()])
// //           .refine(
// //             (file) => {
// //               if (!file || file === 'current') return true
// //               if (!(file instanceof File)) return true
// //               return file.size <= 1024 * 1024
// //             },
// //             'File size must be less than 1MB'
// //           )
// //           .optional(),
// //       })
// //     )
// //     .optional(),

// //   // Step 4 - All optional (can skip step)
// //   experience: z.array(
// //     z.object({
// //       organizationName: z.string().optional(),
// //       designation: z.string().optional(),
// //       startDate: z.string().optional(),
// //       endDate: z.string().optional(),
// //       currentlyWorking: z.boolean().default(false),
// //       experienceCertificate: z
// //         .union([z.instanceof(File), z.null(), z.string()])
// //         .refine(
// //           (file) => {
// //             if (!file || file === 'current') return true
// //             if (!(file instanceof File)) return true
// //             return file.size <= 1024 * 1024
// //           },
// //           'File size must be less than 1MB'
// //         )
// //         .optional(),
// //     })
// //   ).optional(),

// //   certificates: z.array(z.any()).optional(),
// //   achievements: z.array(z.any()).optional(),
// //   skills: z.array(z.any()).optional(),
// //   otherProfessionalInfo: z.array(z.any()).optional(),

// //   // Step 5 - All optional (can skip step)
// //   specialities: z.array(z.string()).optional(),
// //   availability: z.object({
// //     months: z.array(z.string()).optional(),
// //     days: z.array(z.string()).optional(),
// //     timePeriod: z.string().optional(),
// //     sessionDuration: z.string().optional(),
// //     timeSlots: z.array(z.string()).optional(),
// //   }).optional(),
// //   consent: z.boolean().optional(),
// // })

// import { z } from 'zod';

// const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
// const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// const cnicRegex  = /^\d{5}-\d{7}-\d{1}$/;

// const optFile = z
//   .any()
//   .optional()
//   .refine(
//     (f) => !f || !(f instanceof File) || f.size <= 5 * 1024 * 1024,
//     'File must be under 5 MB'
//   )
//   .refine(
//     (f) =>
//       !f ||
//       !(f instanceof File) ||
//       ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'].includes(f.type),
//     'File must be PDF, JPG, or PNG'
//   );

// export const registrationSchema = z.object({
//   // ── Step 1 ──────────────────────────────────────────────────────────────
//   fullName: z.string().optional().refine(
//     (v) => !v || v.length >= 2, { message: 'Full name must be at least 2 characters' }
//   ),
//   dateOfBirth: z.string().optional().refine(
//     (d) => { if (!d || d === 'current') return true; return new Date(d) <= new Date('2006-12-31'); },
//     { message: 'Therapist must be 18 or older' }
//   ),
//   // age is always auto-computed — allow any string/number
//   age:              z.union([z.string(), z.number()]).optional(),
//   gender:           z.string().optional(),
//   email:            z.string().optional(),   // read-only, never validated for edits
//   phone:            z.string().optional().refine(
//     (v) => !v || phoneRegex.test(v), { message: 'Invalid phone format' }
//   ),
//   emergencyContact: z.string().optional(),
//   bloodGroup:       z.string().optional(),
//   nationality:      z.string().optional(),
//   address: z.object({
//     street:  z.string().optional(),
//     city:    z.string().optional(),
//     country: z.string().optional(),
//   }).optional(),

//   // ── Step 2 ──────────────────────────────────────────────────────────────
//   cnicFormatted: z.string().optional().refine(
//     (v) => !v || cnicRegex.test(v), { message: 'CNIC format: 35xxx-xxxxxxx-x' }
//   ),
//   cnicDocument: optFile,

//   // ── Step 3 — uses degree/institution/field_of_study/start_year/end_year ──
//   education: z.array(
//     z.object({
//       _locked:       z.boolean().optional(),
//       _id:           z.number().optional(),
//       degree:        z.string().optional(),
//       institution:   z.string().optional(),
//       field_of_study:z.string().optional(),
//       start_year:    z.union([z.string(), z.number()]).optional(),
//       end_year:      z.union([z.string(), z.number()]).optional().nullable(),
//       grade:         z.string().optional(),
//       degreeFile:    optFile,
//     })
//   ).optional(),

//   // ── Step 4 ──────────────────────────────────────────────────────────────
//   experience: z.array(z.object({
//     _locked:           z.boolean().optional(),
//     organizationName:  z.string().optional(),
//     designation:       z.string().optional(),
//     startDate:         z.string().optional(),
//     endDate:           z.string().optional(),
//     currentlyWorking:  z.boolean().default(false),
//   })).optional(),

//   certificates: z.array(z.object({
//     _locked:      z.boolean().optional(),
//     title:        z.string().optional(),
//     issuer:       z.string().optional(),
//     issued_date:  z.string().optional().nullable(),
//     expiry_date:  z.string().optional().nullable(),
//     document:     optFile,
//   })).optional(),

//   achievements: z.array(z.object({
//     _locked:       z.boolean().optional(),
//     title:         z.string().optional(),
//     description:   z.string().optional(),
//     achieved_date: z.string().optional().nullable(),
//     document:      optFile,
//   })).optional(),

//   skills: z.array(z.object({
//     skill: z.string().optional(),
//     level: z.string().optional(),
//   })).optional(),

//   otherProfessionalInfo: z.array(z.object({
//     title:       z.string().optional(),
//     description: z.string().optional(),
//   })).optional(),

//   // ── Step 5 ──────────────────────────────────────────────────────────────
//   specialities: z.array(z.string()).optional(),
//   languages:    z.array(z.string()).optional(),

//   // session_charge / session_duration are TOP-LEVEL (not inside availability)
//   session_charge:   z.union([z.string(), z.number()]).optional(),
//   session_duration: z.union([z.string(), z.number()]).optional(),

//   availability: z.object({
//     months:          z.array(z.string()).optional(),
//     days:            z.array(z.string()).optional(),
//     timePeriod:      z.string().optional(),
//     sessionDuration: z.string().optional(),
//     timeSlots:       z.array(z.any()).optional(),
//     selectedSlots:   z.array(z.any()).optional(),
//   }).optional(),

//   consent: z.boolean().optional(),
// });

import { z } from 'zod';

const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const cnicRegex  = /^\d{5}-\d{7}-\d{1}$/;

const optFile = z
  .any()
  .optional()
  .refine(
    (f) => !f || !(f instanceof File) || f.size <= 5 * 1024 * 1024,
    'File must be under 5 MB'
  )
  .refine(
    (f) =>
      !f ||
      !(f instanceof File) ||
      ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'].includes(f.type),
    'File must be PDF, JPG, or PNG'
  );

export const registrationSchema = z.object({
  // Step 1
  fullName: z.string().optional().refine(
    (v) => !v || v.length >= 2, { message: 'Full name must be at least 2 characters' }
  ),
  dateOfBirth: z.string().optional(),
  age: z.union([z.string(), z.number()]).optional(),
  gender: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional().refine(
    (v) => !v || phoneRegex.test(v), { message: 'Invalid phone format' }
  ),
  emergencyContact: z.string().optional(),
  bloodGroup: z.string().optional(),
  nationality: z.string().optional(),
  address: z.object({
    street: z.string().optional(),
    city: z.string().optional(),
    country: z.string().optional(),
  }).optional(),

  // Step 2
  cnicFormatted: z.string().optional().refine(
    (v) => !v || cnicRegex.test(v), { message: 'CNIC format: 35xxx-xxxxxxx-x' }
  ),
  cnicDocument: optFile,

  // Step 3
  education: z.array(
    z.object({
      _locked: z.boolean().optional(),
      _id: z.number().optional(),
      degree: z.string().optional(),
      institution: z.string().optional(),
      field_of_study: z.string().optional(),
      start_year: z.union([z.string(), z.number()]).optional(),
      end_year: z.union([z.string(), z.number()]).optional().nullable(),
      grade: z.string().optional(),
      degreeFile: optFile,
    })
  ).optional(),

  // Step 4
  experience: z.array(z.object({
    _locked: z.boolean().optional(),
    organizationName: z.string().optional(),
    designation: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    currentlyWorking: z.boolean().default(false),
  })).optional(),

  certificates: z.array(z.object({
    _locked: z.boolean().optional(),
    title: z.string().optional(),
    issuer: z.string().optional(),
    issued_date: z.string().optional().nullable(),
    expiry_date: z.string().optional().nullable(),
    document: optFile,
  })).optional(),

  achievements: z.array(z.object({
    _locked: z.boolean().optional(),
    title: z.string().optional(),
    description: z.string().optional(),
    achieved_date: z.string().optional().nullable(),
    document: optFile,
  })).optional(),

  skills: z.array(z.object({
    skill: z.string().optional(),
    level: z.string().optional(),
  })).optional(),

  otherProfessionalInfo: z.array(z.object({
    title: z.string().optional(),
    description: z.string().optional(),
  })).optional(),

  // Step 5 - Session fields at top level
  session_charge: z.union([z.string(), z.number()]).optional(),
  session_duration: z.union([z.string(), z.number()]).optional(),
  specialities: z.array(z.string()).optional(),
  languages: z.array(z.string()).optional(),
  availability: z.object({
    months: z.array(z.string()).optional(),
    days: z.array(z.string()).optional(),
    timePeriod: z.string().optional(),
    sessionDuration: z.string().optional(),
    sessionCharge: z.string().optional(),
    timeSlots: z.array(z.any()).optional(),
    selectedSlots: z.array(z.any()).optional(),
  }).optional(),
  consent: z.boolean().optional(),
});