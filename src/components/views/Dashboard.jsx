import React from 'react'
import { motion } from 'framer-motion'
import { SoundscapePlayer } from '../SoundscapePlayer'
import { FocusSessionManager } from '../FocusSessionManager'
import { QuickStats } from '../QuickStats'
import { ActivityMonitor } from '../ActivityMonitor'

export function Dashboard() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary">
          Welcome to your Focus Space
        </h1>
        <p className="text-text-secondary">
          Start a focus session and let AI create your perfect soundscape
        </p>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Player */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-6"
        >
          <SoundscapePlayer />
          <ActivityMonitor />
        </motion.div>

        {/* Right Column - Session & Stats */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <FocusSessionManager />
          <QuickStats />
        </motion.div>
      </div>
    </div>
  )
}