import React, { useEffect, useRef } from 'react';
import { useApp } from '../contexts/AppContext';
import AudioVisualizer from './AudioVisualizer';
import SoundControls from './SoundControls';

export default function SoundscapePlayer() {
  const { state, dispatch } = useApp();
  const audioContextRef = useRef(null);
  const oscillatorRef = useRef(null);
  const gainNodeRef = useRef(null);
  const analyserRef = useRef(null);
  const animationFrameRef = useRef(null);

  const currentProfile = state.soundProfiles.find(p => p.profileId === state.activeProfile);

  // Initialize audio context
  useEffect(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      dispatch({ type: 'SET_AUDIO_CONTEXT', payload: audioContextRef.current });
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (oscillatorRef.current) {
        oscillatorRef.current.stop();
      }
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    };
  }, [dispatch]);

  // Generate adaptive soundscape
  const generateSoundscape = (profile) => {
    if (!audioContextRef.current) return;

    const ctx = audioContextRef.current;
    
    // Stop existing oscillator
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
    }

    // Create oscillator for base tone
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const analyser = ctx.createAnalyser();

    // Configure based on profile
    const baseFreq = getBaseFrequency(profile.soundscapeParameters.baseType);
    oscillator.frequency.setValueAtTime(baseFreq, ctx.currentTime);
    oscillator.type = getWaveType(profile.soundscapeParameters.baseType);

    // Set volume
    gainNode.gain.setValueAtTime(state.volume * profile.soundscapeParameters.intensity, ctx.currentTime);

    // Setup analyser for visualization
    analyser.fftSize = 256;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    // Connect nodes
    oscillator.connect(gainNode);
    gainNode.connect(analyser);
    analyser.connect(ctx.destination);

    // Start oscillator
    oscillator.start();

    // Store references
    oscillatorRef.current = oscillator;
    gainNodeRef.current = gainNode;
    analyserRef.current = analyser;

    // Start visualization update loop
    const updateVisualizer = () => {
      if (analyserRef.current && state.isPlaying) {
        analyserRef.current.getByteFrequencyData(dataArray);
        
        // Add some randomness to simulate adaptive changes
        const adaptiveData = Array.from(dataArray).map((value, index) => {
          const adaptiveModifier = Math.sin(Date.now() * 0.001 + index * 0.1) * 20 + 20;
          return Math.min(255, value + adaptiveModifier);
        });
        
        dispatch({ type: 'UPDATE_VISUALIZER_DATA', payload: adaptiveData });
      }
      animationFrameRef.current = requestAnimationFrame(updateVisualizer);
    };

    if (state.isPlaying) {
      updateVisualizer();
    }
  };

  // Helper functions for sound generation
  const getBaseFrequency = (baseType) => {
    const frequencies = {
      nature: 220,
      ambient: 110,
      weather: 80,
      electronic: 440
    };
    return frequencies[baseType] || 220;
  };

  const getWaveType = (baseType) => {
    const waveTypes = {
      nature: 'sine',
      ambient: 'triangle',
      weather: 'sawtooth',
      electronic: 'square'
    };
    return waveTypes[baseType] || 'sine';
  };

  // Handle playback changes
  useEffect(() => {
    if (state.isPlaying && currentProfile) {
      generateSoundscape(currentProfile);
    } else if (oscillatorRef.current) {
      oscillatorRef.current.stop();
      oscillatorRef.current = null;
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }
  }, [state.isPlaying, state.activeProfile]);

  // Handle volume changes
  useEffect(() => {
    if (gainNodeRef.current && currentProfile) {
      gainNodeRef.current.gain.setValueAtTime(
        state.volume * currentProfile.soundscapeParameters.intensity,
        audioContextRef.current?.currentTime || 0
      );
    }
  }, [state.volume, currentProfile]);

  return (
    <div className="bg-surface rounded-xl p-6 shadow-card">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-2">Adaptive Soundscapes</h2>
        <p className="text-text-secondary text-sm">
          AI-powered ambient sounds that adapt to your focus patterns
        </p>
      </div>

      {/* Audio Visualizer */}
      <div className="mb-6">
        <AudioVisualizer data={state.visualizerData} isPlaying={state.isPlaying} />
      </div>

      {/* Sound Controls */}
      <SoundControls />

      {/* Profile Info */}
      {currentProfile && (
        <div className="mt-6 p-4 bg-background rounded-lg">
          <h3 className="font-medium text-text-primary mb-2">{currentProfile.name}</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-text-secondary">Type:</span>
              <span className="text-text-primary ml-2 capitalize">
                {currentProfile.soundscapeParameters.baseType}
              </span>
            </div>
            <div>
              <span className="text-text-secondary">Intensity:</span>
              <span className="text-text-primary ml-2">
                {Math.round(currentProfile.soundscapeParameters.intensity * 100)}%
              </span>
            </div>
            <div className="col-span-2">
              <span className="text-text-secondary">Elements:</span>
              <div className="mt-1 flex flex-wrap gap-1">
                {currentProfile.soundscapeParameters.elements.map((element, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-surface rounded text-xs text-text-primary capitalize"
                  >
                    {element}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}