import React, { createContext, useContext, useState } from 'react';
import { TherapistController } from '../controller/therapistController';

const TherapistContext = createContext();

export const useTherapist = () => {
  const context = useContext(TherapistContext);
  if (!context) throw new Error('useTherapist must be used within TherapistProvider');
  return context;
};

export const TherapistProvider = ({ children }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadProfile = async () => {
    setLoading(true);
    try {
      const data = await TherapistController.getProfile();
      setProfile(data);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (profileData) => {
    setLoading(true);
    try {
      const updated = await TherapistController.updateProfile(profileData);
      setProfile(updated);
      return updated;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const submitRegistration = async (formData) => {
    setLoading(true);
    try {
      const result = await TherapistController.submitTherapistProfile(formData);
      return result;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <TherapistContext.Provider value={{
      profile,
      loading,
      loadProfile,
      updateProfile,
      submitRegistration,
    }}>
      {children}
    </TherapistContext.Provider>
  );
};