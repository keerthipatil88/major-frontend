import React from 'react'
import { motion } from 'framer-motion'
import { useDashboardStore } from '../store'
import { useSimulatedDataUpdates } from '../hooks'
import { StatsCard } from '../components/cards/Cards'
import { TrainingProgressChart } from '../components/charts/Charts'
import { GlassCard, StatusBadge, ProgressBar } from '../components/shared/StatusBadge'
import { Brain, Activity, Target } from 'lucide-react'
import { trainingMetrics, nodeParticipationByZone } from '../data/mockData'

const FederatedLearning: React.FC = () => {
  const {
    modelAccuracy,
    participatingNodes,
    dataPrivacy,
    anomaliesDetected,
    trainingRound,
  } = useDashboardStore()
  useSimulatedDataUpdates()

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
        <h1 className="text-4xl font-bold">Federated Learning</h1>
        <p className="text-gray-400 mt-2">Distributed AI model training and evaluation</p>
      </motion.div>

      {/* Top Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Model Accuracy"
          value={modelAccuracy.toFixed(1)}
          unit="%"
          change={0.8}
          color="neon-green"
          icon={<Target className="w-8 h-8 text-neon-green" />}
        />
        <StatsCard
          title="Participating Nodes"
          value={participatingNodes}
          change={45}
          color="neon-cyan"
          icon={<Activity className="w-8 h-8 text-neon-cyan" />}
        />
        <StatsCard
          title="Data Privacy"
          value={dataPrivacy}
          unit="%"
          color="neon-blue"
        />
        <StatsCard
          title="Training Round"
          value={trainingRound}
          unit="active"
          color="neon-purple"
          icon={<Brain className="w-8 h-8 text-neon-purple" />}
        />
      </motion.div>

      {/* Training Status */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6 bg-gradient-to-br from-neon-purple/20 border-l-4 border-neon-purple">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-bold mb-2">Current Training Round: {trainingRound}</h3>
              <p className="text-gray-400 mb-4">Federated learning is actively running across the network</p>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">Training Progress</span>
                    <span className="text-sm font-bold text-neon-purple">87%</span>
                  </div>
                  <ProgressBar value={87} statusColor="#8B5CF6" animated={true} />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">Node Participation</span>
                    <span className="text-sm font-bold text-neon-cyan">92%</span>
                  </div>
                  <ProgressBar value={92} statusColor="#00E5FF" animated={true} />
                </div>
              </div>
            </div>
            <div className="ml-4 flex-shrink-0">
              <div className="text-4xl font-bold text-neon-purple">{trainingRound}</div>
              <p className="text-xs text-gray-400">Active Round</p>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Training Metrics */}
      <motion.div variants={itemVariants}>
        <TrainingProgressChart
          title="Weekly Training Accuracy"
          subtitle="Weekly performance across edge nodes"
          data={trainingMetrics.weekly}
        />
      </motion.div>

      {/* Node Participation */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-4">Training Participation by Zone</h3>
          <div className="space-y-4">
            {nodeParticipationByZone.map((zone, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="font-medium">{zone.zone} Zone</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-400">{zone.nodes} nodes</span>
                    <span className="text-sm font-bold text-neon-cyan">{zone.participation}%</span>
                  </div>
                </div>
                <ProgressBar value={zone.participation} statusColor="#00E5FF" />
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Model Performance */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-4">Key Metrics</h3>
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-sm text-gray-400 mb-2">Model Accuracy</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-neon-green">{modelAccuracy.toFixed(1)}%</span>
                <span className="text-xs text-gray-500">↑ 0.8% from last round</span>
              </div>
              <ProgressBar value={modelAccuracy} statusColor="#00D68F" showLabel={false} />
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-sm text-gray-400 mb-2">Data Privacy Score</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-neon-green">{dataPrivacy}%</span>
                <span className="text-xs text-green-400">✓ No personal data</span>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-sm text-gray-400 mb-2">Communication Efficiency</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-neon-blue">98.5%</span>
                <span className="text-xs text-gray-500">Compression ratio</span>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-sm text-gray-400 mb-2">Round Time</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-neon-cyan">2.3h</span>
                <span className="text-xs text-gray-500">Average duration</span>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Anomaly Detection */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-4">Anomaly Detection Feed</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {anomaliesDetected.length > 0 ? (
              anomaliesDetected.map((anomaly) => (
                <motion.div
                  key={anomaly.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-bold">{anomaly.description}</h4>
                      <p className="text-xs text-gray-500 mt-1">{anomaly.timestamp}</p>
                    </div>
                    <StatusBadge
                      status={anomaly.resolved ? 'online' : 'warning'}
                      label={anomaly.resolved ? 'Resolved' : 'Detecting'}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div>
                      <p className="text-xs text-gray-400">Affected Zones</p>
                      <p className="text-sm">{anomaly.affectedZones.join(', ')}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">Anomaly Score</p>
                      <p className="text-sm font-bold">{(anomaly.anomalyScore * 100).toFixed(0)}%</p>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-400">No anomalies detected</p>
              </div>
            )}
          </div>
        </GlassCard>
      </motion.div>

      {/* AI Insights */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard className="p-6 bg-gradient-to-br from-neon-blue/20">
          <h3 className="text-lg font-bold mb-3">🤖 AI Insights</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>• Model has learned peak load patterns with 96% confidence</li>
            <li>• Edge nodes show improved efficiency predictions</li>
            <li>• Anomaly detection capability improved by 8.3% this round</li>
            <li>• 12 new patterns identified across distributed network</li>
          </ul>
        </GlassCard>

        <GlassCard className="p-6 bg-gradient-to-br from-neon-green/20">
          <h3 className="text-lg font-bold mb-3">✓ Recommendations</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>• Continue current training schedule - model converging well</li>
            <li>• Increase node participation in Central zone</li>
            <li>• Deploy updated model to all edge nodes next round</li>
            <li>• Monitor anomaly detection in West zone closely</li>
          </ul>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}

export default FederatedLearning
