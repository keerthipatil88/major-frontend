import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDashboardStore } from '../store'
import { StatsCard } from '../components/cards/Cards'
import { GlassCard, SeverityBadge, StatusBadge } from '../components/shared/StatusBadge'
import { AlertTriangle, CheckCircle, Clock } from 'lucide-react'

const Alerts: React.FC = () => {
  const { alerts, acknowledgeAlert } = useDashboardStore()

  const [filterSeverity, setFilterSeverity] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredAlerts = useMemo(() => {
    return alerts.filter((alert) => {
      const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity
      const matchesStatus = filterStatus === 'all' || alert.status === filterStatus
      return matchesSeverity && matchesStatus
    })
  }, [alerts, filterSeverity, filterStatus])

  const stats = {
    total: alerts.length,
    critical: alerts.filter((a) => a.severity === 'critical').length,
    warning: alerts.filter((a) => a.severity === 'warning').length,
    active: alerts.filter((a) => a.status === 'active').length,
  }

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
        <h1 className="text-4xl font-bold">Alerts</h1>
        <p className="text-gray-400 mt-2">Real-time system alerts and notifications</p>
      </motion.div>

      {/* Top Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Alerts"
          value={stats.total}
          color="neon-blue"
          icon={<AlertTriangle className="w-8 h-8 text-neon-blue" />}
        />
        <StatsCard
          title="Critical"
          value={stats.critical}
          color="neon-red"
          icon={<AlertTriangle className="w-8 h-8 text-neon-red" />}
        />
        <StatsCard
          title="Warnings"
          value={stats.warning}
          color="neon-orange"
        />
        <StatsCard
          title="Active"
          value={stats.active}
          color="neon-cyan"
        />
      </motion.div>

      {/* Filters */}
      <motion.div variants={itemVariants} className="glass-hover p-6 flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <label className="text-sm text-gray-400 block mb-2">Severity Filter</label>
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-neon-blue/50"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="warning">Warning</option>
            <option value="info">Info</option>
          </select>
        </div>

        <div className="flex-1">
          <label className="text-sm text-gray-400 block mb-2">Status Filter</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-neon-blue/50"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="acknowledged">Acknowledged</option>
          </select>
        </div>

        <div className="flex items-end">
          <p className="text-sm text-gray-400">
            Showing {filteredAlerts.length} of {alerts.length} alerts
          </p>
        </div>
      </motion.div>

      {/* Alert Feed */}
      <motion.div variants={itemVariants}>
        <div className="space-y-3">
          <AnimatePresence>
            {filteredAlerts.length > 0 ? (
              filteredAlerts.map((alert) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className={`glass-hover p-5 border-l-4 ${
                    alert.severity === 'critical'
                      ? 'border-l-neon-red'
                      : alert.severity === 'warning'
                      ? 'border-l-neon-orange'
                      : 'border-l-neon-blue'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div
                      className={`mt-1 ${
                        alert.severity === 'critical'
                          ? 'text-neon-red'
                          : alert.severity === 'warning'
                          ? 'text-neon-orange'
                          : 'text-neon-blue'
                      }`}
                    >
                      {alert.severity === 'info' ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : (
                        <AlertTriangle className="w-6 h-6" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2 flex-wrap gap-2">
                        <h4 className="font-bold text-lg">{alert.title}</h4>
                        <div className="flex items-center gap-2">
                          <SeverityBadge severity={alert.severity} />
                          <StatusBadge
                            status={alert.status === 'active' ? 'warning' : 'online'}
                            label={alert.status}
                          />
                        </div>
                      </div>

                      <p className="text-gray-400 text-sm mb-3">{alert.description}</p>

                      <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {alert.timestamp}
                        </div>
                        {alert.zone && (
                          <div className="flex items-center gap-1">
                            <span className="text-gray-400">Zone:</span>
                            <span className="text-gray-300">{alert.zone}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <span className="text-gray-400">Type:</span>
                          <span className="text-gray-300">{alert.type}</span>
                        </div>
                      </div>

                      {alert.status === 'active' && (
                        <div className="mt-3 flex gap-2">
                          <button
                            onClick={() => acknowledgeAlert(alert.id)}
                            className="px-4 py-2 bg-neon-blue/20 hover:bg-neon-blue/30 text-neon-blue rounded-lg text-sm font-medium transition-all"
                          >
                            Acknowledge
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <CheckCircle className="w-12 h-12 text-neon-green mx-auto mb-3 opacity-50" />
                <p className="text-gray-400">No alerts match the selected filters</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Alert Summary */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="p-5 bg-gradient-to-br from-neon-blue/20">
          <p className="text-sm text-gray-400 mb-2">High Load Warnings</p>
          <p className="text-3xl font-bold text-neon-blue">
            {alerts.filter((a) => a.type === 'Load Alert').length}
          </p>
        </GlassCard>

        <GlassCard className="p-5 bg-gradient-to-br from-neon-red/20">
          <p className="text-sm text-gray-400 mb-2">Security Alerts</p>
          <p className="text-3xl font-bold text-neon-red">
            {alerts.filter((a) => a.type === 'Security Alert').length}
          </p>
        </GlassCard>

        <GlassCard className="p-5 bg-gradient-to-br from-neon-orange/20">
          <p className="text-sm text-gray-400 mb-2">Maintenance Alerts</p>
          <p className="text-3xl font-bold text-neon-orange">
            {alerts.filter((a) => a.type === 'Maintenance Alert').length}
          </p>
        </GlassCard>

        <GlassCard className="p-5 bg-gradient-to-br from-neon-purple/20">
          <p className="text-sm text-gray-400 mb-2">System Events</p>
          <p className="text-3xl font-bold text-neon-purple">
            {alerts.filter((a) => a.severity === 'info').length}
          </p>
        </GlassCard>
      </motion.div>

      {/* Alert Guidelines */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard className="p-6 bg-gradient-to-br from-neon-red/20">
          <h3 className="text-lg font-bold mb-3 text-neon-red">🚨 Critical Alerts</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>• Require immediate action</li>
            <li>• System performance may be affected</li>
            <li>• Escalate to operations team</li>
            <li>• Review in real-time monitoring</li>
          </ul>
        </GlassCard>

        <GlassCard className="p-6 bg-gradient-to-br from-neon-green/20">
          <h3 className="text-lg font-bold mb-3 text-neon-green">✓ Best Practices</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>• Acknowledge alerts promptly</li>
            <li>• Investigate root causes</li>
            <li>• Document all actions taken</li>
            <li>• Update alert thresholds as needed</li>
          </ul>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}

export default Alerts
