// // Controller for therapist data operations
// // In production, these would make API calls to Django backend

// import { getAllTherapists, getTherapistById } from '../model/therapists'

// export const fetchTherapists = async (filters = {}) => {
//   // Simulate API call
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       let therapists = getAllTherapists()
      
//       // Apply filters
//       if (filters.searchQuery) {
//         const query = filters.searchQuery.toLowerCase()
//         therapists = therapists.filter((t) =>
//           t.fullName.toLowerCase().includes(query)
//         )
//       }
      
//       if (filters.specialty) {
//         therapists = therapists.filter((t) =>
//           t.specialities.includes(filters.specialty)
//         )
//       }
      
//       resolve(therapists)
//     }, 300) // Simulate network delay
//   })
// }

// export const fetchTherapistById = async (id) => {
//   // Simulate API call
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       const therapist = getTherapistById(id)
//       resolve(therapist)
//     }, 200)
//   })
// }

import { therapistApi } from '../api/TherapistApi';
import { TherapistModel } from '../model/therapistModel';

export class TherapistController {
   // ============ Profile Methods ============
  static async getProfile() {
    try {
      const data = await therapistApi.getMyProfile();
      return new TherapistModel(data);
    } catch (error) {
      console.error('Failed to get therapist profile:', error);
      throw error;
    }
  }

  static async updateProfile(profileData) {
    try {
      const data = await therapistApi.updateProfile(profileData);
      return new TherapistModel(data);
    } catch (error) {
      console.error('Failed to update therapist profile:', error);
      throw error;
    }
  }

  static async submitTherapistProfile(formData) {
    try {
      // 1. Update basic profile
      const profileData = {
        prof_details: formData.profDetails || '',
        session_charge: formData.sessionCharge || 0,
        session_duration: formData.sessionDuration || 45,
      };
      
      await therapistApi.updateProfile(profileData);
      
      // 2. Submit education entries
      if (formData.education?.length) {
        for (const edu of formData.education) {
          await therapistApi.addEducation({
            institution: edu.instituteName,
            degree: edu.degreeTitle,
            field_of_study: edu.fieldOfStudy || '',
            start_year: new Date(edu.startDate).getFullYear(),
            end_year: edu.endDate ? new Date(edu.endDate).getFullYear() : null,
          });
        }
      }
      
      // 3. Submit certificates
      if (formData.certificates?.length) {
        for (const cert of formData.certificates) {
          await therapistApi.addCertificate({
            title: cert.title,
            issuer: cert.issuer,
            issued_date: cert.date,
          });
        }
      }
      
      // 4. Submit achievements
      if (formData.achievements?.length) {
        for (const achievement of formData.achievements) {
          await therapistApi.addAchievement({
            title: achievement.title,
            description: achievement.description || '',
            achieved_date: achievement.date,
          });
        }
      }
      
      // 5. Submit specialities
      if (formData.specialities?.length) {
        for (const spec of formData.specialities) {
          await therapistApi.addSpeciality(spec);
        }
      }
      
      // 6. Submit languages
      if (formData.languages?.length) {
        for (const lang of formData.languages) {
          await therapistApi.addLanguage(lang);
        }
      }
      
      return { success: true, message: 'Therapist profile submitted successfully' };
    } catch (error) {
      console.error('Failed to submit therapist profile:', error);
      throw error;
    }
  }
}