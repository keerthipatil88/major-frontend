import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useDashboardStore } from '../store'
import { StatsCard } from '../components/cards/Cards'
import { ZoneComparisonChart, ZoneLoadDistribution } from '../components/charts/Charts'
import { GlassCard, StatusBadge, ProgressBar } from '../components/shared/StatusBadge'
import { MapPin, Zap, Activity } from 'lucide-react'
import { substationStatus } from '../data/mockData'

const ZoneAnalysis: React.FC = () => {
  const { zones } = useDashboardStore()
  const [selectedZone, setSelectedZone] = useState(zones[0]?.id || 'north')

  const selectedZoneData = zones.find((z) => z.id === selectedZone)

  const zoneLoadData = zones.map((zone) => ({
    name: zone.name,
    load: zone.load,
    capacity: 100,
  }))

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page Title */}
      <motion.div variants={itemVariants}>
        <h1 className="text-4xl font-bold">Zone Analysis</h1>
        <p className="text-gray-400 mt-2">Detailed metrics for each grid zone</p>
      </motion.div>

      {/* Zone Selection */}
      <motion.div variants={itemVariants}>
        <div className="flex flex-wrap gap-2">
          {zones.map((zone) => (
            <button
              key={zone.id}
              onClick={() => setSelectedZone(zone.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                selectedZone === zone.id
                  ? 'glass-hover bg-gradient-to-r from-neon-blue/30 to-neon-cyan/30 border-neon-blue/50'
                  : 'glass-hover'
              }`}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: zone.color }}
                ></div>
                {zone.name}
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Selected Zone Details */}
      {selectedZoneData && (
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Zone Load"
            value={selectedZoneData.load}
            unit="%"
            color="neon-blue"
            icon={<Zap className="w-8 h-8 text-neon-blue" />}
          />
          <StatsCard
            title="Active Nodes"
            value={selectedZoneData.nodeCount}
            change={12}
            color="neon-cyan"
            icon={<Activity className="w-8 h-8 text-neon-cyan" />}
          />
          <StatsCard
            title="Substations"
            value={selectedZoneData.substations}
            color="neon-green"
          />
          <StatsCard
            title="Status"
            value={selectedZoneData.status}
            color="neon-orange"
            icon={<MapPin className="w-8 h-8 text-neon-orange" />}
          />
        </motion.div>
      )}

      {/* Charts */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ZoneComparisonChart data={zoneLoadData} />
        <ZoneLoadDistribution data={zones.map((z) => ({ name: z.name, load: z.load }))} />
      </motion.div>

      {/* Zone Performance Details */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-4">Zone Performance Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {zones.map((zone) => (
              <motion.div
                key={zone.id}
                whileHover={{ y: -4 }}
                className={`p-4 rounded-lg border ${
                  selectedZone === zone.id
                    ? 'border-white/30 bg-white/10'
                    : 'border-white/10 bg-white/5'
                } transition-all cursor-pointer`}
                onClick={() => setSelectedZone(zone.id)}
              >
                <p className="text-sm text-gray-400 mb-2">{zone.name} Zone</p>
                <p className="text-2xl font-bold mb-3">{zone.load}%</p>
                <ProgressBar value={zone.load} statusColor={zone.color} />
                <div className="mt-3 space-y-1 text-xs text-gray-400">
                  <p>Nodes: {zone.nodeCount}</p>
                  <p>Substations: {zone.substations}</p>
                  <p>
                    <StatusBadge status={zone.status} />
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Substation Status */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-4">Substation Status by Zone</h3>
          <div className="space-y-4">
            {substationStatus.map((zoneStat) => (
              <motion.div
                key={zoneStat.zone}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-4 bg-white/5 rounded-lg border border-white/10"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold">{zoneStat.zone} Zone</h4>
                  <span className="text-sm text-gray-400">{zoneStat.substations} substations</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Operational</p>
                    <p className="text-lg font-bold text-neon-green">{zoneStat.operational}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Warning</p>
                    <p className="text-lg font-bold text-neon-orange">{zoneStat.warning}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Critical</p>
                    <p className="text-lg font-bold text-neon-red">{zoneStat.critical}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Zone Insights */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard className="p-6 bg-gradient-to-br from-neon-green/20">
          <h3 className="text-lg font-bold mb-3">🏆 Best Performing Zone</h3>
          <p className="text-gray-300 mb-4">East Zone</p>
          <div className="space-y-2 text-sm text-gray-300">
            <p>• Lowest average load: 59%</p>
            <p>• 2,156 active nodes</p>
            <p>• 92% efficiency rating</p>
            <p>• All substations operational</p>
          </div>
        </GlassCard>

        <GlassCard className="p-6 bg-gradient-to-br from-neon-orange/20">
          <h3 className="text-lg font-bold mb-3">⚠ Needs Attention</h3>
          <p className="text-gray-300 mb-4">West Zone</p>
          <div className="space-y-2 text-sm text-gray-300">
            <p>• Approaching peak load: 64%</p>
            <p>• 2,341 active nodes</p>
            <p>• 1 substation in warning state</p>
            <p>• Recommend load balancing</p>
          </div>
        </GlassCard>
      </motion.div>

      {/* Recommendations */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6 bg-gradient-to-br from-neon-blue/20">
          <h3 className="text-lg font-bold mb-4">📊 Zone Analysis Recommendations</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <strong>North Zone:</strong> Maintain current load level. Consider shifting some demand to
              supporting substations.
            </li>
            <li>
              <strong>South Zone:</strong> Highest load at 72%. Plan preventive maintenance for substation
              capacity expansion.
            </li>
            <li>
              <strong>East Zone:</strong> Optimal performance. Use as baseline for other zones. Load is well
              distributed.
            </li>
            <li>
              <strong>West Zone:</strong> Substation in warning state requires attention. Implement load
              shedding protocols if needed.
            </li>
            <li>
              <strong>Central Zone:</strong> Good performance with balanced load. Continue monitoring for
              peak hour spikes.
            </li>
          </ul>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}

export default ZoneAnalysis
