// import React, { useState } from 'react'
// import { motion } from 'framer-motion';
// import RevenueChart from '../components/RevenueChart'
// import PatientIntakeChart from '../components/PatientIntakeChart'
// import PageLayout from '../../../components/PageLayout';
// function ReportsPage() {
//   const [period, setPeriod] = useState('weekly')

//   return (
//     <PageLayout title="Reports & Analytics">

//       {/* ===== Header ===== */}
//       <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-end">
//         <div className="flex items-center gap-3">
//           <select
//             value={period}
//             onChange={(e) => setPeriod(e.target.value)}
//             className="
//               cursor-pointer rounded-xl border-2 border-border
//               bg-card px-5 py-3 text-sm font-medium text-primary
//               transition-all duration-300
//               focus:border-primary focus:outline-none
//             "
//           >
//             <option value="weekly">Weekly</option>
//             <option value="monthly">Monthly</option>
//             <option value="yearly">Yearly</option>
//           </select>
//         </div>
//       </div>

//       {/* ===== Grid ===== */}
//       <div className="grid grid-cols-1 gap-6">

//         {/* Revenue */}
//         <div className="rounded-2xl bg-card p-6 shadow-soft">
//           <h3 className="mb-6 text-xl font-semibold ">
//             Revenue Chart
//           </h3>
//           <RevenueChart view={period} onViewChange={setPeriod} simplified={false} />
//         </div>

//         {/* Patient Intake */}
//         <div className="rounded-2xl bg-card p-6 shadow-soft">
//           <h3 className="mb-6 text-xl font-semibold">
//             Patient Intake
//           </h3>
//           <PatientIntakeChart period={period} />
//         </div>
//       </div>
//     </PageLayout>
//   )
// }

// export default ReportsPage
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PageLayout from '../../../components/PageLayout';
import RevenueChart from '../components/RevenueChart';
import PatientIntakeChart from '../components/PatientIntakeChart';
import { reportsApi } from '../api/reportApi';
import { TrendingUp, DollarSign, CheckCircle, Users } from 'lucide-react';

const GROUP_OPTIONS = [
  { label: 'Weekly', value: 'weekly', api: 'week' },
  { label: 'Monthly', value: 'monthly', api: 'month' },
  { label: 'Yearly', value: 'yearly', api: 'year' },
];

function KpiCard({ icon: Icon, label, value, color = 'bg-primary' }) {
  return (
    <div className="bg-card rounded-2xl p-5 border border-border shadow-soft flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const [period, setPeriod] = useState('weekly');
  const [kpis, setKpis] = useState(null);
  const [loading, setLoading] = useState(true);

  const currentOption = GROUP_OPTIONS.find((o) => o.value === period);

  useEffect(() => {
    setLoading(true);
    reportsApi.getReports({ groupBy: currentOption?.api || 'week', points: 12 })
      .then((data) => setKpis(data.kpis || null))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [period]);

  const fmt$ = (v) => {
    const n = parseFloat(v) || 0;
    return n >= 1000 ? `$${(n / 1000).toFixed(1)}k` : `$${n.toFixed(0)}`;
  };

  return (
    <PageLayout>
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold font-display text-foreground mb-1">
            Reports <span className="text-primary">&amp; Analytics</span>
          </h1>
          <p className="text-muted-foreground text-sm">Based on your session data</p>
        </div>

        <div className="flex gap-2 rounded-xl bg-secondary p-1 self-start">
          {GROUP_OPTIONS.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => setPeriod(o.value)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all
                ${period === o.value
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-primary'}`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI cards */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 rounded-2xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8"
        >
          <KpiCard
            icon={DollarSign}
            label="Total Revenue"
            value={fmt$(kpis?.total_revenue)}
            color="bg-primary"
          />
          <KpiCard
            icon={CheckCircle}
            label="Total Appointments"
            value={kpis?.total_appointments ?? '—'}
            color="bg-green-500"
          />
          {/* <KpiCard
            icon={TrendingUp}
            label="Completion Rate"
            value={kpis?.completion_rate != null
              ? `${(kpis.completion_rate).toFixed(1)}%`
              : '—'}
            color="bg-blue-500"
          />
          <KpiCard
            icon={Users}
            label="Patient Growth"
            value={kpis?.patient_growth_pct != null
              ? `${kpis.patient_growth_pct >= 0 ? '+' : ''}${kpis.patient_growth_pct.toFixed(1)}%`
              : '—'}
            color="bg-violet-500"
          /> */}
        </motion.div>
      )}

      <div className="grid grid-cols-1 gap-6">
        {/* Revenue chart — always shown, shows axes even with no data */}
        <div className="rounded-2xl bg-card p-6 border border-border shadow-soft">
          <h3 className="text-xl font-semibold mb-5 text-foreground">Revenue Over Time</h3>
          <RevenueChart view={period} onViewChange={setPeriod} />
        </div>

        {/* Patient intake */}
        <div className="rounded-2xl bg-card p-6 border border-border shadow-soft">
          <h3 className="text-xl font-semibold mb-5 text-foreground">Patient Intake Breakdown</h3>
          <PatientIntakeChart period={period} />
        </div>
      </div>
    </PageLayout>
  );
}