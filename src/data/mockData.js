export const mockGridCards = [
    {
        id: '1',
        title: 'Total Grid Load',
        value: '65.2%',
        unit: 'of capacity',
        change: 2.5,
        status: 'online',
    },
    {
        id: '2',
        title: 'Active Nodes',
        value: '12,847',
        change: 145,
        status: 'online',
    },
    {
        id: '3',
        title: 'Grid Efficiency',
        value: '94.3%',
        change: 1.2,
        status: 'online',
    },
    {
        id: '4',
        title: 'Alerts Today',
        value: '23',
        change: -5,
        status: 'warning',
    },
];
export const mockLoadData = Array.from({ length: 48 }, (_, i) => {
    const baseLoad = 45 + Math.sin(i / 4) * 12;
    const load = Math.max(20, Math.min(95, baseLoad + Math.random() * 15));
    const forecast = Math.max(25, Math.min(98, load + 3 + Math.sin(i / 8) * 4));
    return {
        timestamp: `${String(Math.floor(i / 2)).padStart(2, '0')}:${String((i % 2) * 30).padStart(2, '0')}`,
        load,
        forecast,
        peak: 92,
        capacity: 100,
    };
});
export const mockZones = [
    {
        id: 'north',
        name: 'North',
        load: 68,
        nodeCount: 2845,
        substations: 12,
        status: 'online',
        color: '#1E90FF',
    },
    {
        id: 'south',
        name: 'South',
        load: 72,
        nodeCount: 3102,
        substations: 14,
        status: 'online',
        color: '#00E5FF',
    },
    {
        id: 'east',
        name: 'East',
        load: 59,
        nodeCount: 2156,
        substations: 10,
        status: 'online',
        color: '#00D68F',
    },
    {
        id: 'west',
        name: 'West',
        load: 64,
        nodeCount: 2341,
        substations: 11,
        status: 'warning',
        color: '#F59E0B',
    },
    {
        id: 'central',
        name: 'Central',
        load: 71,
        nodeCount: 2403,
        substations: 13,
        status: 'online',
        color: '#8B5CF6',
    },
];
const stationNames = [
    'North Station 01',
    'South Station 02',
    'East Station 03',
    'West Station 04',
    'Central Station 05',
];
export const mockEdgeNodes = Array.from({ length: 160 }, (_, i) => {
    const zone = ['north', 'south', 'east', 'west', 'central'][i % 5];
    const storageCapacity = 2048;
    const storageUsed = Math.floor(Math.random() * 1400) + 320;
    return {
        id: `EDG-${String(i + 1).padStart(3, '0')}`,
        computerName: `Station Compute Node ${String(i + 1).padStart(3, '0')}`,
        stationName: stationNames[i % stationNames.length],
        zone,
        storageCapacity,
        storageUsed,
        trainingParticipation: Math.floor(60 + Math.random() * 40),
        cpuUsage: Math.floor(Math.random() * 100),
        memoryUsage: Math.floor(Math.random() * 100),
        dataCollectedGB: Math.floor(Math.random() * 1800) + 250,
        status: ['online', 'warning', 'critical', 'inactive'][Math.floor(Math.random() * 4)],
        lastSync: new Date(Date.now() - Math.random() * 600000).toLocaleTimeString(),
    };
});
export const mockAlerts = [
    {
        id: '1',
        title: 'High Load Warning',
        description: 'Load in West Zone approaching peak threshold',
        severity: 'warning',
        type: 'Load Alert',
        timestamp: 'Just now',
        zone: 'West',
        status: 'active',
    },
    {
        id: '2',
        title: 'Node Authentication Failure',
        description: 'Station Compute Node EDG-047 failed authentication attempt',
        severity: 'critical',
        type: 'Security Alert',
        timestamp: '2 minutes ago',
        zone: 'South',
        status: 'active',
    },
    {
        id: '3',
        title: 'Backup Battery Low',
        description: 'Backup battery at 35% capacity in Central Zone',
        severity: 'warning',
        type: 'Maintenance Alert',
        timestamp: '5 minutes ago',
        zone: 'Central',
        status: 'acknowledged',
    },
    {
        id: '4',
        title: 'Signal Degradation',
        description: 'Communication signal weak in sector 4-A',
        severity: 'warning',
        type: 'Network Alert',
        timestamp: '8 minutes ago',
        zone: 'East',
        status: 'active',
    },
    {
        id: '5',
        title: 'FL Training Round Complete',
        description: 'Federated Learning Round 42 completed successfully',
        severity: 'info',
        type: 'FL Alert',
        timestamp: '15 minutes ago',
        status: 'acknowledged',
    },
    {
        id: '6',
        title: 'Security Scan Complete',
        description: 'Daily security scan completed - no threats detected',
        severity: 'info',
        type: 'Security Alert',
        timestamp: '30 minutes ago',
        status: 'acknowledged',
    },
    {
        id: '7',
        title: 'Anomalous Traffic Pattern',
        description: 'Unusual data pattern detected in North Zone network',
        severity: 'critical',
        type: 'Anomaly Alert',
        timestamp: '45 minutes ago',
        zone: 'North',
        status: 'active',
    },
];
export const mockThreats = [
    {
        id: '1',
        type: 'Unauthorized Access Attempt',
        severity: 'critical',
        timestamp: '2 minutes ago',
        source: '192.168.1.105',
        status: 'mitigated',
    },
    {
        id: '2',
        type: 'DDoS Attack Detected',
        severity: 'high',
        timestamp: '15 minutes ago',
        source: 'External',
        status: 'mitigated',
    },
    {
        id: '3',
        type: 'Suspicious Login',
        severity: 'medium',
        timestamp: '1 hour ago',
        source: '10.0.0.50',
        status: 'detected',
    },
];
export const mockAnomalies = [
    {
        id: '1',
        timestamp: new Date(Date.now() - 120000).toLocaleTimeString(),
        anomalyScore: 0.94,
        affectedZones: ['North', 'Central'],
        description: 'Unusual frequency pattern in grid voltage',
        resolved: true,
    },
    {
        id: '2',
        timestamp: new Date(Date.now() - 300000).toLocaleTimeString(),
        anomalyScore: 0.87,
        affectedZones: ['West'],
        description: 'Load spike detected - possible demand surge',
        resolved: true,
    },
    {
        id: '3',
        timestamp: new Date(Date.now() - 600000).toLocaleTimeString(),
        anomalyScore: 0.76,
        affectedZones: ['South'],
        description: 'Communication latency above normal',
        resolved: true,
    },
];
export const hourlyPeakData = Array.from({ length: 24 }, (_, i) => ({
    hour: `${String(i).padStart(2, '0')}:00`,
    peak: 60 + Math.random() * 35,
    current: 40 + Math.random() * 40,
}));
export const zoneLoadDistribution = mockZones.map((zone) => ({
    name: zone.name,
    load: zone.load,
    capacity: 100,
    nodes: zone.nodeCount,
}));
export const computeNodeDistribution = [
    { name: 'Station Compute Nodes', value: 6120 },
    { name: 'Substation Compute Nodes', value: 2480 },
    { name: 'Training Nodes', value: 1240 },
    { name: 'Grid Controllers', value: 520 },
    { name: 'Regional Gateways', value: 257 },
];
export const trainingMetrics = {
    daily: Array.from({ length: 12 }, (_, i) => ({
        round: i + 1,
        accuracy: Math.min(98, 80 + i * 1.2 + Math.random() * 2),
        loss: Math.max(0.12, 0.42 - i * 0.02 + Math.random() * 0.01),
    })),
    weekly: Array.from({ length: 10 }, (_, i) => ({
        round: i + 1,
        accuracy: Math.min(97, 75 + i * 1.4 + Math.random() * 2.5),
        loss: Math.max(0.14, 0.48 - i * 0.025 + Math.random() * 0.015),
    })),
    monthly: Array.from({ length: 8 }, (_, i) => ({
        round: i + 1,
        accuracy: Math.min(96, 70 + i * 1.8 + Math.random() * 2),
        loss: Math.max(0.18, 0.52 - i * 0.03 + Math.random() * 0.02),
    })),
};
export const nodeParticipationByZone = [
    { zone: 'North', nodes: 450, participation: 85 },
    { zone: 'South', nodes: 520, participation: 78 },
    { zone: 'East', nodes: 380, participation: 92 },
    { zone: 'West', nodes: 410, participation: 72 },
    { zone: 'Central', nodes: 220, participation: 88 },
];
export const zoneForecasts = [
    {
        zone: 'North',
        predictedLoadPercent: 72,
        capacityForecast: '1.10 GW',
        warningThreshold: 75,
        data: [
            { timestamp: '00:00', currentLoad: 64, forecastLoad: 68 },
            { timestamp: '04:00', currentLoad: 66, forecastLoad: 70 },
            { timestamp: '08:00', currentLoad: 68, forecastLoad: 72 },
            { timestamp: '12:00', currentLoad: 67, forecastLoad: 73 },
            { timestamp: '16:00', currentLoad: 69, forecastLoad: 75 },
            { timestamp: '20:00', currentLoad: 70, forecastLoad: 74 },
        ],
    },
    {
        zone: 'South',
        predictedLoadPercent: 74,
        capacityForecast: '1.18 GW',
        warningThreshold: 78,
        data: [
            { timestamp: '00:00', currentLoad: 69, forecastLoad: 71 },
            { timestamp: '04:00', currentLoad: 70, forecastLoad: 73 },
            { timestamp: '08:00', currentLoad: 71, forecastLoad: 75 },
            { timestamp: '12:00', currentLoad: 72, forecastLoad: 76 },
            { timestamp: '16:00', currentLoad: 73, forecastLoad: 77 },
            { timestamp: '20:00', currentLoad: 74, forecastLoad: 78 },
        ],
    },
    {
        zone: 'East',
        predictedLoadPercent: 66,
        capacityForecast: '0.98 GW',
        warningThreshold: 70,
        data: [
            { timestamp: '00:00', currentLoad: 60, forecastLoad: 63 },
            { timestamp: '04:00', currentLoad: 61, forecastLoad: 65 },
            { timestamp: '08:00', currentLoad: 62, forecastLoad: 66 },
            { timestamp: '12:00', currentLoad: 63, forecastLoad: 67 },
            { timestamp: '16:00', currentLoad: 64, forecastLoad: 67 },
            { timestamp: '20:00', currentLoad: 65, forecastLoad: 66 },
        ],
    },
    {
        zone: 'West',
        predictedLoadPercent: 70,
        capacityForecast: '1.05 GW',
        warningThreshold: 73,
        data: [
            { timestamp: '00:00', currentLoad: 63, forecastLoad: 68 },
            { timestamp: '04:00', currentLoad: 64, forecastLoad: 69 },
            { timestamp: '08:00', currentLoad: 65, forecastLoad: 70 },
            { timestamp: '12:00', currentLoad: 66, forecastLoad: 71 },
            { timestamp: '16:00', currentLoad: 67, forecastLoad: 72 },
            { timestamp: '20:00', currentLoad: 68, forecastLoad: 71 },
        ],
    },
];
export const substationStatus = [
    { zone: 'North', substations: 12, operational: 11, warning: 1, critical: 0 },
    { zone: 'South', substations: 14, operational: 14, warning: 0, critical: 0 },
    { zone: 'East', substations: 10, operational: 10, warning: 0, critical: 0 },
    { zone: 'West', substations: 11, operational: 10, warning: 1, critical: 0 },
    { zone: 'Central', substations: 13, operational: 13, warning: 0, critical: 0 },
];
