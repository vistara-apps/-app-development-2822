import React from 'react'
import { motion } from 'framer-motion'
import { Activity, Eye, Brain } from 'lucide-react'

export function ActivityMonitor() {
  const activities = [
    { type: 'typing', intensity: 'High', time: '2 min ago', icon: Activity },
    { type: 'focus', intensity: 'Deep', time: '5 min ago', icon: Brain },
    { type: 'idle', intensity: 'Low', time: '8 min ago', icon: Eye },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="card space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">Activity Monitor</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm text-text-secondary">Live</span>
        </div>
      </div>

      <div className="space-y-3">
        {activities.map((activity, index) => {
          const Icon = activity.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex items-center space-x-3 p-3 bg-bg/30 rounded-lg"
            >
              <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-text-primary capitalize">
                    {activity.type}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    activity.intensity === 'High' ? 'bg-red-500/20 text-red-400' :
                    activity.intensity === 'Deep' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-gray-500/20 text-gray-400'
                  }`}>
                    {activity.intensity}
                  </span>
                </div>
                <span className="text-xs text-text-secondary">{activity.time}</span>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="text-center">
        <p className="text-xs text-text-secondary">
          AI is adapting your soundscape based on detected activity patterns
        </p>
      </div>
    </motion.div>
  )
}