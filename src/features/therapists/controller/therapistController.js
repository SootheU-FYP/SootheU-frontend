// import { profileApi } from '../api/profileApi';
// import { TherapistModel } from '../model/therapistModel';

// export class TherapistController {
//   static async getProfile() {
//     const data = await profileApi.getMyProfile();
//     return new TherapistModel(data);
//   }

//   static async updateProfile(profileData) {
//     const data = await profileApi.updateMyProfile(profileData);
//     return new TherapistModel(data);
//   }

//   static async submitTherapistProfile(formData) {
//     await profileApi.updateMyProfile({
//       prof_details: formData.profDetails || '',
//       session_charge: formData.sessionCharge || 0,
//       session_duration: formData.sessionDuration || 45,
//     });

//     if (formData.education?.length) {
//       for (const edu of formData.education) {
//         await profileApi.addEducation({
//           institution: edu.instituteName,
//           degree: edu.degreeTitle,
//           field_of_study: edu.fieldOfStudy || '',
//           start_year: new Date(edu.startDate).getFullYear(),
//           end_year: edu.endDate ? new Date(edu.endDate).getFullYear() : null,
//         });
//       }
//     }

//     if (formData.certificates?.length) {
//       for (const cert of formData.certificates) {
//         await profileApi.addCertificate({
//           title: cert.title,
//           issuer: cert.issuer,
//           issued_date: cert.date,
//         });
//       }
//     }

//     if (formData.achievements?.length) {
//       for (const achievement of formData.achievements) {
//         await profileApi.addAchievement({
//           title: achievement.title,
//           description: achievement.description || '',
//           achieved_date: achievement.date,
//         });
//       }
//     }

//     if (formData.specialities?.length) {
//       for (const spec of formData.specialities) {
//         await profileApi.addSpeciality(spec);
//       }
//     }

//     if (formData.languages?.length) {
//       for (const lang of formData.languages) {
//         await profileApi.addLanguage(lang);
//       }
//     }

//     return { success: true, message: 'Therapist profile submitted successfully' };
//   }
// }

// export default TherapistController;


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

  /**
   * submitTherapistProfile
   *
   * Called from the final Submit button on Step 5.
   * Saves everything that hasn't been step-saved yet.
   *
   * Field name mapping (form → backend):
   *   degree         → degree           (TherapistEducation)
   *   institution    → institution      (TherapistEducation)
   *   field_of_study → field_of_study   (TherapistEducation)
   *   start_year     → start_year       (integer)
   *   end_year       → end_year         (integer | null)
   *   issued_date    → issued_date      (TherapistCertificate)
   *   expiry_date    → expiry_date      (TherapistCertificate)
   *   achieved_date  → achieved_date    (TherapistAchievement)
   *   session_charge    top-level form field
   *   session_duration  top-level form field
   */
  static async submitTherapistProfile(formData) {
    const errors = [];

    // 1. Update core profile fields
    try {
      await profileApi.updateMyProfile({
        prof_details:     formData.prof_details || '',
        session_charge:   parseFloat(formData.session_charge)   || 0,
        session_duration: parseInt(formData.session_duration)   || 45,
      });
    } catch (err) {
      errors.push(`Profile update failed: ${extractMsg(err)}`);
    }

    // 2. Education — only new (non-locked) entries
    const newEducation = (formData.education || []).filter((e) => !e._locked);
    for (const edu of newEducation) {
      if (!edu.degree && !edu.institution) continue;   // skip blank rows
      try {
        const payload = {
          institution:    edu.institution    || '',
          degree:         edu.degree         || '',
          field_of_study: edu.field_of_study || '',
          start_year:     edu.start_year     ? parseInt(edu.start_year, 10) : null,
          end_year:       edu.end_year       ? parseInt(edu.end_year,   10) : null,
        };
        // Attach file if provided
        if (edu.degreeFile instanceof File) {
          payload.document = edu.degreeFile;
        }
        await profileApi.addEducation(payload);
      } catch (err) {
        errors.push(`Education save failed: ${extractMsg(err)}`);
      }
    }

    // 3. Certificates — only new entries
    const newCerts = (formData.certificates || []).filter((c) => !c._locked);
    for (const cert of newCerts) {
      if (!cert.title) continue;
      try {
        const payload = {
          title:       cert.title       || '',
          issuer:      cert.issuer      || '',
          issued_date: cert.issued_date || null,   // null is fine — backend accepts it
          expiry_date: cert.expiry_date || null,
        };
        if (cert.document instanceof File) payload.document = cert.document;
        await profileApi.addCertificate(payload);
      } catch (err) {
        errors.push(`Certificate save failed: ${extractMsg(err)}`);
      }
    }

    // 4. Achievements — only new entries
    const newAchs = (formData.achievements || []).filter((a) => !a._locked);
    for (const ach of newAchs) {
      if (!ach.title) continue;
      try {
        const payload = {
          title:         ach.title         || '',
          description:   ach.description   || '',
          achieved_date: ach.achieved_date || null,
        };
        if (ach.document instanceof File) payload.document = ach.document;
        await profileApi.addAchievement(payload);
      } catch (err) {
        errors.push(`Achievement save failed: ${extractMsg(err)}`);
      }
    }

    // 5. Specialities — POST each one individually to /therapist/profile/specialities/
    for (const spec of formData.specialities || []) {
      if (!spec || !spec.trim()) continue;
      try {
        await profileApi.addSpeciality(spec.trim());
      } catch (err) {
        // Log error but continue (might already exist)
        console.warn(`Speciality "${spec}" failed:`, extractMsg(err));
      }
    }

    // 6. Languages — POST each one individually to /therapist/profile/languages/
    for (const lang of formData.languages || []) {
      if (!lang || !lang.trim()) continue;
      try {
        await profileApi.addLanguage(lang.trim());
      } catch (err) {
        // Log error but continue (might already exist)
        console.warn(`Language "${lang}" failed:`, extractMsg(err));
      }
    }

    if (errors.length > 0) {
      throw new Error(errors.join('\n'));
    }

    // Ensure we return the therapist id for downstream actions (slot creation)
    const updated = await profileApi.getMyProfile();
    return { success: true, id: updated?.id };
  }

  /**
   * saveStep — call this when the user clicks Next to persist the current step
   * immediately without waiting for final submit.
   */
  static async saveStep(stepNumber, formData) {
    switch (stepNumber) {
      case 1:
      case 2:
        // Personal info is stored in prof_details JSON — save on every Next
        await profileApi.updateMyProfile({
          prof_details: JSON.stringify({
            fullName:         formData.fullName,
            dateOfBirth:      formData.dateOfBirth,
            age:              formData.age,
            gender:           formData.gender,
            phone:            formData.phone,
            emergencyContact: formData.emergencyContact,
            bloodGroup:       formData.bloodGroup,
            nationality:      formData.nationality,
            address:          formData.address,
            cnicFormatted:    formData.cnicFormatted,
          }),
        });
        // Save CNIC document separately if uploaded
        if (formData.cnicDocument instanceof File) {
          await profileApi.updateMyProfile({ cnic_document: formData.cnicDocument });
        }
        break;

      case 5:
        // Save session charge & duration when on the professional step
        if (formData.session_charge !== undefined) {
          await profileApi.updateMyProfile({
            session_charge:   parseFloat(formData.session_charge)   || 0,
            session_duration: parseInt(formData.session_duration)   || 45,
          });
        }
        break;

      default:
        break;
    }
  }
}

export default TherapistController;

function extractMsg(err) {
  const d = err?.response?.data;
  if (!d) return err?.message || 'Unknown error';
  if (typeof d === 'object') {
    return Object.entries(d)
      .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`)
      .join('; ');
  }
  return String(d);
}