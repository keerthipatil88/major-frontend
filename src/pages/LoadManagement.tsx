import React from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '../components/shared/StatusBadge'

const LoadManagement: React.FC = () => {
  const recentActions = [
    { time: '14:32', action: 'Load shed from West zone - 2% reduction', status: 'success' },
    { time: '14:28', action: 'Increased capacity in Central zone', status: 'success' },
    { time: '14:25', action: 'Preventive load balancing initiated', status: 'warning' },
    { time: '14:20', action: 'Demand response signal sent to 2,451 nodes', status: 'success' },
    { time: '14:15', action: 'Zone rerouting - traffic optimized', status: 'success' },
  ]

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
      <motion.div variants={itemVariants}>
        <h1 className="text-4xl font-bold">Load Management</h1>
        <p className="text-gray-400 mt-2">Monitor and optimize grid load distribution</p>
      </motion.div>

      <motion.div variants={itemVariants}>
        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-4">Recent Load Balancing Actions</h3>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {recentActions.map((item, idx) => (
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
                  <p className="text-sm">{item.action}</p>
                  <span className="text-xs text-gray-500">{item.time}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}

export default LoadManagement
