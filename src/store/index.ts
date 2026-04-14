import { create } from 'zustand'
import {
  GridCard,
  Alert,
  EdgeNode,
  Zone,
  LoadData,
  Threat,
  AnomalyDetection,
} from '../types'
import {
  mockGridCards,
  mockLoadData,
  mockZones,
  mockEdgeNodes,
  mockAlerts,
  mockThreats,
  mockAnomalies,
} from '../data/mockData'

interface DashboardStore {
  // Overview page
  gridCards: GridCard[]
  loadData: LoadData[]
  zones: Zone[]
  
  // Load Management
  currentLoad: number
  peakLoad: number
  availableCapacity: number
  
  // Security
  threats: Threat[]
  encryptionStatus: string
  lastSecurityScan: string
  blockedToday: number
  
  // Federated Learning
  modelAccuracy: number
  participatingNodes: number
  dataPrivacy: number
  anomaliesDetected: AnomalyDetection[]
  trainingRound: number
  
  // Edge Nodes
  edgeNodes: EdgeNode[]
  onlineNodes: number
  flParticipants: number
  totalDataStored: number
  avgCpuUsage: number
  
  // Alerts
  alerts: Alert[]
  
  // Actions
  updateGridCards: (cards: GridCard[]) => void
  updateLoadData: (data: LoadData[]) => void
  updateZones: (zones: Zone[]) => void
  updateEdgeNodes: (nodes: EdgeNode[]) => void
  updateAlerts: (alerts: Alert[]) => void
  acknowledgeAlert: (alertId: string) => void
  updateCurrentLoad: (load: number) => void
  updateModelAccuracy: (accuracy: number) => void
  addThreat: (threat: Threat) => void
  removeThreat: (threatId: string) => void
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  // Initial state
  gridCards: mockGridCards,
  loadData: mockLoadData,
  zones: mockZones,
  
  currentLoad: 65,
  peakLoad: 92,
  availableCapacity: 35,
  
  threats: mockThreats,
  encryptionStatus: 'Kyber-1024',
  lastSecurityScan: 'Today at 2:45 PM',
  blockedToday: 247,
  
  modelAccuracy: 94.5,
  participatingNodes: 2847,
  dataPrivacy: 100,
  anomaliesDetected: mockAnomalies,
  trainingRound: 42,
  
  edgeNodes: mockEdgeNodes,
  onlineNodes: 156,
  flParticipants: 148,
  totalDataStored: 2840,
  avgCpuUsage: 62,
  
  alerts: mockAlerts,
  
  // Actions
  updateGridCards: (cards) => set({ gridCards: cards }),
  updateLoadData: (data) => set({ loadData: data }),
  updateZones: (zones) => set({ zones }),
  updateEdgeNodes: (nodes) => set({ edgeNodes: nodes }),
  updateAlerts: (alerts) => set({ alerts }),
  
  acknowledgeAlert: (alertId) =>
    set((state) => ({
      alerts: state.alerts.map((alert) =>
        alert.id === alertId ? { ...alert, status: 'acknowledged' } : alert
      ),
    })),
  
  updateCurrentLoad: (load) => set({ currentLoad: load }),
  updateModelAccuracy: (accuracy) => set({ modelAccuracy: accuracy }),
  
  addThreat: (threat) =>
    set((state) => ({
      threats: [...state.threats, threat],
    })),
  
  removeThreat: (threatId) =>
    set((state) => ({
      threats: state.threats.filter((t) => t.id !== threatId),
    })),
}))
