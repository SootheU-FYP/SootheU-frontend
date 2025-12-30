import React from 'react'
import { patientIntakeData } from '../model/data/mockData'

function PatientIntakeChart({ period = 'weekly' }) {
  const data = patientIntakeData[period] || patientIntakeData.weekly

  const total = data.high.count + data.medium.count + data.low.count
  const totalCompleted =
    data.high.completed + data.medium.completed + data.low.completed
  const totalCancelled =
    data.high.cancelled + data.medium.cancelled + data.low.cancelled

  return (
    <div className="w-full">

      {/* ===== Summary ===== */}
      <div className="
        mb-8 grid gap-4
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
      ">
        <SummaryCard label="Total Patients" value={total} />

        <SummaryCard
          label="Completed"
          value={totalCompleted}
          valueClass="text-emerald-600 dark:text-emerald-400"
        />

        <SummaryCard
          label="Cancelled"
          value={totalCancelled}
          valueClass="text-red-600 dark:text-red-400"
        />
      </div>

      {/* ===== Categories ===== */}
      <div className="
        grid gap-5
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
      ">
        <CategoryCard
          title="High Engagement"
          trend={data.high.trend}
          border="border-emerald-500"
          stats={data.high}
        />

        <CategoryCard
          title="Medium Engagement"
          trend={data.medium.trend}
          border="border-amber-500"
          stats={data.medium}
        />

        <CategoryCard
          title="Low Engagement"
          trend={data.low.trend}
          border="border-red-500"
          stats={data.low}
        />
      </div>
    </div>
  )
}

/* ================= Summary Card ================= */

function SummaryCard({ label, value, valueClass = 'text-primary' }) {
  return (
    <div className="
      rounded-xl border-2 border-border bg-secondary
      p-4 sm:p-5
      text-center
    ">
      <span className="mb-1 block text-xs sm:text-sm text-muted-foreground">
        {label}
      </span>
      <span className={`block text-2xl sm:text-3xl font-bold ${valueClass}`}>
        {value}
      </span>
    </div>
  )
}

/* ================= Category Card ================= */

function CategoryCard({ title, trend, border, stats }) {
  const getTrendIcon = (t) => {
    if (t === 'up') return '📈'
    if (t === 'down') return '📉'
    return '➡️'
  }

  return (
    <div className={`
      rounded-2xl border-2 bg-primary/10
      p-4 sm:p-5
      ${border}
    `}>
      {/* Header */}
      <div className="
        mb-4 flex items-center justify-between
        border-b-2 border-border pb-3
      ">
        <span className="text-sm sm:text-base font-semibold text-primary">
          {title}
        </span>
        <span className="text-lg sm:text-xl">
          {getTrendIcon(trend)}
        </span>
      </div>

      {/* Stats */}
      <div className="flex flex-col gap-3 text-xs sm:text-sm text-muted-foreground">
        <StatRow label="Total" value={stats.count} />
        <StatRow label="Completed" value={stats.completed} positive />
        <StatRow label="Cancelled" value={stats.cancelled} negative />
        <StatRow
          label="Completion Rate"
          value={`${((stats.completed / stats.count) * 100).toFixed(1)}%`}
        />
      </div>
    </div>
  )
}

/* ================= Stat Row ================= */

function StatRow({ label, value, positive, negative }) {
  return (
    <div className="flex items-center justify-between">
      <span>{label}</span>
      <span
        className={`font-semibold ${
          positive
            ? 'text-emerald-600 dark:text-emerald-400'
            : negative
            ? 'text-red-600 dark:text-red-400'
            : 'text-primary'
        }`}
      >
        {value}
      </span>
    </div>
  )
}

export default PatientIntakeChart
