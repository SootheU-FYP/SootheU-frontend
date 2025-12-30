import React, { useState, useEffect } from 'react'
import { format, getDaysInMonth } from 'date-fns'

const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
]

function CalendarPicker({ value, onChange, maxDate, minDate, allowCurrent = false }) {
  const [isOpen, setIsOpen] = useState(false)
  const [view, setView] = useState('year')
  const [selectedYear, setSelectedYear] = useState(null)
  const [selectedMonth, setSelectedMonth] = useState(null)

  const currentYear = new Date().getFullYear()
  const minYear = 1900
  const maxYear = maxDate ? new Date(maxDate).getFullYear() : currentYear

  useEffect(() => {
    if (value && value !== 'current') {
      const date = new Date(value)
      setSelectedYear(date.getFullYear())
      setSelectedMonth(date.getMonth())
    }
  }, [value])

  useEffect(() => {
    const handler = (e) => {
      if (isOpen && !e.target.closest('.calendar-root')) {
        setIsOpen(false)
        setView('year')
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [isOpen])

  const getAvailableDays = () => {
    if (selectedYear == null || selectedMonth == null) return []
    const total = getDaysInMonth(new Date(selectedYear, selectedMonth))
    return Array.from({ length: total }, (_, i) => i + 1).filter(day => {
      const d = new Date(selectedYear, selectedMonth, day)
      if (maxDate && d > new Date(maxDate)) return false
      if (minDate && d < new Date(minDate)) return false
      return true
    })
  }

  const displayValue = () => {
    if (value === 'current') return 'Current'
    if (!value) return 'Select Date'
    try {
      return format(new Date(value), 'MMMM dd, yyyy')
    } catch {
      return 'Select Date'
    }
  }

  return (
    <div className="calendar-root relative w-full">
      {/* Display */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-4 py-3 border-2 rounded-full bg-background cursor-pointer transition hover:border-primary"
      >
        <span className="font-medium text-foreground">
          {displayValue()}
        </span>
        <span className="text-xl">📅</span>
      </div>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-full max-h-[400px] md:max-h-[500px] overflow-y-auto rounded-2xl border-2 bg-card p-5 shadow-soft animate-scale-in">

          {/* YEAR VIEW */}
          {view === 'year' && (
            <div>
              <h3 className="mb-4 pb-3 border-b-2 text-lg font-semibold">
                Select Year
              </h3>

              <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                {Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i).map(year => (
                  <button
                    key={year}
                    onClick={() => {
                      setSelectedYear(year)
                      setView('month')
                    }}
                    className={`rounded-full border-2 px-2 py-3 text-sm font-medium transition hover:-translate-y-0.5
                      ${selectedYear === year
                        ? 'bg-primary text-primary-foreground border-primary-dark'
                        : 'bg-muted'
                      }`}
                  >
                    {year}
                  </button>
                ))}
              </div>

              {allowCurrent && (
                <button
                  onClick={() => {
                    onChange('current')
                    setIsOpen(false)
                  }}
                  className={`mt-4 w-full rounded-full border-2 px-4 py-3 font-semibold transition
                    ${value === 'current'
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-muted text-primary border-primary'
                    }`}
                >
                  Current
                </button>
              )}
            </div>
          )}

          {/* MONTH VIEW */}
          {view === 'month' && (
            <div>
              <div className="mb-4 flex items-center justify-between pb-3 border-b-2">
                <button
                  onClick={() => setView('year')}
                  className="rounded-full border-2 bg-muted px-3 py-1.5 text-sm font-medium transition hover:bg-primary hover:text-white"
                >
                  ← Back
                </button>
                <h3 className="text-lg font-semibold">Select Month</h3>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {MONTHS.map((m, i) => (
                  <button
                    key={m}
                    onClick={() => {
                      setSelectedMonth(i)
                      setView('day')
                    }}
                    className={`rounded-full border-2 px-2 py-3 text-sm font-medium transition hover:-translate-y-0.5
                      ${selectedMonth === i
                        ? 'bg-primary text-primary-foreground border-primary-dark'
                        : 'bg-muted'
                      }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* DAY VIEW */}
          {view === 'day' && (
            <div>
              <div className="mb-4 flex items-center justify-between pb-3 border-b-2">
                <button
                  onClick={() => setView('month')}
                  className="rounded-full border-2 bg-muted px-3 py-1.5 text-sm font-medium transition hover:bg-primary hover:text-white"
                >
                  ← Back
                </button>
                <h3 className="text-lg font-semibold">
                  {MONTHS[selectedMonth]} {selectedYear}
                </h3>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {getAvailableDays().map(day => (
                  <button
                    key={day}
                    onClick={() => {
                      onChange(format(new Date(selectedYear, selectedMonth, day), 'yyyy-MM-dd'))
                      setIsOpen(false)
                      setView('year')
                    }}
                    className="rounded-full border-2 bg-muted px-2 py-3 text-sm font-medium transition hover:-translate-y-0.5 hover:border-primary-light hover:bg-primary/10"
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  )
}

export default CalendarPicker
