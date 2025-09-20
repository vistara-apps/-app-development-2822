import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, Square, Settings } from 'lucide-react'
import { useSession } from '../contexts/SessionContext'

export function FocusSessionManager() {
  const {
    isSessionActive,
    sessionType,
    timeRemaining,
    sessionDuration,
    breakDuration,
    completedSessions,
    currentTask,
    startSession,
    pauseSession,
    resumeSession,
    stopSession,
    setSessionDuration,
    setBreakDuration,
    formatTime
  } = useSession()

  const [taskInput, setTaskInput] = useState('')
  const [showSettings, setShowSettings] = useState(false)

  const handleStartSession = () => {
    if (taskInput.trim()) {
      startSession(taskInput.trim())
      setTaskInput('')
    } else {
      startSession()
    }
  }

  const progress = sessionType === 'focus' 
    ? 1 - (timeRemaining / (sessionDuration * 60))
    : 1 - (timeRemaining / (breakDuration * 60))

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Focus Session</h3>
          <p className="text-text-secondary text-sm">
            {sessionType === 'focus' ? 'Deep work time' : 'Take a break'}
          </p>
        </div>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="p-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="space-y-4 p-4 bg-bg/50 rounded-lg"
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Focus Duration (minutes)
              </label>
              <input
                type="number"
                value={sessionDuration}
                onChange={(e) => setSessionDuration(parseInt(e.target.value))}
                className="input w-full"
                min="1"
                max="120"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Break Duration (minutes)
              </label>
              <input
                type="number"
                value={breakDuration}
                onChange={(e) => setBreakDuration(parseInt(e.target.value))}
                className="input w-full"
                min="1"
                max="30"
              />
            </div>
          </div>
        </motion.div>
      )}

      {/* Timer Display */}
      <div className="text-center space-y-4">
        <div className="relative w-32 h-32 mx-auto">
          {/* Progress Ring */}
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-surface"
            />
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 54}`}
              strokeDashoffset={`${2 * Math.PI * 54 * (1 - progress)}`}
              className={sessionType === 'focus' ? 'text-primary' : 'text-accent'}
              strokeLinecap="round"
            />
          </svg>
          
          {/* Time Display */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-text-primary">
                {formatTime(timeRemaining)}
              </div>
              <div className="text-xs text-text-secondary capitalize">
                {sessionType}
              </div>
            </div>
          </div>
        </div>

        {/* Current Task */}
        {currentTask && (
          <div className="text-sm text-text-secondary">
            Working on: <span className="text-text-primary font-medium">{currentTask}</span>
          </div>
        )}
      </div>

      {/* Task Input (when not active) */}
      {!isSessionActive && (
        <div>
          <input
            type="text"
            placeholder="What are you working on? (optional)"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            className="input w-full"
            onKeyPress={(e) => e.key === 'Enter' && handleStartSession()}
          />
        </div>
      )}

      {/* Controls */}
      <div className="flex justify-center space-x-3">
        {!isSessionActive ? (
          <button
            onClick={handleStartSession}
            className="btn-primary flex items-center space-x-2"
          >
            <Play className="w-4 h-4" />
            <span>Start Session</span>
          </button>
        ) : (
          <>
            <button
              onClick={isSessionActive ? pauseSession : resumeSession}
              className="btn-secondary flex items-center space-x-2"
            >
              <Pause className="w-4 h-4" />
              <span>Pause</span>
            </button>
            <button
              onClick={stopSession}
              className="btn-secondary flex items-center space-x-2"
            >
              <Square className="w-4 h-4" />
              <span>Stop</span>
            </button>
          </>
        )}
      </div>

      {/* Session Stats */}
      <div className="text-center text-sm text-text-secondary">
        Completed sessions today: <span className="text-text-primary font-medium">{completedSessions}</span>
      </div>
    </motion.div>
  )
}