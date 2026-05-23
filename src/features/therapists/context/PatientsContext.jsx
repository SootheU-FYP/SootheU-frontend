import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { PatientsController } from '../controller/patientsController';

const PatientsContext = createContext();

export const usePatients = () => {
  const context = useContext(PatientsContext);
  if (!context) {
    throw new Error('usePatients must be used within PatientsProvider');
  }
  return context;
};

export const PatientsProvider = ({ children }) => {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedPatientDetail, setSelectedPatientDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [offset, setOffset] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [error, setError] = useState(null);

  const limit = 10;

  const fetchPatients = useCallback(async (reset = false) => {
    const currentOffset = reset ? 0 : offset;
    
    if (reset) {
      setRefreshing(true);
    } else if (currentOffset === 0) {
      setLoading(true);
    }
    
    setError(null);
    
    try {
      const result = await PatientsController.getPatientsList(limit, currentOffset);
      
      if (reset || currentOffset === 0) {
        setPatients(result.patients);
      } else {
        setPatients(prev => [...prev, ...result.patients]);
      }
      
      setTotalCount(result.count);
      setHasMore(result.patients.length === limit && (currentOffset + limit) < result.count);
      setOffset(currentOffset + limit);
    } catch (err) {
      console.error('Failed to fetch patients:', err);
      setError(err.response?.data?.error?.message || err.message || 'Failed to load patients');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [offset, limit]);

  const refreshPatients = useCallback(() => {
    setOffset(0);
    fetchPatients(true);
  }, [fetchPatients]);

  const loadMorePatients = useCallback(() => {
    if (!loading && hasMore && !refreshing) {
      fetchPatients(false);
    }
  }, [fetchPatients, loading, hasMore, refreshing]);

  const fetchPatientDetail = useCallback(async (patientId) => {
    setLoading(true);
    try {
      const detail = await PatientsController.getPatientDetail(patientId);
      setSelectedPatientDetail(detail);
      return detail;
    } catch (err) {
      console.error('Failed to fetch patient detail:', err);
      setError(err.response?.data?.error?.message || err.message || 'Failed to load patient details');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPatients();
  }, []);

  const value = {
    patients,
    selectedPatient,
    selectedPatientDetail,
    loading,
    refreshing,
    hasMore,
    totalCount,
    error,
    setSelectedPatient,
    fetchPatientDetail,
    refreshPatients,
    loadMorePatients,
    clearSelectedPatient: () => setSelectedPatient(null),
  };

  return (
    <PatientsContext.Provider value={value}>
      {children}
    </PatientsContext.Provider>
  );
};