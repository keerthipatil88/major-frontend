import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: string | number
  unit?: string
  change?: number
  icon?: React.ReactNode
  color?: string
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, unit, change, icon, color = 'neon-blue' }) => {
  const colors: Record<string, { gradient: string; shadow: string }> = {
    'neon-blue': {
      gradient: 'from-neon-blue/20 to-transparent',
      shadow: 'shadow-neon-blue',
    },
    'neon-cyan': {
      gradient: 'from-neon-cyan/20 to-transparent',
      shadow: 'shadow-neon-cyan',
    },
    'neon-green': {
      gradient: 'from-neon-green/20 to-transparent',
      shadow: 'shadow-neon-green',
    },
    'neon-orange': {
      gradient: 'from-neon-orange/20 to-transparent',
      shadow: 'shadow-neon-orange',
    },
  }

  const selectedColor = colors[color as keyof typeof colors] || colors['neon-blue']

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`glass-hover bg-gradient-to-br ${selectedColor.gradient} p-6 ${selectedColor.shadow}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-400 text-sm mb-2">{title}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">{value}</span>
            {unit && <span className="text-gray-500 text-sm">{unit}</span>}
          </div>
          {change !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-sm font-semibold ${change > 0 ? 'text-neon-green' : change < 0 ? 'text-neon-red' : 'text-gray-400'}`}>
              {change > 0 && <TrendingUp className="w-4 h-4" />}
              {change < 0 && <TrendingDown className="w-4 h-4" />}
              {Math.abs(change)} {change > 0 ? 'increase' : change < 0 ? 'decrease' : 'stable'}
            </div>
          )}
        </div>
        {icon && <div className="text-2xl opacity-50">{icon}</div>}
      </div>
    </motion.div>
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
    <motion.div whileHover={{ scale: 1.02 }} className="glass-hover p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${config.dotColor} animate-pulse`}></div>
          <span className="text-gray-400">{label}</span>
        </div>
        {value && <span style={{ color: config.color }} className="font-semibold">{value}</span>}
      </div>
    </motion.div>
  )
}

interface ChartCardProps {
  title: string
  children: React.ReactNode
  subtitle?: string
}

export const ChartCard: React.FC<ChartCardProps> = ({ title, children, subtitle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-hover p-6"
    >
      <div className="mb-6">
        <h3 className="text-lg font-bold">{title}</h3>
        {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
      </div>
      {children}
    </motion.div>
  )
}

interface DataCardProps {
  icon?: React.ReactNode
  label: string
  value: string | number
  unit?: string
  color?: string
}

export const DataCard: React.FC<DataCardProps> = ({ icon, label, value, unit, color }) => {
  const bgGradient = color
    ? `bg-gradient-to-br from-${color}/20 to-transparent`
    : 'bg-gradient-to-br from-neon-blue/20 to-transparent'

  return (
    <motion.div whileHover={{ scale: 1.05 }} className={`glass-hover p-4 ${bgGradient}`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-gray-400 text-xs mb-1">{label}</p>
          <p className="text-xl font-bold">
            {value}
            {unit && <span className="text-sm text-gray-500 ml-1">{unit}</span>}
          </p>
        </div>
        {icon && <div className="ml-2 text-xl opacity-50">{icon}</div>}
      </div>
    </motion.div>
  )
}
