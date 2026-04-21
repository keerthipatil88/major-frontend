// Utility functions for the dashboard
export const getStatusColor = (status) => {
    switch (status) {
        case 'online':
            return 'text-neon-green';
        case 'warning':
            return 'text-neon-orange';
        case 'critical':
            return 'text-neon-red';
        case 'inactive':
            return 'text-gray-500';
        default:
            return 'text-neon-blue';
    }
};
export const getStatusBgColor = (status) => {
    switch (status) {
        case 'online':
            return 'bg-neon-green/10';
        case 'warning':
            return 'bg-neon-orange/10';
        case 'critical':
            return 'bg-neon-red/10';
        case 'inactive':
            return 'bg-gray-500/10';
        default:
            return 'bg-neon-blue/10';
    }
};
export const getSeverityColor = (severity) => {
    switch (severity) {
        case 'critical':
            return 'text-neon-red';
        case 'warning':
            return 'text-neon-orange';
        case 'info':
            return 'text-neon-blue';
        default:
            return 'text-gray-400';
    }
};
export const getSeverityBgColor = (severity) => {
    switch (severity) {
        case 'critical':
            return 'bg-neon-red/10';
        case 'warning':
            return 'bg-neon-orange/10';
        case 'info':
            return 'bg-neon-blue/10';
        default:
            return 'bg-gray-500/10';
    }
};
export const formatNumber = (num, decimals = 1) => {
    if (num >= 1000000) {
        return `${(num / 1000000).toFixed(decimals)}M`;
    }
    if (num >= 1000) {
        return `${(num / 1000).toFixed(decimals)}K`;
    }
    return num.toFixed(decimals);
};
export const formatPercentage = (value, decimals = 1) => {
    return `${value.toFixed(decimals)}%`;
};
export const formatBytes = (bytes) => {
    if (bytes === 0)
        return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};
export const getZoneColor = (zone) => {
    const colors = {
        North: '#1E90FF',
        South: '#00E5FF',
        East: '#00D68F',
        West: '#F59E0B',
        Central: '#8B5CF6',
    };
    return colors[zone] || '#1E90FF';
};
export const getLoadStatusColor = (load) => {
    if (load >= 85)
        return 'text-neon-red';
    if (load >= 75)
        return 'text-neon-orange';
    if (load >= 50)
        return 'text-neon-cyan';
    return 'text-neon-green';
};
export const getLoadStatusBg = (load) => {
    if (load >= 85)
        return 'bg-neon-red/10';
    if (load >= 75)
        return 'bg-neon-orange/10';
    if (load >= 50)
        return 'bg-neon-cyan/10';
    return 'bg-neon-green/10';
};
export const calculateTrendDirection = (current, previous) => {
    if (current > previous)
        return 'up';
    if (current < previous)
        return 'down';
    return 'stable';
};
export const generateChartGradient = (color) => {
    // This would be used with chart libraries to add gradient color
    return color;
};
