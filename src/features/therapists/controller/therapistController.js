import { profileApi } from '../api/profileApi';
import { TherapistModel } from '../model/therapistModel';

export class TherapistController {
  static async getProfile() {
    const data = await profileApi.getMyProfile();
    return new TherapistModel(data);
  }

  static async updateProfile(profileData) {
    const data = await profileApi.updateMyProfile(profileData);
    return new TherapistModel(data);
  }

  static async submitTherapistProfile(formData) {
    await profileApi.updateMyProfile({
      prof_details: formData.profDetails || '',
      session_charge: formData.sessionCharge || 0,
      session_duration: formData.sessionDuration || 45,
    });

    if (formData.education?.length) {
      for (const edu of formData.education) {
        await profileApi.addEducation({
          institution: edu.instituteName,
          degree: edu.degreeTitle,
          field_of_study: edu.fieldOfStudy || '',
          start_year: new Date(edu.startDate).getFullYear(),
          end_year: edu.endDate ? new Date(edu.endDate).getFullYear() : null,
        });
      }
    }

    if (formData.certificates?.length) {
      for (const cert of formData.certificates) {
        await profileApi.addCertificate({
          title: cert.title,
          issuer: cert.issuer,
          issued_date: cert.date,
        });
      }
    }

    if (formData.achievements?.length) {
      for (const achievement of formData.achievements) {
        await profileApi.addAchievement({
          title: achievement.title,
          description: achievement.description || '',
          achieved_date: achievement.date,
        });
      }
    }

    if (formData.specialities?.length) {
      for (const spec of formData.specialities) {
        await profileApi.addSpeciality(spec);
      }
    }

    if (formData.languages?.length) {
      for (const lang of formData.languages) {
        await profileApi.addLanguage(lang);
      }
    }

    return { success: true, message: 'Therapist profile submitted successfully' };
  }
}

export default TherapistController;
