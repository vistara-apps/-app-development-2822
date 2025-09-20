import React, { createContext, useContext, useState, useRef, useEffect } from 'react'

const AudioContext = createContext()

export const useAudio = () => {
  const context = useContext(AudioContext)
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider')
  }
  return context
}

export const AudioProvider = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentProfile, setCurrentProfile] = useState(null)
  const [volume, setVolume] = useState(50)
  const audioContextRef = useRef(null)
  const oscillatorRef = useRef(null)
  const gainNodeRef = useRef(null)

  useEffect(() => {
    // Initialize Web Audio API
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
      gainNodeRef.current = audioContextRef.current.createGain()
      gainNodeRef.current.connect(audioContextRef.current.destination)
    }

    return () => {
      if (oscillatorRef.current) {
        oscillatorRef.current.stop()
      }
    }
  }, [])

  useEffect(() => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = volume / 100
    }
  }, [volume])

  const generateAmbientSound = (profile) => {
    if (!audioContextRef.current || !gainNodeRef.current) return

    // Stop any existing oscillator
    if (oscillatorRef.current) {
      oscillatorRef.current.stop()
    }

    // Create a simple ambient sound using oscillators
    const oscillator = audioContextRef.current.createOscillator()
    const filter = audioContextRef.current.createBiquadFilter()
    
    oscillator.type = 'brown' in oscillator ? 'brown' : 'sawtooth'
    oscillator.frequency.value = 100 + Math.random() * 50
    
    filter.type = 'lowpass'
    filter.frequency.value = 200
    filter.Q.value = 1

    oscillator.connect(filter)
    filter.connect(gainNodeRef.current)
    
    oscillator.start()
    oscillatorRef.current = oscillator

    // Add some variation for different profiles
    if (profile?.id === 'rain') {
      filter.frequency.value = 300
      oscillator.frequency.value = 80
    } else if (profile?.id === 'ocean') {
      filter.frequency.value = 150
      oscillator.frequency.value = 60
    }
  }

  const togglePlayback = () => {
    if (!audioContextRef.current) return

    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume()
    }

    if (isPlaying) {
      if (oscillatorRef.current) {
        oscillatorRef.current.stop()
        oscillatorRef.current = null
      }
      setIsPlaying(false)
    } else {
      if (currentProfile) {
        generateAmbientSound(currentProfile)
        setIsPlaying(true)
      }
    }
  }

  const handleSetCurrentProfile = (profile) => {
    setCurrentProfile(profile)
    if (isPlaying) {
      generateAmbientSound(profile)
    }
  }

  return (
    <AudioContext.Provider value={{
      isPlaying,
      currentProfile,
      volume,
      togglePlayback,
      setCurrentProfile: handleSetCurrentProfile,
      setVolume
    }}>
      {children}
    </AudioContext.Provider>
  )
}