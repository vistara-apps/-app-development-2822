import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Play, Pause, Volume2, SkipBack, SkipForward } from 'lucide-react';

export default function SoundControls() {
  const { state, togglePlayback, setVolume, setActiveProfile } = useApp();

  const handlePrevProfile = () => {
    const currentIndex = state.soundProfiles.findIndex(p => p.profileId === state.activeProfile);
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : state.soundProfiles.length - 1;
    setActiveProfile(state.soundProfiles[prevIndex].profileId);
  };

  const handleNextProfile = () => {
    const currentIndex = state.soundProfiles.findIndex(p => p.profileId === state.activeProfile);
    const nextIndex = currentIndex < state.soundProfiles.length - 1 ? currentIndex + 1 : 0;
    setActiveProfile(state.soundProfiles[nextIndex].profileId);
  };

  return (
    <div className="flex items-center justify-between">
      {/* Playback Controls */}
      <div className="flex items-center space-x-4">
        <button
          onClick={handlePrevProfile}
          className="p-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          <SkipBack size={20} />
        </button>

        <button
          onClick={togglePlayback}
          className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center hover:bg-opacity-90 transition-colors"
        >
          {state.isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>

        <button
          onClick={handleNextProfile}
          className="p-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          <SkipForward size={20} />
        </button>
      </div>

      {/* Volume Control */}
      <div className="flex items-center space-x-3">
        <Volume2 size={20} className="text-text-secondary" />
        <div className="relative w-24">
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={state.volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full h-2 bg-background rounded-lg appearance-none cursor-pointer slider"
          />
        </div>
        <span className="text-xs text-text-secondary w-8">
          {Math.round(state.volume * 100)}%
        </span>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: hsl(200 90% 55%);
          cursor: pointer;
        }
        
        .slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: hsl(200 90% 55%);
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
}