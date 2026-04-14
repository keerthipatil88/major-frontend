import React from 'react'

interface StatusBadgeProps {
  status: 'online' | 'warning' | 'critical' | 'inactive'
  label?: string
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label }) => {
  const colors: Record<string, { text: string; bg: string; dot: string }> = {
    online: { text: '#00D68F', bg: 'bg-neon-green/10', dot: 'bg-neon-green' },
    warning: { text: '#F59E0B', bg: 'bg-neon-orange/10', dot: 'bg-neon-orange' },
    critical: { text: '#EF4444', bg: 'bg-neon-red/10', dot: 'bg-neon-red' },
    inactive: { text: '#9CA3AF', bg: 'bg-gray-500/10', dot: 'bg-gray-500' },
  }

  const color = colors[status]

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${color.bg}`}>
      <div className={`w-2.5 h-2.5 rounded-full ${color.dot} animate-pulse`}></div>
      <span style={{ color: color.text }} className="text-xs font-semibold capitalize">
        {label || status}
      </span>
    </div>
  )
}

interface SeverityBadgeProps {
  severity: 'critical' | 'warning' | 'info'
  label?: string
}

export const SeverityBadge: React.FC<SeverityBadgeProps> = ({ severity, label }) => {
  const colors: Record<string, { text: string; bg: string }> = {
    critical: { text: '#EF4444', bg: 'bg-neon-red/10' },
    warning: { text: '#F59E0B', bg: 'bg-neon-orange/10' },
    info: { text: '#1E90FF', bg: 'bg-neon-blue/10' },
  }

  const color = colors[severity]

  return (
    <div className={`inline-block px-3 py-1 rounded-full ${color.bg}`}>
      <span style={{ color: color.text }} className="text-xs font-semibold capitalize">
        {label || severity}
      </span>
    </div>
  )
}

interface StatusIndicatorProps {
  label: string
  status: 'online' | 'warning' | 'critical' | 'inactive'
  value?: string | number
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ label, status, value }) => {
  const statusConfig: Record<string, { color: string; dotColor: string }> = {
    online: { color: '#00D68F', dotColor: 'bg-neon-green' },
    warning: { color: '#F59E0B', dotColor: 'bg-neon-orange' },
    critical: { color: '#EF4444', dotColor: 'bg-neon-red' },
    inactive: { color: '#9CA3AF', dotColor: 'bg-gray-500' },
  }

  const config = statusConfig[status]

  return (
    <div className="glass-hover p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${config.dotColor} animate-pulse`}></div>
          <span className="text-gray-400">{label}</span>
        </div>
        {value && <span style={{ color: config.color }} className="font-semibold">{value}</span>}
      </div>
    </div>
  )
}

interface ProgressBarProps {
  value: number
  max?: number
  statusColor?: string
  showLabel?: boolean
  animated?: boolean
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  statusColor,
  showLabel = false,
  animated = true,
}) => {
  const percentage = Math.min((value / max) * 100, 100)

  let color = statusColor || '#1E90FF'

  if (!statusColor) {
    if (percentage >= 85) color = '#EF4444'
    else if (percentage >= 70) color = '#F59E0B'
    else if (percentage >= 50) color = '#00E5FF'
    else color = '#00D68F'
  }

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2.5 bg-white/10 rounded-full overflow-hidden">
        <div
          style={{
            width: `${percentage}%`,
            backgroundColor: color,
            boxShadow: `0 0 10px ${color}`,
          }}
          className={`h-full rounded-full transition-all ${animated ? 'duration-500' : ''}`}
        ></div>
      </div>
      {showLabel && <span className="text-sm text-gray-400 w-12 text-right">{value.toFixed(1)}%</span>}
    </div>
  )
}

interface AnimatedNumberProps {
  value: number
  decimals?: number
}

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ value, decimals = 0 }) => {
  const [displayValue, setDisplayValue] = React.useState(value)

  React.useEffect(() => {
    const startValue = displayValue
    const endValue = value
    const difference = endValue - startValue
    const steps = 20
    let current = 0

    const interval = setInterval(() => {
      current++
      const newValue = startValue + difference * (current / steps)
      setDisplayValue(newValue)

      if (current === steps) {
        setDisplayValue(endValue)
        clearInterval(interval)
      }
    }, 30)

    return () => clearInterval(interval)
  }, [value])

  return <span>{displayValue.toLocaleString('en-US', { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}</span>
}

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  onClick?: () => void
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', hover = false, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`glass ${hover ? 'glass-hover' : ''} ${className} ${onClick ? 'cursor-pointer' : ''}`}
    >
      {children}
    </div>
  )
}

interface MetricDisplayProps {
  value: string | number
  unit?: string
  label: string
  change?: number
}

export const MetricDisplay: React.FC<MetricDisplayProps> = ({ value, unit, label, change }) => {
  const changeColor = change && change > 0 ? 'text-neon-green' : change && change < 0 ? 'text-neon-red' : 'text-gray-400'

  return (
    <div className="flex flex-col gap-1">
      <p className="text-gray-400 text-sm">{label}</p>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold">{value}</span>
        {unit && <span className="text-gray-500 text-sm">{unit}</span>}
      </div>
      {change !== undefined && (
        <p className={`text-sm ${changeColor} font-semibold`}>
          {change > 0 ? '↑' : change < 0 ? '↓' : ''} {Math.abs(change)}
        </p>
      )}
    </div>
  )
}
