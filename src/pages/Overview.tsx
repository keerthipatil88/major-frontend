import React from 'react'
import { motion } from 'framer-motion'
import { useDashboardStore } from '../store'
import { useSimulatedDataUpdates } from '../hooks'
import { StatsCard } from '../components/cards/Cards'
import {
  LoadTrendChart,
  ZoneComparisonChart,
  ComputeNodeDistributionChart,
  TrainingProgressChart,
  ZoneForecastCard,
} from '../components/charts/Charts'
import { StatusIndicator, GlassCard } from '../components/shared/StatusBadge'
import { Zap, AlertTriangle, Activity, TrendingUp } from 'lucide-react'
import {
  computeNodeDistribution,
  trainingMetrics,
  zoneForecasts,
} from '../data/mockData'

const Overview: React.FC = () => {
  const { gridCards, loadData, zones } = useDashboardStore()
  useSimulatedDataUpdates()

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
        <h1 className="text-4xl font-bold">System Overview</h1>
        <p className="text-gray-400 mt-2">Real-time monitoring of your smart grid infrastructure</p>
      </motion.div>

      {/* Top Stats */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {gridCards.map((card, index) => (
          <motion.div key={card.id} variants={itemVariants} transition={{ delay: index * 0.1 }}>
            <StatsCard
              title={card.title}
              value={card.value}
              unit={card.unit}
              change={card.change}
              icon={
                index === 0 ? (
                  <Zap className="w-8 h-8 text-neon-blue" />
                ) : index === 1 ? (
                  <Activity className="w-8 h-8 text-neon-cyan" />
                ) : index === 2 ? (
                  <TrendingUp className="w-8 h-8 text-neon-green" />
                ) : (
                  <AlertTriangle className="w-8 h-8 text-neon-orange" />
                )
              }
              color={['neon-blue', 'neon-cyan', 'neon-green', 'neon-orange'][index]}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Training Progress */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <TrainingProgressChart
          title="Daily Training Progress"
          subtitle="Accuracy, loss, and epochs per day"
          data={trainingMetrics.daily}
        />
        <TrainingProgressChart
          title="Weekly Training Progress"
          subtitle="Weekly federated learning overview"
          data={trainingMetrics.weekly}
        />
        <TrainingProgressChart
          title="Monthly Training Progress"
          subtitle="Monthly model convergence"
          data={trainingMetrics.monthly}
        />
      </motion.div>

      {/* Main Charts */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LoadTrendChart data={loadData} />
        <ZoneComparisonChart data={zoneLoadData} />
      </motion.div>

      {/* Forecasting Section */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold">Forecasting</h2>
          <p className="text-gray-400 mt-1">Prediction and capacity planning for each grid zone</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {zoneForecasts.map((forecast) => (
            <ZoneForecastCard key={forecast.zone} forecast={forecast} />
          ))}
        </div>
      </motion.div>

      {/* Secondary Charts and Widgets */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ComputeNodeDistributionChart data={computeNodeDistribution} />

        {/* System Health */}
        <motion.div className="lg:col-span-2 space-y-4">
          <GlassCard className="p-6">
            <h3 className="text-lg font-bold mb-4">Zone Status Overview</h3>
            <div className="space-y-3">
              {zones.slice(0, 5).map((zone) => (
                <StatusIndicator
                  key={zone.id}
                  label={`${zone.name} Zone`}
                  status={zone.status}
                  value={`${zone.load}% Load`}
                />
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>

      {/* Recent Load Balancing Actions */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-4">Recent Load Balancing Actions</h3>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {[
              { time: '14:32', event: 'Load balanced across North and Central zones', status: 'success' },
              { time: '14:28', event: 'FL Round 42 completed with 94.5% accuracy', status: 'success' },
              { time: '14:25', event: 'Anomaly detected in West zone - resolved', status: 'warning' },
              { time: '14:20', event: 'Security scan completed - no threats detected', status: 'success' },
              { time: '14:15', event: 'Node EDG-047 authenticated successfully', status: 'success' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-start gap-3 pb-3 border-b border-white/5 last:border-0"
              >
                <div
                  className={`w-2 h-2 rounded-full margin-top-1 ${
                    item.status === 'success' ? 'bg-neon-green' : 'bg-neon-orange'
                  }`}
                ></div>
                <div className="flex-1">
                  <p className="text-sm">{item.event}</p>
                  <span className="text-xs text-gray-500">{item.time}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Insights */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard className="p-6 bg-gradient-to-br from-neon-green/20">
          <h3 className="text-lg font-bold mb-2">✓ AI Insights</h3>
          <p className="text-gray-400 text-sm">
            Grid efficiency is optimal. Load distribution across zones is balanced. Federated learning model 
            shows 94.3% accuracy in predictive analytics.
          </p>
        </GlassCard>

        <GlassCard className="p-6 bg-gradient-to-br from-neon-blue/20">
          <h3 className="text-lg font-bold mb-2">📊 Key Metrics</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>• Total Edge Compute Nodes: 12,847</li>
            <li>• Average Response Time: 45ms</li>
            <li>• Data Privacy Score: 100%</li>
            <li>• Network Uptime: 99.98%</li>
          </ul>
        </GlassCard>
      </motion.div>

      {/* Real-time Feed */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-4">Real-time Status Feed</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {[
              { time: '14:32', event: 'Load balanced across North and Central zones', status: 'success' },
              { time: '14:28', event: 'FL Round 42 completed with 94.5% accuracy', status: 'success' },
              { time: '14:25', event: 'Anomaly detected in West zone - resolved', status: 'warning' },
              { time: '14:20', event: 'Security scan completed - no threats detected', status: 'success' },
              { time: '14:15', event: 'Node EDG-047 authenticated successfully', status: 'success' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 pb-3 border-b border-white/5 last:border-0">
                <span className="text-xs text-gray-500 whitespace-nowrap">{item.time}</span>
                <div className="flex-1">
                  <p className="text-sm">{item.event}</p>
                </div>
                <div
                  className={`w-2 h-2 rounded-full margin-top-1 ${
                    item.status === 'success' ? 'bg-neon-green' : 'bg-neon-orange'
                  }`}
                ></div>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}

export default Overview
