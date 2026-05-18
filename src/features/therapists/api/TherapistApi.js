import API from "../../../api/axios";


// PROFILE
export const getMyProfile = () =>
  API.get("therapist/profile/me/");

export const updateMyProfile = (data) =>
  API.patch("therapist/profile/me/", data);


// CERTIFICATES
export const getCertificates = () =>
  API.get("therapist/profile/certificates/");

export const addCertificate = (data) =>
  API.post("therapist/profile/certificates/", data);

export const deleteCertificate = (id) =>
  API.delete("therapist/profile/certificates/", {
    data: { id },
  });


// ACHIEVEMENTS
export const getAchievements = () =>
  API.get("therapist/profile/achievements/");

export const addAchievement = (data) =>
  API.post("therapist/profile/achievements/", data);

export const deleteAchievement = (id) =>
  API.delete("therapist/profile/achievements/", {
    data: { id },
  });


// EDUCATIONS
export const getEducations = () =>
  API.get("therapist/profile/educations/");

export const addEducation = (data) =>
  API.post("therapist/profile/educations/", data);

export const deleteEducation = (id) =>
  API.delete("therapist/profile/educations/", {
    data: { id },
  });


// SPECIALITIES
export const getSpecialities = () =>
  API.get("therapist/profile/specialities/");

export const addSpeciality = (name) =>
  API.post("therapist/profile/specialities/", { name });

export const clearSpecialities = () =>
  API.delete("therapist/profile/specialities/");


// LANGUAGES
export const getLanguages = () =>
  API.get("therapist/profile/languages/");

export const addLanguage = (name) =>
  API.post("therapist/profile/languages/", { name });

export const clearLanguages = () =>
  API.delete("therapist/profile/languages/");