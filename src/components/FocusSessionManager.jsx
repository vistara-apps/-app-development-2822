import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Play, Pause, Square, Clock, Target, Calendar } from 'lucide-react';

export default function FocusSessionManager() {
  const { 
    state, 
    startSession, 
    pauseSession, 
    completeSession,
    setSessionTime,
    setFocusMode 
  } = useApp();

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const sessionPresets = [
    { label: '15 min', value: 15 * 60 },
    { label: '25 min', value: 25 * 60 },
    { label: '45 min', value: 45 * 60 },
    { label: '90 min', value: 90 * 60 },
  ];

  const progress = ((state.sessionTime - state.timeRemaining) / state.sessionTime) * 100;

  return (
    <div className="bg-surface rounded-xl p-6 shadow-card">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-2">Focus Session</h2>
        <p className="text-text-secondary text-sm">
          Smart session management with Pomodoro timer
        </p>
      </div>

      {/* Timer Display */}
      <div className="text-center mb-6">
        <div className="relative w-32 h-32 mx-auto mb-4">
          {/* Progress Circle */}
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="hsl(230 20% 30%)"
              strokeWidth="8"
              fill="none"
            />
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="hsl(200 90% 55%)"
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 54}`}
              strokeDashoffset={`${2 * Math.PI * 54 * (1 - progress / 100)}`}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          
          {/* Time Display */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-mono font-bold text-text-primary">
              {formatTime(state.timeRemaining)}
            </span>
          </div>
        </div>

        {/* Session Status */}
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Clock size={16} className="text-text-secondary" />
          <span className="text-sm text-text-secondary">
            {state.isSessionActive ? 'Focus Session Active' : 'Ready to Focus'}
          </span>
        </div>
      </div>

      {/* Session Controls */}
      <div className="space-y-4 mb-6">
        {/* Main Control Button */}
        <button
          onClick={() => {
            if (state.isSessionActive) {
              pauseSession();
            } else {
              startSession();
            }
          }}
          className="w-full bg-accent text-white py-3 rounded-lg font-medium hover:bg-opacity-90 transition-colors flex items-center justify-center space-x-2"
        >
          {state.isSessionActive ? (
            <>
              <Pause size={20} />
              <span>Pause Session</span>
            </>
          ) : (
            <>
              <Play size={20} />
              <span>Start Focus Session</span>
            </>
          )}
        </button>

        {/* Stop Button (when active) */}
        {state.isSessionActive && (
          <button
            onClick={completeSession}
            className="w-full bg-background border border-surface text-text-primary py-3 rounded-lg font-medium hover:bg-surface transition-colors flex items-center justify-center space-x-2"
          >
            <Square size={20} />
            <span>Complete Session</span>
          </button>
        )}
      </div>

      {/* Session Length Presets */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-text-secondary mb-3">Session Length</h3>
        <div className="grid grid-cols-2 gap-2">
          {sessionPresets.map((preset) => (
            <button
              key={preset.value}
              onClick={() => setSessionTime(preset.value)}
              disabled={state.isSessionActive}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                state.sessionTime === preset.value
                  ? 'bg-primary text-white'
                  : 'bg-background text-text-secondary hover:text-text-primary hover:bg-surface'
              } ${state.isSessionActive ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Focus Mode Selection */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-text-secondary mb-3">Focus Mode</h3>
        <div className="space-y-2">
          {[
            { key: 'pomodoro', label: 'Pomodoro', icon: Target },
            { key: 'custom', label: 'Custom Timer', icon: Clock },
            { key: 'infinite', label: 'Infinite Focus', icon: Calendar },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setFocusMode(key)}
              disabled={state.isSessionActive}
              className={`w-full flex items-center space-x-3 p-3 rounded-lg text-sm transition-colors ${
                state.focusMode === key
                  ? 'bg-primary text-white'
                  : 'bg-background text-text-secondary hover:text-text-primary hover:bg-surface'
              } ${state.isSessionActive ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Session Stats */}
      <div className="border-t border-surface pt-4">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-accent">{state.completedSessions}</p>
            <p className="text-xs text-text-secondary">Completed</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-accent">
              {Math.floor(state.completedSessions * 25 / 60)}h
            </p>
            <p className="text-xs text-text-secondary">Focus Time</p>
          </div>
        </div>
      </div>
    </div>
  );
}