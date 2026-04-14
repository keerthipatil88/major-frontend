import React from 'react'
import { motion } from 'framer-motion'
import { useDashboardStore } from '../store'
import { StatsCard } from '../components/cards/Cards'
import { GlassCard, SeverityBadge, StatusBadge } from '../components/shared/StatusBadge'
import { Lock, AlertTriangle, CheckCircle, Clock } from 'lucide-react'

const SecurityCenter: React.FC = () => {
  const { threats, encryptionStatus, lastSecurityScan, blockedToday } = useDashboardStore()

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
        <h1 className="text-4xl font-bold">Security Center</h1>
        <p className="text-gray-400 mt-2">Monitor grid security and encryption status</p>
      </motion.div>

      {/* Top Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Encryption Status"
          value={encryptionStatus}
          unit="Post-Quantum"
          color="neon-green"
          icon={<Lock className="w-8 h-8 text-neon-green" />}
        />
        <StatsCard
          title="Trusted Nodes"
          value="12,847"
          change={23}
          color="neon-blue"
        />
        <StatsCard
          title="Active Threats"
          value={threats.length}
          color="neon-red"
          icon={<AlertTriangle className="w-8 h-8 text-neon-red" />}
        />
        <StatsCard
          title="Blocked Today"
          value={blockedToday}
          unit="attempts"
          color="neon-orange"
        />
      </motion.div>

      {/* Encryption and Auth Status */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Encryption Status */}
        <GlassCard className="p-6 bg-gradient-to-br from-neon-green/20">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-lg font-bold">Encryption Status</h3>
            <CheckCircle className="w-6 h-6 text-neon-green" />
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-sm text-gray-400 mb-1">Algorithm</p>
              <p className="text-lg font-bold">Kyber-1024</p>
              <p className="text-xs text-neon-green mt-2">✓ Post-Quantum Safe</p>
            </div>
            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-sm text-gray-400 mb-1">Certificate Status</p>
              <p className="text-lg font-bold">Valid</p>
              <p className="text-xs text-gray-500 mt-2">Expires in 45 days</p>
            </div>
            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-sm text-gray-400 mb-1">Last Key Rotation</p>
              <p className="text-lg font-bold">2 weeks ago</p>
              <p className="text-xs text-neon-green mt-2">✓ Schedule: Monthly</p>
            </div>
          </div>
        </GlassCard>

        {/* Authentication & Validation */}
        <GlassCard className="p-6 bg-gradient-to-br from-neon-blue/20">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-lg font-bold">Authentication</h3>
            <Lock className="w-6 h-6 text-neon-blue" />
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-sm text-gray-400 mb-1">Primary Method</p>
              <p className="text-lg font-bold">Certificate Auth</p>
              <p className="text-xs text-gray-500 mt-2">RSA-4096 + MFA</p>
            </div>
            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-sm text-gray-400 mb-1">Validation</p>
              <p className="text-lg font-bold">Certificate Chain</p>
              <p className="text-xs text-neon-green mt-2">✓ All nodes validated</p>
            </div>
            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-sm text-gray-400 mb-1">Last Scan</p>
              <p className="text-lg font-bold">{lastSecurityScan}</p>
              <p className="text-xs text-neon-green mt-2">✓ No threats detected</p>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Active Threats */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-4">Active Threats</h3>
          {threats.length > 0 ? (
            <div className="space-y-3">
              {threats.map((threat) => (
                <motion.div
                  key={threat.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-bold">{threat.type}</h4>
                      <p className="text-sm text-gray-400">
                        <Clock className="w-3 h-3 inline mr-1" />
                        {threat.timestamp}
                      </p>
                    </div>
                    <SeverityBadge severity={threat.severity === 'critical' ? 'critical' : 'warning'} />
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-400">Source</p>
                      <p className="font-mono">{threat.source}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Status</p>
                      <StatusBadge
                        status={threat.status === 'mitigated' ? 'online' : 'warning'}
                        label={threat.status}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 text-neon-green mx-auto mb-2 opacity-50" />
              <p className="text-gray-400">No active threats detected</p>
            </div>
          )}
        </GlassCard>
      </motion.div>

      {/* Node Security Table */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-4">Node Security Status</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-gray-400">Node</th>
                  <th className="text-left py-3 px-4 text-gray-400">Zone</th>
                  <th className="text-left py-3 px-4 text-gray-400">Certificate</th>
                  <th className="text-left py-3 px-4 text-gray-400">Auth Method</th>
                  <th className="text-left py-3 px-4 text-gray-400">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { node: 'EDG-001', zone: 'North', cert: 'Valid', auth: 'MFA', status: 'online' },
                  { node: 'EDG-047', zone: 'South', cert: 'Valid', auth: 'MFA', status: 'warning' },
                  { node: 'SUB-012', zone: 'East', cert: 'Valid', auth: 'Cert', status: 'online' },
                  { node: 'DT-345', zone: 'West', cert: 'Valid', auth: 'MFA', status: 'online' },
                  { node: 'VR-089', zone: 'Central', cert: 'Valid', auth: 'Cert', status: 'online' },
                ].map((item, idx) => (
                  <tr key={idx} className="border-b border-white/5 hover:bg-white/5">
                    <td className="py-3 px-4 font-mono text-neon-blue">{item.node}</td>
                    <td className="py-3 px-4">{item.zone}</td>
                    <td className="py-3 px-4">
                      <StatusBadge status="online" label={item.cert} />
                    </td>
                    <td className="py-3 px-4 text-gray-400">{item.auth}</td>
                    <td className="py-3 px-4">
                      <StatusBadge
                        status={item.status === 'online' ? 'online' : 'warning'}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </motion.div>

      {/* Security Recommendations */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="p-6 bg-gradient-to-br from-neon-blue/20">
          <h4 className="font-bold mb-3">🔐 Next Steps</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>• Rotate authentication keys</li>
            <li>• Update node certificates</li>
            <li>• Run penetration test</li>
          </ul>
        </GlassCard>

        <GlassCard className="p-6 bg-gradient-to-br from-neon-green/20">
          <h4 className="font-bold mb-3">✓ Compliance</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>• GDPR compliant</li>
            <li>• IEC 62351 certified</li>
            <li>• NIST standards</li>
          </ul>
        </GlassCard>

        <GlassCard className="p-6 bg-gradient-to-br from-neon-purple/20">
          <h4 className="font-bold mb-3">📊 Metrics</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>• 99.99% uptime</li>
            <li>• Zero breaches</li>
            <li>• 47ms response</li>
          </ul>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}

export default SecurityCenter
