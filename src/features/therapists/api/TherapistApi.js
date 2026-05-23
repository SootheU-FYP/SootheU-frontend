// import API from "../../../api/axios";


// // PROFILE
// export const getMyProfile = () =>
//   API.get("therapist/profile/me/");

// export const updateMyProfile = (data) =>
//   API.patch("therapist/profile/me/", data);


// // CERTIFICATES
// export const getCertificates = () =>
//   API.get("therapist/profile/certificates/");

// export const addCertificate = (data) =>
//   API.post("therapist/profile/certificates/", data);

// export const deleteCertificate = (id) =>
//   API.delete("therapist/profile/certificates/", {
//     data: { id },
//   });


// // ACHIEVEMENTS
// export const getAchievements = () =>
//   API.get("therapist/profile/achievements/");

// export const addAchievement = (data) =>
//   API.post("therapist/profile/achievements/", data);

// export const deleteAchievement = (id) =>
//   API.delete("therapist/profile/achievements/", {
//     data: { id },
//   });


// // EDUCATIONS
// export const getEducations = () =>
//   API.get("therapist/profile/educations/");

// export const addEducation = (data) =>
//   API.post("therapist/profile/educations/", data);

// export const deleteEducation = (id) =>
//   API.delete("therapist/profile/educations/", {
//     data: { id },
//   });


// // SPECIALITIES
// export const getSpecialities = () =>
//   API.get("therapist/profile/specialities/");

// export const addSpeciality = (name) =>
//   API.post("therapist/profile/specialities/", { name });

// export const clearSpecialities = () =>
//   API.delete("therapist/profile/specialities/");


// // LANGUAGES
// export const getLanguages = () =>
//   API.get("therapist/profile/languages/");

// export const addLanguage = (name) =>
//   API.post("therapist/profile/languages/", { name });

// export const clearLanguages = () =>
//   API.delete("therapist/profile/languages/");


import axiosInstance from '../../../api/axios';

export const therapistApi = {
  // Get current therapist profile
  getMyProfile: async () => {
    const response = await axiosInstance.get('/therapists/me/');
    return response.data;
  },

  // Update therapist profile
  updateProfile: async (data) => {
    const response = await axiosInstance.patch('/therapists/me/', data);
    return response.data;
  },

  // Add education
  addEducation: async (educationData) => {
    const response = await axiosInstance.post('/therapists/educations/', educationData);
    return response.data;
  },

  // Add certificate
  addCertificate: async (certificateData) => {
    const response = await axiosInstance.post('/therapists/certificates/', certificateData);
    return response.data;
  },

  // Add achievement
  addAchievement: async (achievementData) => {
    const response = await axiosInstance.post('/therapists/achievements/', achievementData);
    return response.data;
  },

  // Add speciality
  addSpeciality: async (specialityName) => {
    const response = await axiosInstance.post('/therapists/specialities/', { name: specialityName });
    return response.data;
  },

  // Add language
  addLanguage: async (languageName) => {
    const response = await axiosInstance.post('/therapists/languages/', { name: languageName });
    return response.data;
  },

  // Delete education
  deleteEducation: async (id) => {
    const response = await axiosInstance.delete('/therapists/educations/', { data: { id } });
    return response.data;
  },

  // Delete certificate
  deleteCertificate: async (id) => {
    const response = await axiosInstance.delete('/therapists/certificates/', { data: { id } });
    return response.data;
  },

  // Delete achievement
  deleteAchievement: async (id) => {
    const response = await axiosInstance.delete('/therapists/achievements/', { data: { id } });
    return response.data;
  },
};