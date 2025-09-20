import React from 'react'
import { motion } from 'framer-motion'

export function Soundscapes() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary">
          Sound Profiles
        </h1>
        <p className="text-text-secondary">
          Manage and customize your soundscape profiles
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="card"
      >
        <div className="text-center py-12">
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            Custom Sound Profiles Coming Soon
          </h3>
          <p className="text-text-secondary">
            Advanced soundscape customization will be available in the next update
          </p>
        </div>
      </motion.div>
    </div>
  )
}