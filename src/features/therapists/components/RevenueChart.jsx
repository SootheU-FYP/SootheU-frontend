import React, { useState, useRef } from 'react'
import { createPortal } from 'react-dom'
import { revenueData } from '../model/data/mockData'

function RevenueChart({ view = 'weekly', onViewChange }) {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 })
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
    if (index >= 0 && index < data.length) {
      setHoveredIndex(index)
      // Tooltip position in page coordinates
      setTooltipPos({
        x: rect.left + getX(index),
        y: rect.top + getY(data[index].revenue)
      })
    }
  }

  return (
    
    <div className="rounded-2xl bg-card p-4 shadow-soft md:p-6 relative">
      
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

          {/* Hover line */}
          {hoveredIndex !== null && (
            <line
              x1={getX(hoveredIndex)}
              y1={padding.top}
              x2={getX(hoveredIndex)}
              y2={padding.top + chartHeight}
              stroke="hsl(var(--primary-dark))"
              strokeDasharray="4,4"
              opacity="0.5"
            />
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

      {/* Tooltip rendered outside SVG */}
      {hoveredIndex !== null &&
        createPortal(
          <div
            style={{
              position: 'absolute',
              top: tooltipPos.y - 70, // above point
              left: tooltipPos.x,
              transform: 'translateX(-50%)',
              pointerEvents: 'none',
              zIndex: 9999,
            }}
            className="min-w-[140px] bg-purple-700 text-white rounded-lg p-2 shadow-lg text-xs"
          >
            <div className="font-semibold">{data[hoveredIndex].label}</div>
            <div>Revenue: ${data[hoveredIndex].revenue.toLocaleString()}</div>
            <div>Appointments: {data[hoveredIndex].appointments}</div>
          </div>,
          document.body
        )}
    </div>
  )
}

export default RevenueChart
