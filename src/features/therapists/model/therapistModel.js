// export const TherapistProfileModel = {
//   id: null,
//   prof_details: "",
//   session_charge: 0,
//   session_duration: 45,
//   average_rating: 0,

//   languages: [],
//   specialities: [],

//   certificates: [],
//   achievements: [],
//   educations: [],
// };

export class TherapistModel {
  constructor(data = {}) {
    this.id = data.id || null;
    this.profDetails = data.prof_details || '';
    this.sessionCharge = data.session_charge || 0;
    this.sessionDuration = data.session_duration || 45;
    this.status = data.status || 'active';
    this.pmcdVerified = data.pmcd_verified || false;
    this.subscriptionType = data.subscription_type || 'basic';
    this.averageRating = data.average_rating || 0;
    this.specialities = data.specialities || [];
    this.languages = data.languages || [];
    this.certificates = data.certificates || [];
    this.achievements = data.achievements || [];
    this.educations = data.educations || [];
    this.createdAt = data.created_at || null;
    this.updatedAt = data.updated_at || null;
  }

  toJSON() {
    return {
      prof_details: this.profDetails,
      session_charge: this.sessionCharge,
      session_duration: this.sessionDuration,
      status: this.status,
      speciality_ids: this.specialities.map(s => s.id),
      language_ids: this.languages.map(l => l.id),
    };
  }
}