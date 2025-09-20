import React from 'react'
import { motion } from 'framer-motion'
import { Clock, Target, Zap, TrendingUp } from 'lucide-react'

export function QuickStats() {
  const stats = [
    {
      icon: Clock,
      label: 'Focus Time Today',
      value: '2h 45m',
      change: '+12%',
      color: 'text-primary'
    },
    {
      icon: Target,
      label: 'Sessions Completed',
      value: '7',
      change: '+2',
      color: 'text-accent'
    },
    {
      icon: Zap,
      label: 'Productivity Score',
      value: '92%',
      change: '+5%',
      color: 'text-green-500'
    },
    {
      icon: TrendingUp,
      label: 'Weekly Goal',
      value: '18/20h',
      change: '90%',
      color: 'text-orange-500'
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="card space-y-4"
    >
      <h3 className="text-lg font-semibold text-text-primary">Today's Progress</h3>
      
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="bg-bg/50 rounded-lg p-4 space-y-2"
            >
              <div className="flex items-center space-x-2">
                <Icon className={`w-4 h-4 ${stat.color}`} />
                <span className="text-xs text-text-secondary">{stat.label}</span>
              </div>
              <div className="flex items-end justify-between">
                <span className="text-xl font-bold text-text-primary">{stat.value}</span>
                <span className={`text-xs ${stat.color}`}>{stat.change}</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}