import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, ChevronRight, Clock, Activity, Loader2 } from 'lucide-react';
import { usePatients } from '../context/PatientsContext';

export default function PatientList({ onPatientClick, searchQuery: externalSearchQuery, showAll = false }) {
  const navigate = useNavigate();
  const {
    patients,
    loading,
    refreshing,
    hasMore,
    loadMorePatients,
    totalCount,
    setSelectedPatient,
  } = usePatients();

  const [searchTerm, setSearchTerm] = useState('');
  const searchQuery = (externalSearchQuery ?? searchTerm).toLowerCase();

  const filteredPatients = patients.filter((p) => p.name.toLowerCase().includes(searchQuery));
  const displayedPatients = showAll ? filteredPatients : filteredPatients.slice(0, 5);

  const handlePatientClick = (patient) => {
    setSelectedPatient(patient);
    onPatientClick?.(patient);
  };

  if (loading && patients.length === 0) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 bg-muted rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className={`space-y-3 transition-opacity duration-200 ${refreshing ? 'opacity-60' : ''}`}>
      <p className="text-sm text-muted-foreground">{totalCount} patients</p>

      {filteredPatients.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No patients found</p>
        </div>
      ) : (
        <>
          {displayedPatients.map((patient, index) => (
            <motion.div
              key={patient.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04 }}
              onClick={() => handlePatientClick(patient)}
              className="flex items-center justify-between p-4 bg-secondary rounded-xl cursor-pointer hover:bg-primary/10 transition-all group"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-lg font-bold text-primary">{patient.name?.charAt(0) || 'P'}</span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-foreground truncate">{patient.name}</h3>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        patient.activeStatus === 'active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {patient.activeStatus}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Activity className="w-3 h-3" />
                      {patient.totalAppointments} sessions
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {patient.getFormattedLastVisit()}
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/therapist/patients/${patient.id}`);
                }}
                className="p-2 rounded-lg hover:bg-primary/20 transition shrink-0"
              >
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
              </button>
            </motion.div>
          ))}

          {showAll && hasMore && (
            <button
              type="button"
              onClick={loadMorePatients}
              disabled={loading}
              className="w-full py-3 text-sm text-primary hover:bg-primary/10 rounded-lg transition flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Load more patients'}
            </button>
          )}
        </>
      )}
    </div>
  );
}
