import React from 'react'
import { motion } from 'framer-motion'
import { useAudio } from '../contexts/AudioContext'

export function WaveformVisualizer({ isPlaying }) {
  const { waveformData } = useAudio()

  return (
    <div className="flex items-center justify-center h-32 space-x-1">
      {Array.from({ length: 64 }, (_, i) => {
        const height = isPlaying ? (waveformData[i] || Math.random() * 100) : 20
        const delay = i * 0.02
        
        return (
          <motion.div
            key={i}
            className="waveform-bar rounded-full"
            style={{
              width: '3px',
              height: isPlaying ? `${Math.max(height * 0.8, 8)}px` : '8px',
            }}
            animate={{
              height: isPlaying ? `${Math.max(height * 0.8, 8)}px` : '8px',
              opacity: isPlaying ? 0.7 + (height / 100) * 0.3 : 0.3,
            }}
            transition={{
              duration: 0.1,
              delay: isPlaying ? delay : 0,
              ease: "easeOut"
            }}
          />
        )
      })}
    </div>
  )
}