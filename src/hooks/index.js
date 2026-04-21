import { useEffect, useState } from 'react';
import { useDashboardStore } from '../store/index.js';
import { mockLoadData, mockEdgeNodes } from '../data/mockData.js';
export const useSimulatedDataUpdates = () => {
    const { updateCurrentLoad, updateLoadData, updateEdgeNodes, updateModelAccuracy } = useDashboardStore();
    useEffect(() => {
        const interval = setInterval(() => {
            // Simulate load variation
            const baseLoad = 45;
            const variation = Math.sin(Date.now() / 30000) * 20 + (Math.random() - 0.5) * 10;
            const newLoad = Math.max(20, Math.min(95, baseLoad + variation));
            updateCurrentLoad(newLoad);
            // Simulate model accuracy improvement
            const currentTime = Date.now();
            const accuracy = 92 + Math.sin(currentTime / 60000) * 3 + Math.random() * 0.5;
            updateModelAccuracy(Math.max(85, Math.min(99, accuracy)));
            // Update load data
            const newLoadData = Array.from({ length: 48 }, (_, i) => {
                const time = (currentTime / 1000 + i * 300) % 86400;
                const hour = Math.floor(time / 3600);
                const load = 45 + Math.sin(hour / 6) * 20 + Math.sin(time / 300) * 10 + Math.random() * 5;
                const forecast = Math.max(25, Math.min(98, load + 3 + Math.sin(i / 8) * 4));
                return {
                    timestamp: mockLoadData[i].timestamp,
                    load: Math.max(20, Math.min(95, load)),
                    forecast,
                    peak: 92,
                    capacity: 100,
                };
            });
            updateLoadData(newLoadData);
            // Update edge nodes with random variations
            const updatedNodes = mockEdgeNodes.map((node) => ({
                ...node,
                cpuUsage: Math.floor(Math.random() * 100),
                memoryUsage: Math.floor(Math.random() * 100),
                lastSync: new Date().toLocaleTimeString(),
            }));
            updateEdgeNodes(updatedNodes);
        }, 2000); // Update every 2 seconds
        return () => clearInterval(interval);
    }, [updateCurrentLoad, updateLoadData, updateEdgeNodes, updateModelAccuracy]);
};
export const useWindowSize = () => {
    const [size, setSize] = useState({
        width: typeof window !== 'undefined' ? window.innerWidth : 0,
        height: typeof window !== 'undefined' ? window.innerHeight : 0,
    });
    useEffect(() => {
        const handleResize = () => {
            setSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    return size;
};
export const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);
    return isMobile;
};
