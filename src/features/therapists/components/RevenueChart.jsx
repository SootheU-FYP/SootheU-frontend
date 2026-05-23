// import React, { useState, useRef, useEffect } from 'react'
// import { createPortal } from 'react-dom'
// import { DashboardController } from '../controller/dashboardController'
// import { useDashboard } from '../context/DashboardContext'

// function RevenueChart({ view = 'weekly', onViewChange }) {
//   const [hoveredIndex, setHoveredIndex] = useState(null)
//   const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 })
//   const [revenueData, setRevenueData] = useState([])
//   const [loading, setLoading] = useState(true)
//   const svgRef = useRef(null)
  
//   const { refreshing } = useDashboard()
//   const currentView = view || 'weekly'

//   useEffect(() => {
//     fetchRevenueData()
//   }, [currentView])

//   const fetchRevenueData = async () => {
//     setLoading(true)
//     try {
//       const response = await DashboardController.getRevenueData(currentView)
//       // Transform API data to match expected format
//       const data = (response.data || []).map(item => ({
//         label: formatDateLabel(item.period, currentView),
//         revenue: parseFloat(item.total_revenue) || 0,
//         appointments: item.appointments || 0,
//         period: item.period
//       }))
//       setRevenueData(data)
//     } catch (error) {
//       console.error('Failed to fetch revenue data:', error)
//       setRevenueData([])
//     } finally {
//       setLoading(false)
//     }
//   }

//   const formatDateLabel = (dateString, viewType) => {
//     if (!dateString) return ''
//     const date = new Date(dateString)
//     if (viewType === 'daily') return date.toLocaleDateString([], { month: 'short', day: 'numeric' })
//     if (viewType === 'weekly') return `W${Math.ceil(date.getDate() / 7)}`
//     if (viewType === 'monthly') return date.toLocaleDateString([], { month: 'short' })
//     return date.getFullYear().toString()
//   }

//   if (loading) {
//     return (
//       <div className="rounded-2xl bg-card p-4 shadow-soft md:p-6">
//         <div className="animate-pulse">
//           <div className="h-8 bg-muted rounded w-48 mb-6"></div>
//           <div className="h-64 bg-muted rounded"></div>
//         </div>
//       </div>
//     )
//   }

//   if (revenueData.length === 0) {
//     return (
//       <div className="rounded-2xl bg-card p-4 shadow-soft md:p-6 text-center">
//         <p className="text-muted-foreground">No revenue data available</p>
//       </div>
//     )
//   }

//   const maxRevenue = Math.max(...revenueData.map(d => d.revenue), 1)

//   const width = 600
//   const height = 300
//   const padding = { top: 40, right: 40, bottom: 40, left: 60 }

//   const chartWidth = width - padding.left - padding.right
//   const chartHeight = height - padding.top - padding.bottom

//   const getX = (i) => padding.left + (i / (revenueData.length - 1)) * chartWidth
//   const getY = (value) => padding.top + chartHeight - (value / maxRevenue) * chartHeight

//   const points = revenueData.map((d, i) => `${getX(i)},${getY(d.revenue)}`).join(' ')
//   const areaPoints = `${padding.left},${padding.top + chartHeight} ${points} ${padding.left + chartWidth},${padding.top + chartHeight}`

//   const handleMouseMove = (e) => {
//     if (!svgRef.current) return
//     const rect = svgRef.current.getBoundingClientRect()
//     const x = e.clientX - rect.left
//     const index = Math.round(((x - padding.left) / chartWidth) * (revenueData.length - 1))
//     if (index >= 0 && index < revenueData.length) {
//       setHoveredIndex(index)
//       setTooltipPos({
//         x: rect.left + getX(index),
//         y: rect.top + getY(revenueData[index].revenue)
//       })
//     }
//   }

//   return (
//     <div className={`rounded-2xl bg-card p-4 shadow-soft md:p-6 relative transition-opacity duration-200 ${refreshing ? 'opacity-50' : ''}`}>
//       {/* Header */}
//       <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
//         <h3 className="text-xl font-semibold text-primary">
//           Revenue & Appointments
//         </h3>

//         {onViewChange && (
//           <div className="flex gap-2 rounded-xl bg-secondary p-1">
//             {['weekly', 'monthly', 'yearly'].map(v => (
//               <button
//                 key={v}
//                 onClick={() => onViewChange(v)}
//                 className={`rounded-lg px-4 py-2 text-sm font-medium transition-all capitalize
//                   ${currentView === v
//                     ? 'bg-primary text-primary-foreground'
//                     : 'text-muted-foreground hover:text-primary'}`}
//               >
//                 {v}
//               </button>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Chart */}
//       <div className="w-full overflow-x-auto">
//         <svg
//           ref={svgRef}
//           width={width}
//           height={height}
//           onMouseMove={handleMouseMove}
//           onMouseLeave={() => setHoveredIndex(null)}
//           className="block"
//         >
//           <defs>
//             <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
//               <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
//               <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
//             </linearGradient>
//           </defs>

//           {/* Grid */}
//           {[0, 1, 2, 3, 4].map(i => {
//             const y = padding.top + (chartHeight / 4) * i
//             return (
//               <line
//                 key={i}
//                 x1={padding.left}
//                 y1={y}
//                 x2={padding.left + chartWidth}
//                 y2={y}
//                 stroke="hsl(var(--secondary))"
//                 strokeDasharray="4,4"
//               />
//             )
//           })}

//           {/* Area */}
//           <polygon points={areaPoints} fill="url(#areaGradient)" />

//           {/* Line */}
//           <polyline
//             points={points}
//             fill="none"
//             stroke="hsl(var(--primary))"
//             strokeWidth="3"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             className="line-draw"
//           />

//           {/* Points */}
//           {revenueData.map((d, i) => (
//             <circle
//               key={i}
//               cx={getX(i)}
//               cy={getY(d.revenue)}
//               r="6"
//               fill="white"
//               stroke="hsl(var(--primary))"
//               strokeWidth="2"
//               className={hoveredIndex === i ? 'animate-pulse-scale' : ''}
//             />
//           ))}

//           {/* Hover line */}
//           {hoveredIndex !== null && (
//             <line
//               x1={getX(hoveredIndex)}
//               y1={padding.top}
//               x2={getX(hoveredIndex)}
//               y2={padding.top + chartHeight}
//               stroke="hsl(var(--primary-dark))"
//               strokeDasharray="4,4"
//               opacity="0.5"
//             />
//           )}

//           {/* X Axis Labels */}
//           {revenueData.map((d, i) => (
//             <text
//               key={i}
//               x={getX(i)}
//               y={height - padding.bottom + 20}
//               textAnchor="middle"
//               fill="hsl(var(--muted-foreground))"
//               fontSize="12"
//             >
//               {d.label}
//             </text>
//           ))}
//         </svg>
//       </div>

//       {/* Tooltip */}
//       {hoveredIndex !== null && createPortal(
//         <div
//           style={{
//             position: 'absolute',
//             top: tooltipPos.y - 70,
//             left: tooltipPos.x,
//             transform: 'translateX(-50%)',
//             pointerEvents: 'none',
//             zIndex: 9999,
//           }}
//           className="min-w-[140px] bg-purple-700 text-white rounded-lg p-2 shadow-lg text-xs"
//         >
//           <div className="font-semibold">{revenueData[hoveredIndex].label}</div>
//           <div>Revenue: ${revenueData[hoveredIndex].revenue.toLocaleString()}</div>
//           <div>Appointments: {revenueData[hoveredIndex].appointments}</div>
//         </div>,
//         document.body
//       )}
//     </div>
//   )
// }

// export default RevenueChart


import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { DashboardController } from '../controller/dashboardController'
import { useDashboard } from '../context/DashboardContext'

function RevenueChart({ view = 'weekly', onViewChange, simplified = false }) {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 })
  const [revenueData, setRevenueData] = useState([])
  const [loading, setLoading] = useState(true)
  const svgRef = useRef(null)
  
  const { dashboardData, refreshing } = useDashboard()
  const currentView = view || 'weekly'

  // For simplified mode (dashboard) - no API call needed
  const stats = dashboardData?.stats
  const todayRevenue = stats?.today_revenue || 0
  const completedSessions = stats?.completed || 0
  const newPatients = stats?.new_patients_today || 0
  const returningPatients = stats?.returning_patients_today || 0

  // Only fetch historical data for full mode (reports page)
  useEffect(() => {
    if (!simplified) {
      fetchRevenueData()
    }
  }, [currentView, simplified])

  const fetchRevenueData = async () => {
    setLoading(true)
    try {
      const response = await DashboardController.getRevenueData(currentView)
      // Transform API data to match expected format
      const data = (response.data || []).map(item => ({
        label: formatDateLabel(item.period, currentView),
        revenue: parseFloat(item.total_revenue) || 0,
        appointments: item.appointments || 0,
        period: item.period
      }))
      setRevenueData(data)
    } catch (error) {
      console.error('Failed to fetch revenue data:', error)
      setRevenueData([])
    } finally {
      setLoading(false)
    }
  }

  const formatDateLabel = (dateString, viewType) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    if (viewType === 'daily') return date.toLocaleDateString([], { month: 'short', day: 'numeric' })
    if (viewType === 'weekly') return `W${Math.ceil(date.getDate() / 7)}`
    if (viewType === 'monthly') return date.toLocaleDateString([], { month: 'short' })
    return date.getFullYear().toString()
  }

  // ============ SIMPLIFIED MODE (for Dashboard) ============
  if (simplified) {
    return (
      <div className={`rounded-2xl bg-card p-6 shadow-soft border border-border transition-opacity duration-200 ${refreshing ? 'opacity-50' : ''}`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary/10">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-foreground">Today's Revenue</h3>
          </div>
          <div className="flex items-center gap-1 text-sm text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            <span>{completedSessions} sessions</span>
          </div>
        </div>
        
        {/* Revenue Amount */}
        <div className="mb-4">
          <div className="text-4xl md:text-5xl font-bold text-primary">
            ${todayRevenue.toFixed(2)}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Today, {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
          <div>
            <p className="text-xs text-muted-foreground mb-1">New Patients</p>
            <p className="text-xl font-semibold text-foreground">{newPatients}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Returning Patients</p>
            <p className="text-xl font-semibold text-foreground">{returningPatients}</p>
          </div>
        </div>
        
        {/* View Details Link */}
        <button
          onClick={() => onViewChange && onViewChange('full')}
          className="mt-4 w-full text-center text-sm text-primary hover:underline transition"
        >
          View detailed revenue report →
        </button>
      </div>
    )
  }

  // ============ FULL CHART MODE (for Reports Page) ============
  if (loading) {
    return (
      <div className="rounded-2xl bg-card p-4 shadow-soft md:p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-48 mb-6"></div>
          <div className="h-64 bg-muted rounded"></div>
        </div>
      </div>
    )
  }

  if (revenueData.length === 0) {
    return (
      <div className="rounded-2xl bg-card p-4 shadow-soft md:p-6 text-center">
        <p className="text-muted-foreground">No revenue data available</p>
      </div>
    )
  }

  const maxRevenue = Math.max(...revenueData.map(d => d.revenue), 1)

  const width = 600
  const height = 300
  const padding = { top: 40, right: 40, bottom: 40, left: 60 }

  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  const getX = (i) => padding.left + (i / (revenueData.length - 1)) * chartWidth
  const getY = (value) => padding.top + chartHeight - (value / maxRevenue) * chartHeight

  const points = revenueData.map((d, i) => `${getX(i)},${getY(d.revenue)}`).join(' ')
  const areaPoints = `${padding.left},${padding.top + chartHeight} ${points} ${padding.left + chartWidth},${padding.top + chartHeight}`

  const handleMouseMove = (e) => {
    if (!svgRef.current) return
    const rect = svgRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const index = Math.round(((x - padding.left) / chartWidth) * (revenueData.length - 1))
    if (index >= 0 && index < revenueData.length) {
      setHoveredIndex(index)
      setTooltipPos({
        x: rect.left + getX(index),
        y: rect.top + getY(revenueData[index].revenue)
      })
    }
  }

  return (
    <div className={`rounded-2xl bg-card p-4 shadow-soft md:p-6 relative transition-opacity duration-200 ${refreshing ? 'opacity-50' : ''}`}>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h3 className="text-xl font-semibold text-primary">
          Revenue & Appointments
        </h3>

        {onViewChange && (
          <div className="flex gap-2 rounded-xl bg-secondary p-1">
            {['weekly', 'monthly', 'yearly'].map(v => (
              <button
                key={v}
                onClick={() => onViewChange(v)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all capitalize
                  ${currentView === v
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-primary'}`}
              >
                {v}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-primary/5 rounded-xl p-3 text-center">
          <p className="text-xs text-muted-foreground">Total Revenue</p>
          <p className="text-lg font-bold text-primary">
            ${revenueData.reduce((sum, d) => sum + d.revenue, 0).toFixed(2)}
          </p>
        </div>
        <div className="bg-primary/5 rounded-xl p-3 text-center">
          <p className="text-xs text-muted-foreground">Avg per Period</p>
          <p className="text-lg font-bold text-primary">
            ${(revenueData.reduce((sum, d) => sum + d.revenue, 0) / revenueData.length).toFixed(2)}
          </p>
        </div>
        <div className="bg-primary/5 rounded-xl p-3 text-center">
          <p className="text-xs text-muted-foreground">Total Appointments</p>
          <p className="text-lg font-bold text-primary">
            {revenueData.reduce((sum, d) => sum + (d.appointments || 0), 0)}
          </p>
        </div>
        <div className="bg-primary/5 rounded-xl p-3 text-center">
          <p className="text-xs text-muted-foreground">Highest Revenue</p>
          <p className="text-lg font-bold text-primary">
            ${Math.max(...revenueData.map(d => d.revenue), 0).toFixed(2)}
          </p>
        </div>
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
          {revenueData.map((d, i) => (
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

          {/* X Axis Labels */}
          {revenueData.map((d, i) => (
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

      {/* Tooltip */}
      {hoveredIndex !== null && createPortal(
        <div
          style={{
            position: 'absolute',
            top: tooltipPos.y - 70,
            left: tooltipPos.x,
            transform: 'translateX(-50%)',
            pointerEvents: 'none',
            zIndex: 9999,
          }}
          className="min-w-[140px] bg-purple-700 text-white rounded-lg p-2 shadow-lg text-xs"
        >
          <div className="font-semibold">{revenueData[hoveredIndex].label}</div>
          <div>Revenue: ${revenueData[hoveredIndex].revenue.toLocaleString()}</div>
          <div>Appointments: {revenueData[hoveredIndex].appointments}</div>
        </div>,
        document.body
      )}
    </div>
  )
}

export default RevenueChart