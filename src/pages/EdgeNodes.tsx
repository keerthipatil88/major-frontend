import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDashboardStore } from '../store'
import { useSimulatedDataUpdates } from '../hooks'
import { StatsCard } from '../components/cards/Cards'
import { GlassCard, StatusBadge, ProgressBar } from '../components/shared/StatusBadge'
import { Network, Search, Filter } from 'lucide-react'

const EdgeNodes: React.FC = () => {
  const { edgeNodes, onlineNodes, flParticipants, totalDataStored, avgCpuUsage } = useDashboardStore()
  useSimulatedDataUpdates()

  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterZone, setFilterZone] = useState('all')

  const filteredNodes = useMemo(() => {
    return edgeNodes.filter((node) => {
      const matchesSearch =
        node.computerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        node.stationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        node.id.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = filterStatus === 'all' || node.status === filterStatus
      const matchesZone = filterZone === 'all' || node.zone === filterZone
      return matchesSearch && matchesStatus && matchesZone
    })
  }, [edgeNodes, searchTerm, filterStatus, filterZone])

  const uniqueZones = Array.from(new Set(edgeNodes.map((n) => n.zone)))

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
        <h1 className="text-4xl font-bold">Edge Nodes</h1>
        <p className="text-gray-400 mt-2">Monitor distributed edge computing infrastructure</p>
      </motion.div>

      {/* Top Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Online Nodes"
          value={onlineNodes}
          change={5}
          color="neon-green"
          icon={<Network className="w-8 h-8 text-neon-green" />}
        />
        <StatsCard
          title="FL Participants"
          value={flParticipants}
          change={8}
          color="neon-blue"
        />
        <StatsCard
          title="Total Data Stored"
          value={totalDataStored}
          unit="GB"
          color="neon-cyan"
        />
        <StatsCard
          title="Avg CPU Usage"
          value={avgCpuUsage}
          unit="%"
          color="neon-orange"
        />
      </motion.div>

      {/* Search and Filters */}
      <motion.div variants={itemVariants} className="glass-hover p-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search by node name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-neon-blue/50"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-neon-blue/50"
            >
              <option value="all">All Status</option>
              <option value="online">Online</option>
              <option value="warning">Warning</option>
              <option value="critical">Critical</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Zone Filter */}
          <select
            value={filterZone}
            onChange={(e) => setFilterZone(e.target.value)}
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-neon-blue/50"
          >
            <option value="all">All Zones</option>
            {uniqueZones.map((zone) => (
              <option key={zone} value={zone}>
                {zone.charAt(0).toUpperCase() + zone.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <p className="text-sm text-gray-400">
          Showing {filteredNodes.length} of {edgeNodes.length} nodes
        </p>
      </motion.div>

      {/* Nodes Grid */}
      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredNodes.map((node, idx) => (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.05 }}
              >
                <GlassCard className="p-5 hover">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-bold text-neon-blue">{node.id}</h4>
                      <p className="text-sm text-gray-400">{node.computerName}</p>
                    </div>
                    <StatusBadge status={node.status} />
                  </div>

                  {/* Info Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Station</p>
                      <p className="font-medium">{node.stationName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Zone</p>
                      <p className="font-medium capitalize">{node.zone}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Data Collected</p>
                      <p className="font-medium">{node.dataCollectedGB} GB</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Storage Used</p>
                      <p className="font-medium">{node.storageUsed} GB</p>
                    </div>
                  </div>

                  {/* Training Participation */}
                  <div className="mb-4">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-gray-400">Training Participation</span>
                      <span className="text-xs font-bold">{node.trainingParticipation}%</span>
                    </div>
                    <ProgressBar value={node.trainingParticipation} statusColor="#00E5FF" />
                  </div>

                  {/* CPU Usage */}
                  <div className="mb-4">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-gray-400">CPU Usage</span>
                      <span className="text-xs font-bold">{node.cpuUsage}%</span>
                    </div>
                    <ProgressBar value={node.cpuUsage} />
                  </div>

                  {/* Memory Usage */}
                  <div className="mb-4">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-gray-400">Memory Usage</span>
                      <span className="text-xs font-bold">{node.memoryUsage}%</span>
                    </div>
                    <ProgressBar value={node.memoryUsage} />
                  </div>

                  {/* Last Sync */}
                  <p className="text-xs text-gray-500 border-t border-white/10 pt-3">
                    Last sync: {node.lastSync}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredNodes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No nodes match your criteria</p>
          </div>
        )}
      </motion.div>

      {/* Summary Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <GlassCard className="p-4 text-center">
          <p className="text-sm text-gray-400 mb-1">Online</p>
          <p className="text-2xl font-bold text-neon-green">
            {filteredNodes.filter((n) => n.status === 'online').length}
          </p>
        </GlassCard>

        <GlassCard className="p-4 text-center">
          <p className="text-sm text-gray-400 mb-1">Warning</p>
          <p className="text-2xl font-bold text-neon-orange">
            {filteredNodes.filter((n) => n.status === 'warning').length}
          </p>
        </GlassCard>

        <GlassCard className="p-4 text-center">
          <p className="text-sm text-gray-400 mb-1">Critical</p>
          <p className="text-2xl font-bold text-neon-red">
            {filteredNodes.filter((n) => n.status === 'critical').length}
          </p>
        </GlassCard>

        <GlassCard className="p-4 text-center">
          <p className="text-sm text-gray-400 mb-1">Inactive</p>
          <p className="text-2xl font-bold text-gray-500">
            {filteredNodes.filter((n) => n.status === 'inactive').length}
          </p>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}

export default EdgeNodes
