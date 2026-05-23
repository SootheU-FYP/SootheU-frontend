import API from '../../../utils/API';

export const profileApi = {
  getMyProfile: () => API.get('/therapist/profile/me/').then((r) => r.data),
  updateMyProfile: (data) => API.patch('/therapist/profile/me/', data).then((r) => r.data),
  addEducation: (data) => API.post('/therapist/profile/educations/', data).then((r) => r.data),
  addCertificate: (data) => API.post('/therapist/profile/certificates/', data).then((r) => r.data),
  addAchievement: (data) => API.post('/therapist/profile/achievements/', data).then((r) => r.data),
  addSpeciality: (name) => API.post('/therapist/profile/specialities/', { name }).then((r) => r.data),
  addLanguage: (name) => API.post('/therapist/profile/languages/', { name }).then((r) => r.data),
  deleteEducation: (id) => API.delete('/therapist/profile/educations/', { data: { id } }).then((r) => r.data),
  deleteCertificate: (id) => API.delete('/therapist/profile/certificates/', { data: { id } }).then((r) => r.data),
  deleteAchievement: (id) => API.delete('/therapist/profile/achievements/', { data: { id } }).then((r) => r.data),
};
