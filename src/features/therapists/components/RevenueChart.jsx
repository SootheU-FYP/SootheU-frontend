import React, { useState, useRef } from 'react'
import { revenueData } from '../model/data/mockData'

function RevenueChart({ view = 'weekly', onViewChange }) {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const svgRef = useRef(null)

  const currentView = view || 'weekly'
  const data = revenueData[currentView] || revenueData.weekly

  const maxRevenue = Math.max(...data.map(d => d.revenue))

  const width = 600
  const height = 300
  const padding = { top: 40, right: 40, bottom: 40, left: 60 }

  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  const getX = (i) =>
    padding.left + (i / (data.length - 1)) * chartWidth

  const getY = (value) =>
    padding.top + chartHeight - (value / maxRevenue) * chartHeight

  const points = data
    .map((d, i) => `${getX(i)},${getY(d.revenue)}`)
    .join(' ')

  const areaPoints = `
    ${padding.left},${padding.top + chartHeight}
    ${points}
    ${padding.left + chartWidth},${padding.top + chartHeight}
  `

  const handleMouseMove = (e) => {
    if (!svgRef.current) return
    const rect = svgRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const index = Math.round(((x - padding.left) / chartWidth) * (data.length - 1))
    if (index >= 0 && index < data.length) setHoveredIndex(index)
  }

  return (
    <div className="rounded-2xl bg-card p-4 shadow-soft md:p-6 ">
      
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h3 className="text-xl font-semibold text-primary">
          Revenue & Appointments
        </h3>

        {onViewChange && (
          <div className="flex gap-2 rounded-xl bg-secondary p-1">
            {['weekly', 'monthly'].map(v => (
              <button
                key={v}
                onClick={() => onViewChange(v)}
                className={`
                  rounded-lg px-4 py-2 text-sm font-medium transition-all
                  ${currentView === v
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-primary'}
                `}
              >
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Chart */}
      <div className="w-full overflow-x-auto">
        <svg
          ref={svgRef}
          width={width}
          height={height}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredIndex(null)}
          className="block"
        >
          <defs>
            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grid */}
          {[0, 1, 2, 3, 4].map(i => {
            const y = padding.top + (chartHeight / 4) * i
            return (
              <line
                key={i}
                x1={padding.left}
                y1={y}
                x2={padding.left + chartWidth}
                y2={y}
                stroke="hsl(var(--secondary))"
                strokeDasharray="4,4"
              />
            )
          })}

          {/* Area */}
          <polygon points={areaPoints} fill="url(#areaGradient)" />

          {/* Line */}
          <polyline
            points={points}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="line-draw"
          />

          {/* Points */}
          {data.map((d, i) => (
            <circle
              key={i}
              cx={getX(i)}
              cy={getY(d.revenue)}
              r="6"
              fill="white"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              className={hoveredIndex === i ? 'animate-pulse-scale' : ''}
            />
          ))}

          {/* Hover */}
          {hoveredIndex !== null && (
            <g>
              <line
                x1={getX(hoveredIndex)}
                y1={padding.top}
                x2={getX(hoveredIndex)}
                y2={padding.top + chartHeight}
                stroke="hsl(var(--primary-dark))"
                strokeDasharray="4,4"
                opacity="0.5"
              />

              <circle
                cx={getX(hoveredIndex)}
                cy={getY(data[hoveredIndex].revenue)}
                r="8"
                fill="hsl(var(--primary))"
                className="animate-pulse-scale"
              />

              {/* Tooltip */}
              <g transform={`translate(${getX(hoveredIndex)}, ${padding.top - 10})`}>
                <rect
                  x="-60"
                  y="-50"
                  width="120"
                  height="65"
                  rx="8"
                  fill="hsl(var(--primary-dark))"
                  opacity="0.95"
                />
                <text x="0" y="-30" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">
                  {data[hoveredIndex].label}
                </text>
                <text x="0" y="-15" textAnchor="middle" fill="white" fontSize="10">
                  Revenue: ${data[hoveredIndex].revenue.toLocaleString()}
                </text>
                <text x="0" y="0" textAnchor="middle" fill="white" fontSize="10">
                  Appointments: {data[hoveredIndex].appointments}
                </text>
              </g>
            </g>
          )}

          {/* X Axis */}
          {data.map((d, i) => (
            <text
              key={i}
              x={getX(i)}
              y={height - padding.bottom + 20}
              textAnchor="middle"
              fill="hsl(var(--muted-foreground))"
              fontSize="12"
            >
              {d.label}
            </text>
          ))}
        </svg>
      </div>
    </div>
  )
}

export default RevenueChart
