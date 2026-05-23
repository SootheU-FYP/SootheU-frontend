import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { reportsApi } from '../api/reportApi';

const PERIOD_MAP = { weekly: 'week', monthly: 'month', yearly: 'year' };

function PatientIntakeChart({ period = 'weekly' }) {
  const [cohort, setCohort] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const groupBy = PERIOD_MAP[period] || 'week';
        const report = await reportsApi.getReports({ groupBy, points: 6 });
        setCohort(report.graphs?.patient_cohort_distribution || []);
      } catch (err) {
        console.error('Failed to load patient intake:', err);
        setCohort([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [period]);

  const latest = cohort[cohort.length - 1] || {
    new_patients: 0,
    returning_patients: 0,
    inactive_patients: 0,
  };

  const total = latest.new_patients + latest.returning_patients + latest.inactive_patients;

  if (loading) {
    return <div className="h-48 bg-muted rounded-xl animate-pulse" />;
  }

  return (
    <div className="w-full">
      <div className="mb-8 grid gap-4 grid-cols-1 sm:grid-cols-3">
        <SummaryCard label="New Patients" value={latest.new_patients} color="text-emerald-600" />
        <SummaryCard label="Returning" value={latest.returning_patients} color="text-blue-600" />
        <SummaryCard label="Inactive" value={latest.inactive_patients} color="text-amber-600" />
      </div>

      {cohort.length > 0 && (
        <div className="space-y-3">
          {cohort.slice(-6).map((point, i) => {
            const ptTotal =
              point.new_patients + point.returning_patients + point.inactive_patients || 1;
            return (
              <motion.div
                key={point.period}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="space-y-1"
              >
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{new Date(point.period).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
                  <span>{ptTotal} patients</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden flex">
                  <div
                    className="bg-emerald-500 h-full"
                    style={{ width: `${(point.new_patients / ptTotal) * 100}%` }}
                  />
                  <div
                    className="bg-blue-500 h-full"
                    style={{ width: `${(point.returning_patients / ptTotal) * 100}%` }}
                  />
                  <div
                    className="bg-amber-500 h-full"
                    style={{ width: `${(point.inactive_patients / ptTotal) * 100}%` }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {total === 0 && (
        <p className="text-center text-muted-foreground py-6">No patient intake data for this period</p>
      )}
    </div>
  );
}

function SummaryCard({ label, value, color = 'text-foreground' }) {
  return (
    <div className="rounded-xl border border-border bg-secondary/40 p-4 text-center">
      <p className="text-sm text-muted-foreground mb-1">{label}</p>
      <p className={`text-3xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

export default PatientIntakeChart;
