import React from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  ReferenceLine,
} from 'recharts'
import { ChartCard } from '../cards/Cards'
import { ZoneForecast } from '../../types'

const COLORS = ['#1E90FF', '#00E5FF', '#00D68F', '#F59E0B', '#8B5CF6']
const GLOW_COLORS = ['#1E90FF', '#00E5FF', '#00D68F', '#F59E0B', '#EF4444']

interface LoadTrendChartProps {
  data: Array<{ timestamp: string; load: number; forecast: number }>
}

export const LoadTrendChart: React.FC<LoadTrendChartProps> = ({ data }) => {
  return (
    <ChartCard title="Load Trend" subtitle="Real-time Grid Load">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <defs>
            <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1E90FF" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#1E90FF" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="timestamp" stroke="rgba(255,255,255,0.5)" />
          <YAxis stroke="rgba(255,255,255,0.5)" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(14, 24, 56, 0.9)',
              border: '1px solid rgba(30, 144, 255, 0.3)',
              borderRadius: '8px',
            }}
            cursor={{ stroke: 'rgba(30, 144, 255, 0.3)', strokeWidth: 2 }}
          />
          <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.7)' }} />
          <Area
            type="monotone"
            dataKey="load"
            stroke="#1E90FF"
            fillOpacity={1}
            fill="url(#colorLoad)"
            name="Current Grid Load"
          />
          <Line
            type="monotone"
            dataKey="forecast"
            stroke="#F59E0B"
            strokeWidth={3}
            dot={false}
            name="Forecast Load"
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

interface ZoneComparisonChartProps {
  data: Array<{ name: string; load: number; capacity: number }>
}

export const ZoneComparisonChart: React.FC<ZoneComparisonChartProps> = ({ data }) => {
  return (
    <ChartCard title="Zone Load Comparison" subtitle="Load by Zone">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
          <YAxis stroke="rgba(255,255,255,0.5)" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(14, 24, 56, 0.9)',
              border: '1px solid rgba(30, 144, 255, 0.3)',
              borderRadius: '8px',
            }}
          />
          <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.7)' }} />
          <Bar dataKey="load" fill="#1E90FF" name="Current Load" radius={[8, 8, 0, 0]} />
          <Bar dataKey="capacity" fill="rgba(100,150,255,0.3)" name="Capacity" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

interface ComputeNodeDistributionChartProps {
  data: Array<{ name: string; value: number }>
}

export const ComputeNodeDistributionChart: React.FC<ComputeNodeDistributionChartProps> = ({ data }) => {
  return (
    <ChartCard title="Compute Node Distribution" subtitle="Station and Substation Nodes">
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={80}
            outerRadius={120}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(14, 24, 56, 0.9)',
              border: '1px solid rgba(30, 144, 255, 0.3)',
              borderRadius: '8px',
            }}
          />
          <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.7)' }} />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

interface HourlyPeakChartProps {
  data: Array<{ hour: string; peak: number; current: number }>
}

export const HourlyPeakChart: React.FC<HourlyPeakChartProps> = ({ data }) => {
  return (
    <ChartCard title="Hourly Peak Analysis" subtitle="Today's Load Pattern">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="hour" stroke="rgba(255,255,255,0.5)" />
          <YAxis stroke="rgba(255,255,255,0.5)" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(14, 24, 56, 0.9)',
              border: '1px solid rgba(30, 144, 255, 0.3)',
              borderRadius: '8px',
            }}
          />
          <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.7)' }} />
          <Bar dataKey="current" fill="#00E5FF" name="Current Load" radius={[8, 8, 0, 0]} />
          <Bar dataKey="peak" fill="#F59E0B" name="Peak Load" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

interface TrainingProgressChartProps {
  title: string
  subtitle: string
  data: Array<{ round: number; accuracy: number; loss: number }>
}

export const TrainingProgressChart: React.FC<TrainingProgressChartProps> = ({ title, subtitle, data }) => {
  return (
    <ChartCard title={title} subtitle={subtitle}>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="round" stroke="rgba(255,255,255,0.5)" />
          <YAxis yAxisId="left" stroke="rgba(255,255,255,0.5)" />
          <YAxis yAxisId="right" orientation="right" stroke="rgba(255,255,255,0.5)" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(14, 24, 56, 0.9)',
              border: '1px solid rgba(30, 144, 255, 0.3)',
              borderRadius: '8px',
            }}
          />
          <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.7)' }} />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="accuracy"
            stroke="#00D68F"
            strokeWidth={2}
            dot={false}
            name="Accuracy %"
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="loss"
            stroke="#EF4444"
            strokeWidth={2}
            dot={false}
            name="Loss"
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

interface ZoneForecastCardProps {
  forecast: ZoneForecast
}

export const ZoneForecastCard: React.FC<ZoneForecastCardProps> = ({ forecast }) => {
  return (
    <ChartCard title={`${forecast.zone} Zone Forecast`} subtitle="Current vs Forecast Trend">
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={forecast.data}>
          <defs>
            <linearGradient id={`${forecast.zone}-current`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1E90FF" stopOpacity={0.6} />
              <stop offset="95%" stopColor="#1E90FF" stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id={`${forecast.zone}-forecast`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.6} />
              <stop offset="95%" stopColor="#00E5FF" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="timestamp" stroke="rgba(255,255,255,0.5)" />
          <YAxis stroke="rgba(255,255,255,0.5)" />
          <ReferenceLine
            y={forecast.warningThreshold}
            stroke="#F59E0B"
            strokeDasharray="4 6"
            label={{ value: 'Warning Threshold', position: 'right', fill: '#F59E0B', fontSize: 10 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(14, 24, 56, 0.9)',
              border: '1px solid rgba(30, 144, 255, 0.3)',
              borderRadius: '8px',
            }}
          />
          <Area
            type="monotone"
            dataKey="currentLoad"
            stroke="#1E90FF"
            fill={`url(#${forecast.zone}-current)`}
            name="Current Load"
            strokeWidth={2}
          />
          <Line
            type="monotone"
            dataKey="forecastLoad"
            stroke="#00E5FF"
            strokeWidth={2}
            dot={false}
            name="Forecast Load"
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-2 gap-3 mt-4 text-sm text-gray-300">
        <div className="space-y-1">
          <p className="text-xs text-gray-500">Predicted Load</p>
          <p className="font-bold text-white">{forecast.predictedLoadPercent}%</p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-gray-500">Capacity Forecast</p>
          <p className="font-bold text-white">{forecast.capacityForecast}</p>
        </div>
      </div>
    </ChartCard>
  )
}

interface ZoneLoadDistributionProps {
  data: Array<{ name: string; load: number }>
}

export const ZoneLoadDistribution: React.FC<ZoneLoadDistributionProps> = ({ data }) => {
  return (
    <ChartCard title="Zone Load Distribution" subtitle="Current Load per Zone">
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            paddingAngle={2}
            dataKey="load"
            label={({ name, value }) => `${name}: ${value}%`}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={GLOW_COLORS[index % GLOW_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(14, 24, 56, 0.9)',
              border: '1px solid rgba(30, 144, 255, 0.3)',
              borderRadius: '8px',
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
