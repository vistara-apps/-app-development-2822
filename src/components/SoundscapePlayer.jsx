import React, { useState, useEffect, useRef } from 'react'
import { Play, Pause, Volume2, Waves } from 'lucide-react'
import { useAudio } from '../contexts/AudioContext'
import WaveformVisualizer from './WaveformVisualizer'

const SoundscapePlayer = () => {
  const { 
    isPlaying, 
    currentProfile, 
    volume, 
    togglePlayback, 
    setVolume, 
    setCurrentProfile 
  } = useAudio()

  const profiles = [
    { id: 'forest', name: 'Forest Ambience', description: 'Natural sounds for deep focus' },
    { id: 'rain', name: 'Gentle Rain', description: 'Calming rain sounds' },
    { id: 'cafe', name: 'Coffee Shop', description: 'Ambient cafe atmosphere' },
    { id: 'ocean', name: 'Ocean Waves', description: 'Rhythmic wave sounds' },
  ]

  return (
    <div className="bg-surface rounded-xl p-lg shadow-card">
      <div className="flex items-center justify-between mb-lg">
        <div>
          <h3 className="text-xl font-semibold mb-xs">Adaptive Soundscapes</h3>
          <p className="text-text-secondary">AI-powered ambient sounds that adapt to your focus</p>
        </div>
        <div className="flex items-center gap-sm">
          <Volume2 className="w-4 h-4 text-text-secondary" />
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(parseInt(e.target.value))}
            className="w-20 accent-accent"
          />
        </div>
      </div>

      {/* Waveform Visualizer */}
      <WaveformVisualizer isPlaying={isPlaying} />

      {/* Controls */}
      <div className="flex items-center justify-between mt-lg">
        <div className="flex items-center gap-md">
          <button
            onClick={togglePlayback}
            className="w-12 h-12 bg-accent rounded-full flex items-center justify-center hover:bg-opacity-80 transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 text-white" />
            ) : (
              <Play className="w-6 h-6 text-white ml-1" />
            )}
          </button>
          
          <div>
            <div className="font-medium">{currentProfile?.name || 'Select Profile'}</div>
            <div className="text-sm text-text-secondary">
              {currentProfile?.description || 'Choose a soundscape to begin'}
            </div>
          </div>
        </div>

        <div className="flex gap-sm">
          {profiles.map((profile) => (
            <button
              key={profile.id}
              onClick={() => setCurrentProfile(profile)}
              className={`px-md py-sm rounded-md text-sm transition-colors ${
                currentProfile?.id === profile.id
                  ? 'bg-primary text-white'
                  : 'bg-bg text-text-secondary hover:text-text-primary'
              }`}
            >
              {profile.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SoundscapePlayer