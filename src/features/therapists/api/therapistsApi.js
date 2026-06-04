import API from '../../../utils/API';

export const normalizeTherapist = (item) => {
  const fullName = item.user?.name || item.user_name || item.full_name || item.name || 'Therapist';
  return {
    id: item.id,
    fullName,
    name: fullName,
    email: item.user?.email || item.user_email || item.email || '',
    phone: item.phone || item.user?.phone || '',
    status: item.status || 'active',
    sessionFee: parseFloat(item.session_charge) || item.sessionFee || 0,
    sessionDuration: item.session_duration ?? item.sessionDuration ?? 45,
    verified: item.pmcd_verified ?? item.verified ?? false,
    verificationBadge: item.pmcd_verified ? 'PMDC Verified' : item.verificationBadge,
    specialities: (item.specialities || [])
      .map((spec) => (spec && typeof spec === 'object' ? spec.name || spec.title || '' : spec))
      .filter(Boolean),
    languages: (item.languages || [])
      .map((lang) => (lang && typeof lang === 'object' ? lang.name || lang.language || '' : lang))
      .filter(Boolean),
    certificates: item.certificates || [],
    achievements: item.achievements || [],
    educations: item.educations || [],
    bio: item.prof_details || item.bio || '',
    title: item.title || 'Licensed Therapist',
    currency: item.currency || 'PKR',
    availability: item.availability || {
      days: [],
      timeSlots: [],
      sessionDuration: item.session_duration ?? 45,
    },
    address: item.address || null,
    gender: item.gender || '',
    dateOfBirth: item.dateOfBirth || '',
    cnicFormatted: item.cnicFormatted || '',
    rating: parseFloat(item.average_rating) || item.rating || 0,
    totalReviews: item.total_reviews ?? item.totalReviews ?? null,
    subscriptionType: item.subscription_type || item.subscriptionType || 'basic',
    subscriptionStart: item.subscription_start || item.subscriptionStart || null,
    subscriptionEnd: item.subscription_end || item.subscriptionEnd || null,
    createdAt: item.created_at || item.createdAt || null,
    updatedAt: item.updated_at || item.updatedAt || null,
    avatar:
      item.avatar ||
      (item.user?.name ? item.user.name.charAt(0).toUpperCase() : undefined) ||
      (item.user_name ? item.user_name.charAt(0).toUpperCase() : undefined) ||
      (item.full_name ? item.full_name.charAt(0).toUpperCase() : 'T'),
  };
};

export const therapistsApi = {
  getAll: async () => {
    const response = await API.get('/therapist/profile/all/');
    const data = response.data;

    if (Array.isArray(data)) {
      return data;
    }

    if (data && Array.isArray(data.results)) {
      return data.results;
    }

    return [];
  },
  normalize: normalizeTherapist,

  // Fetch available slots for a specific therapist (for patients to book)
  getAvailableSlots: async (therapistId) => {
    const response = await API.get(`/slots/available/therapist/${therapistId}/`);
    return response.data || [];
  },

  // Slots (therapist-owned)
  getMySlots: () => API.get('/slots/therapist/').then((r) => r.data),
  createSlot: (data) => API.post('/slots/therapist/', data).then((r) => r.data),
  updateSlot: (id, data) => API.put(`/slots/therapist/${id}/`, data).then((r) => r.data),
  deleteSlot: (id) => API.delete(`/slots/therapist/${id}/`).then((r) => r.data),
};
// import API from '../../../utils/API';

// export const therapistsApi = {
//   // Profile
//   getMyProfile: () =>
//     API.get('/therapist/profile/me/').then((r) => r.data),

//   updateMyProfile: (data) => {
//     // If data contains a File, use FormData (multipart)
//     const hasFile = Object.values(data).some((v) => v instanceof File);
//     if (hasFile) {
//       const fd = new FormData();
//       Object.entries(data).forEach(([k, v]) => {
//         if (v !== undefined && v !== null) fd.append(k, v);
//       });
//       return API.patch('/therapist/profile/me/', fd, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       }).then((r) => r.data);
//     }
//     return API.patch('/therapist/profile/me/', data).then((r) => r.data);
//   },

//   // Education
//   addEducation: (data) => {
//     const hasFile = data.document instanceof File;
//     if (hasFile) {
//       const fd = new FormData();
//       Object.entries(data).forEach(([k, v]) => {
//         if (v !== undefined && v !== null) fd.append(k, v);
//       });
//       return API.post('/therapist/profile/educations/', fd, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       }).then((r) => r.data);
//     }
//     return API.post('/therapist/profile/educations/', data).then((r) => r.data);
//   },
//   deleteEducation: (id) =>
//     API.delete('/therapist/profile/educations/', { data: { id } }).then((r) => r.data),
//   deleteEducationById: (id) =>
//     API.delete(`/therapist/profile/educations/${id}/`).then((r) => r.data),

//   // Certificates
//   addCertificate: (data) => {
//     const hasFile = data.document instanceof File;
//     if (hasFile) {
//       const fd = new FormData();
//       Object.entries(data).forEach(([k, v]) => {
//         if (v !== undefined && v !== null && v !== '') fd.append(k, v);
//       });
//       return API.post('/therapist/profile/certificates/', fd, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       }).then((r) => r.data);
//     }
//     return API.post('/therapist/profile/certificates/', data).then((r) => r.data);
//   },
//   deleteCertificate: (id) =>
//     API.delete('/therapist/profile/certificates/', { data: { id } }).then((r) => r.data),
//   deleteCertificateById: (id) =>
//     API.delete(`/therapist/profile/certificates/${id}/`).then((r) => r.data),

//   // Achievements
//   addAchievement: (data) => {
//     const hasFile = data.document instanceof File;
//     if (hasFile) {
//       const fd = new FormData();
//       Object.entries(data).forEach(([k, v]) => {
//         if (v !== undefined && v !== null && v !== '') fd.append(k, v);
//       });
//       return API.post('/therapist/profile/achievements/', fd, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       }).then((r) => r.data);
//     }
//     return API.post('/therapist/profile/achievements/', data).then((r) => r.data);
//   },
//   deleteAchievement: (id) =>
//     API.delete('/therapist/profile/achievements/', { data: { id } }).then((r) => r.data),
//   deleteAchievementById: (id) =>
//     API.delete(`/therapist/profile/achievements/${id}/`).then((r) => r.data),

//   // Specialities
//   addSpeciality: (name) =>
//     API.post('/therapist/profile/specialities/', { name }).then((r) => r.data),
//   removeSpeciality: (id) =>
//     API.delete('/therapist/profile/specialities/', { data: { id } }).then((r) => r.data),
//   clearSpecialities: () =>
//     API.delete('/therapist/profile/specialities/').then((r) => r.data),

//   // Languages
//   addLanguage: (name) =>
//     API.post('/therapist/profile/languages/', { name }).then((r) => r.data),
//   removeLanguage: (id) =>
//     API.delete('/therapist/profile/languages/', { data: { id } }).then((r) => r.data),
//   clearLanguages: () =>
//     API.delete('/therapist/profile/languages/').then((r) => r.data),
//   // Slots (therapist-owned)
//   getMySlots: () => API.get('/slots/therapist/').then((r) => r.data),
//   createSlot: (data) => API.post('/slots/therapist/', data).then((r) => r.data),
//   updateSlot: (id, data) => API.put(`/slots/therapist/${id}/`, data).then((r) => r.data),
//   deleteSlot: (id) => API.delete(`/slots/therapist/${id}/`).then((r) => r.data),
// };