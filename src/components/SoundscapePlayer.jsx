import React from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, Volume2, Sliders } from 'lucide-react'
import { useAudio } from '../contexts/AudioContext'
import { WaveformVisualizer } from './WaveformVisualizer'

export function SoundscapePlayer() {
  const {
    isPlaying,
    currentProfile,
    volume,
    adaptiveMode,
    play,
    pause,
    changeProfile,
    adjustVolume,
    setAdaptiveMode
  } = useAudio()

  const soundProfiles = [
    { id: 'forest', name: 'Forest', color: 'from-green-600 to-emerald-500' },
    { id: 'ocean', name: 'Ocean', color: 'from-blue-600 to-cyan-500' },
    { id: 'cafe', name: 'Café', color: 'from-amber-600 to-orange-500' },
    { id: 'rain', name: 'Rain', color: 'from-slate-600 to-blue-500' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Adaptive Soundscapes</h2>
          <p className="text-text-secondary text-sm">AI-powered audio environment</p>
        </div>
        <div className="flex items-center space-x-2">
          <Sliders className="w-4 h-4 text-text-secondary" />
          <span className="text-sm text-text-secondary">Adaptive Mode</span>
          <button
            onClick={() => setAdaptiveMode(!adaptiveMode)}
            className={`relative w-11 h-6 rounded-full transition-colors ${
              adaptiveMode ? 'bg-primary' : 'bg-surface'
            }`}
          >
            <div
              className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                adaptiveMode ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Waveform Visualizer */}
      <div className="bg-bg/50 rounded-lg p-6">
        <WaveformVisualizer isPlaying={isPlaying} />
      </div>

      {/* Controls */}
      <div className="space-y-4">
        {/* Play/Pause and Profile */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={isPlaying ? pause : play}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 ${
              isPlaying
                ? 'bg-accent hover:bg-accent/90 text-white'
                : 'bg-primary hover:bg-primary/90 text-white'
            }`}
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
          </button>

          <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {soundProfiles.map((profile) => (
              <button
                key={profile.id}
                onClick={() => changeProfile(profile.id)}
                className={`relative overflow-hidden rounded-lg p-3 text-center transition-all duration-200 ${
                  currentProfile === profile.id
                    ? 'ring-2 ring-accent transform scale-105'
                    : 'hover:scale-105'
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${profile.color} opacity-20`} />
                <div className="relative">
                  <div className={`w-8 h-8 mx-auto mb-1 rounded-full bg-gradient-to-br ${profile.color}`} />
                  <span className="text-xs font-medium text-text-primary">{profile.name}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Volume Control */}
        <div className="flex items-center space-x-4">
          <Volume2 className="w-5 h-5 text-text-secondary" />
          <div className="flex-1">
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={(e) => adjustVolume(parseFloat(e.target.value))}
              className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
          <span className="text-sm text-text-secondary min-w-[3rem] text-right">
            {Math.round(volume * 100)}%
          </span>
        </div>
      </div>
    </motion.div>
  )
}