import React, { useMemo } from 'react';
import { patients } from '../model/data/mockData';

function PatientList({ onPatientClick, searchQuery = '', showAll = false }) {
  const filteredPatients = useMemo(() => {
    let filtered = patients;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = patients.filter(
        (patient) =>
          patient.name.toLowerCase().includes(query) ||
          patient.visitReason?.toLowerCase().includes(query) ||
          patient.email?.toLowerCase().includes(query)
      );
    }

    return showAll ? filtered : filtered.slice(0, 5);
  }, [searchQuery, showAll]);

  return (
    <div className="bg-white dark:bg-[#1C1C2E] rounded-2xl p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
      <h3 className="text-xl font-semibold mb-5">{showAll ? 'All Patients' : 'Recent Patients'}</h3>

      <div className="flex flex-col gap-3">
        {filteredPatients.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">No patients found</div>
        ) : (
          filteredPatients.map((patient) => (
            <div
              key={patient.id}
              onClick={() => onPatientClick && onPatientClick(patient)}
              className="flex items-center gap-3 p-3 rounded-xl cursor-pointer border-2 border-transparent hover:bg-purple-100 dark:hover:bg-gray-700 hover:border-purple-600 transition-all"
            >
              <div className="w-12 h-12 md:w-12 md:h-12 flex-shrink-0 rounded-xl bg-purple-600 text-white font-semibold text-base flex items-center justify-center">
                {patient.avatar}
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-base font-semibold text-purple-700 dark:text-purple-400 mb-1">
                  {patient.name}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-300">
                  {patient.visitReason}
                </div>
              </div>

              <div className="text-sm text-gray-500 dark:text-gray-300 bg-purple-100 dark:bg-gray-700 px-2 py-1 rounded-lg whitespace-nowrap">
                {new Date(patient.lastVisit).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default PatientList;
