// export const patientIntakeData = {
//   monthly: {
//     Jan: { count: 25, completed: 20, cancelled: 5, trend: 'up' },
//     Feb: { count: 30, completed: 25, cancelled: 5, trend: 'up' },
//     Mar: { count: 18, completed: 14, cancelled: 4, trend: 'down' },
//     Apr: { count: 22, completed: 18, cancelled: 4, trend: 'up' },
//     May: { count: 10, completed: 8, cancelled: 2, trend: 'down' },
//     Jun: { count: 15, completed: 12, cancelled: 3, trend: 'up' },
//     Jul: { count: 20, completed: 17, cancelled: 3, trend: 'up' },
//     Aug: { count: 12, completed: 10, cancelled: 2, trend: 'down' },
//     Sep: { count: 18, completed: 15, cancelled: 3, trend: 'up' },
//     Oct: { count: 24, completed: 20, cancelled: 4, trend: 'up' },
//     Nov: { count: 16, completed: 13, cancelled: 3, trend: 'down' },
//     Dec: { count: 14, completed: 11, cancelled: 3, trend: 'up' },
//   },
// }
import React from 'react';

const patientIntakeData = {
  monthly: [
    { month: 'Jan', high: { count: 15, completed: 14, cancelled: 1 }, medium: { count: 12, completed: 10, cancelled: 2 }, low: { count: 8, completed: 7, cancelled: 1 } },
    { month: 'Feb', high: { count: 18, completed: 16, cancelled: 2 }, medium: { count: 14, completed: 12, cancelled: 2 }, low: { count: 9, completed: 8, cancelled: 1 } },
    // ... all other months
  ],
};

function aggregateYearlyData(monthlyData) {
  return monthlyData.reduce(
    (acc, month) => {
      ['high', 'medium', 'low'].forEach(level => {
        acc[level].count += month[level].count;
        acc[level].completed += month[level].completed;
        acc[level].cancelled += month[level].cancelled;
      });
      return acc;
    },
    {
      high: { count: 0, completed: 0, cancelled: 0 },
      medium: { count: 0, completed: 0, cancelled: 0 },
      low: { count: 0, completed: 0, cancelled: 0 },
    }
  );
}

export default function PatientIntakeYearlySummary() {
  const yearlyData = aggregateYearlyData(patientIntakeData.monthly);

  const totalPatients =
    yearlyData.high.count + yearlyData.medium.count + yearlyData.low.count;
  const totalCompleted =
    yearlyData.high.completed + yearlyData.medium.completed + yearlyData.low.completed;
  const totalCancelled =
    yearlyData.high.cancelled + yearlyData.medium.cancelled + yearlyData.low.cancelled;

  const completionRate = (completed, total) =>
    total > 0 ? ((completed / total) * 100).toFixed(1) : '0.0';

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded-xl shadow space-y-6">
      <h2 className="text-2xl font-semibold text-gray-800">Patient Intake - Yearly Summary</h2>

      {/* Yearly Summary */}
      <div className="grid grid-cols-3 gap-6 text-center">
        <SummaryCard label="Total Patients" value={totalPatients} color="text-purple-600" />
        <SummaryCard label="Completed" value={totalCompleted} color="text-green-600" />
        <SummaryCard label="Cancelled" value={totalCancelled} color="text-red-600" />
      </div>

      {/* Engagement Levels */}
      <div className="grid grid-cols-3 gap-6">
        <EngagementCard
          title="High Engagement"
          data={yearlyData.high}
          color="text-green-600"
          completionRate={completionRate(yearlyData.high.completed, yearlyData.high.count)}
        />
        <EngagementCard
          title="Medium Engagement"
          data={yearlyData.medium}
          color="text-yellow-600"
          completionRate={completionRate(yearlyData.medium.completed, yearlyData.medium.count)}
        />
        <EngagementCard
          title="Low Engagement"
          data={yearlyData.low}
          color="text-red-600"
          completionRate={completionRate(yearlyData.low.completed, yearlyData.low.count)}
        />
      </div>
    </div>
  );
}

function SummaryCard({ label, value, color }) {
  return (
    <div className="rounded-lg p-4 border bg-gray-50">
      <p className="text-sm text-gray-500">{label}</p>
      <p className={`text-3xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

function EngagementCard({ title, data, color, completionRate }) {
  return (
    <div className="rounded-xl border-2 p-6 bg-gray-50 border-current">
      <h3 className={`text-lg font-semibold mb-4 ${color}`}>{title}</h3>
      <ul className="text-gray-700 space-y-1 text-sm">
        <li><strong>Total:</strong> {data.count}</li>
        <li><strong>Completed:</strong> <span className="text-green-600">{data.completed}</span></li>
        <li><strong>Cancelled:</strong> <span className="text-red-600">{data.cancelled}</span></li>
        <li><strong>Completion Rate:</strong> <span className={color}>{completionRate}%</span></li>
      </ul>
    </div>
  );
}
