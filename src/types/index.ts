// Types for the Smart Grid Dashboard
export interface GridCard {
  id: string
  title: string
  value: string | number
  unit?: string
  change?: number
  status?: 'online' | 'warning' | 'critical'
  icon?: React.ReactNode
  bgColor?: string
}

export interface ChartDataPoint {
  timestamp: string
  value: number
  zone?: string
}

export interface ForecastPoint {
  timestamp: string
  currentLoad: number
  forecastLoad: number
}

export interface ZoneForecast {
  zone: string
  data: ForecastPoint[]
  predictedLoadPercent: number
  capacityForecast: string
  warningThreshold: number
}

export interface TrainingDataPoint {
  round: number
  accuracy: number
  loss: number
}

export interface Zone {
  id: string
  name: string
  load: number
  nodeCount: number
  substations: number
  status: 'online' | 'warning' | 'critical'
  color: string
}

export interface EdgeNode {
  id: string
  computerName: string
  stationName: string
  zone: string
  storageCapacity: number
  storageUsed: number
  trainingParticipation: number
  cpuUsage: number
  memoryUsage: number
  dataCollectedGB: number
  status: 'online' | 'warning' | 'critical' | 'inactive'
  lastSync: string
}

export interface Alert {
  id: string
  title: string
  description: string
  severity: 'critical' | 'warning' | 'info'
  type: string
  timestamp: string
  zone?: string
  status: 'active' | 'acknowledged'
  action?: () => void
}

export interface LoadData {
  timestamp: string
  load: number
  forecast: number
  peak: number
  capacity: number
}

export interface SecurityMetric {
  label: string
  value: number
  total: number
  status: 'secure' | 'warning' | 'critical'
}

export interface FLMetric {
  label: string
  value: number
  unit?: string
  status: 'active' | 'inactive'
}

export interface Threat {
  id: string
  type: string
  severity: 'critical' | 'high' | 'medium'
  timestamp: string
  source: string
  status: 'detected' | 'mitigated'
}

export interface AnomalyDetection {
  id: string
  timestamp: string
  anomalyScore: number
  affectedZones: string[]
  description: string
  resolved: boolean
}
