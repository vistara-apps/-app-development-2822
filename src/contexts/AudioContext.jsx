import React, { createContext, useContext, useState, useRef, useEffect } from 'react'

const AudioContext = createContext()

export function useAudio() {
  const context = useContext(AudioContext)
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider')
  }
  return context
}

export function AudioProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentProfile, setCurrentProfile] = useState('forest')
  const [volume, setVolume] = useState(0.7)
  const [adaptiveMode, setAdaptiveMode] = useState(true)
  const [waveformData, setWaveformData] = useState([])
  
  const audioContextRef = useRef(null)
  const oscillatorsRef = useRef([])
  const gainNodeRef = useRef(null)

  // Initialize Web Audio API
  useEffect(() => {
    if (typeof window !== 'undefined' && window.AudioContext) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
      gainNodeRef.current = audioContextRef.current.createGain()
      gainNodeRef.current.connect(audioContextRef.current.destination)
    }
    
    return () => {
      stopAllOscillators()
    }
  }, [])

  // Generate mock waveform data
  useEffect(() => {
    const generateWaveform = () => {
      const data = Array.from({ length: 64 }, () => Math.random() * 100)
      setWaveformData(data)
    }

    let interval
    if (isPlaying) {
      generateWaveform()
      interval = setInterval(generateWaveform, 100)
    }

    return () => clearInterval(interval)
  }, [isPlaying])

  const stopAllOscillators = () => {
    oscillatorsRef.current.forEach(osc => {
      try {
        osc.stop()
      } catch (e) {
        // Oscillator might already be stopped
      }
    })
    oscillatorsRef.current = []
  }

  const generateSoundscape = (profile) => {
    if (!audioContextRef.current) return

    stopAllOscillators()

    const profileConfigs = {
      forest: {
        frequencies: [200, 400, 800, 1600],
        gains: [0.1, 0.05, 0.03, 0.02],
        types: ['sine', 'triangle', 'sawtooth', 'sine']
      },
      ocean: {
        frequencies: [80, 160, 320, 640],
        gains: [0.15, 0.08, 0.04, 0.02],
        types: ['sine', 'sine', 'triangle', 'sine']
      },
      cafe: {
        frequencies: [300, 600, 1200, 2400],
        gains: [0.08, 0.06, 0.04, 0.03],
        types: ['triangle', 'sawtooth', 'sine', 'triangle']
      },
      rain: {
        frequencies: [150, 300, 600, 1200],
        gains: [0.12, 0.08, 0.05, 0.03],
        types: ['sawtooth', 'triangle', 'sine', 'sawtooth']
      }
    }

    const config = profileConfigs[profile] || profileConfigs.forest

    config.frequencies.forEach((freq, index) => {
      const oscillator = audioContextRef.current.createOscillator()
      const gain = audioContextRef.current.createGain()
      
      oscillator.type = config.types[index]
      oscillator.frequency.setValueAtTime(freq, audioContextRef.current.currentTime)
      
      gain.gain.setValueAtTime(config.gains[index] * volume, audioContextRef.current.currentTime)
      
      oscillator.connect(gain)
      gain.connect(gainNodeRef.current)
      
      oscillator.start()
      oscillatorsRef.current.push(oscillator)
    })
  }

  const play = () => {
    if (audioContextRef.current?.state === 'suspended') {
      audioContextRef.current.resume()
    }
    generateSoundscape(currentProfile)
    setIsPlaying(true)
  }

  const pause = () => {
    stopAllOscillators()
    setIsPlaying(false)
  }

  const changeProfile = (profile) => {
    setCurrentProfile(profile)
    if (isPlaying) {
      generateSoundscape(profile)
    }
  }

  const adjustVolume = (newVolume) => {
    setVolume(newVolume)
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.setValueAtTime(newVolume, audioContextRef.current?.currentTime || 0)
    }
  }

  const value = {
    isPlaying,
    currentProfile,
    volume,
    adaptiveMode,
    waveformData,
    play,
    pause,
    changeProfile,
    adjustVolume,
    setAdaptiveMode
  }

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  )
}