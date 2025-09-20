import React, { useState, useEffect } from 'react'
import { Play, Pause, Square, Timer, Target } from 'lucide-react'
import { useSession } from '../contexts/SessionContext'

const FocusSessionManager = () => {
  const {
    isSessionActive,
    sessionType,
    remainingTime,
    currentTask,
    startSession,
    pauseSession,
    stopSession,
    setCurrentTask
  } = useSession()

  const [taskInput, setTaskInput] = useState('')

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const sessionTypes = [
    { id: 'pomodoro', name: 'Pomodoro', duration: 25 * 60, description: '25 min focus session' },
    { id: 'deep', name: 'Deep Work', duration: 90 * 60, description: '90 min intensive focus' },
    { id: 'short', name: 'Quick Focus', duration: 15 * 60, description: '15 min focused burst' },
  ]

  return (
    <div className="bg-surface rounded-xl p-lg shadow-card">
      <div className="flex items-center justify-between mb-lg">
        <div>
          <h3 className="text-xl font-semibold mb-xs">Focus Session Manager</h3>
          <p className="text-text-secondary">Smart focus sessions with Pomodoro integration</p>
        </div>
        <div className="flex items-center gap-sm text-text-secondary">
          <Timer className="w-4 h-4" />
          <span className="text-sm">Session tracking enabled</span>
        </div>
      </div>

      {/* Current Task */}
      <div className="mb-lg">
        <label className="block text-sm font-medium mb-sm">Current Task</label>
        <div className="flex gap-sm">
          <input
            type="text"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            placeholder="What are you working on?"
            className="flex-1 bg-bg border border-surface rounded-md px-md py-sm text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent"
          />
          <button
            onClick={() => setCurrentTask(taskInput)}
            className="px-md py-sm bg-primary text-white rounded-md hover:bg-opacity-80 transition-colors"
          >
            Set Task
          </button>
        </div>
        {currentTask && (
          <div className="mt-sm flex items-center gap-sm text-sm text-text-secondary">
            <Target className="w-4 h-4" />
            <span>Current: {currentTask}</span>
          </div>
        )}
      </div>

      {/* Session Timer */}
      <div className="text-center mb-lg">
        <div className="text-4xl font-bold mb-sm">
          {formatTime(remainingTime)}
        </div>
        <div className="text-text-secondary">
          {isSessionActive ? `${sessionType} session in progress` : 'Ready to start'}
        </div>
      </div>

      {/* Session Controls */}
      <div className="flex justify-center gap-sm mb-lg">
        {!isSessionActive ? (
          sessionTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => startSession(type.id, type.duration)}
              className="px-md py-sm bg-accent text-white rounded-md hover:bg-opacity-80 transition-colors text-sm"
            >
              Start {type.name}
            </button>
          ))
        ) : (
          <div className="flex gap-sm">
            <button
              onClick={pauseSession}
              className="px-md py-sm bg-surface text-text-primary rounded-md hover:bg-opacity-80 transition-colors"
            >
              <Pause className="w-4 h-4" />
            </button>
            <button
              onClick={stopSession}
              className="px-md py-sm bg-red-600 text-white rounded-md hover:bg-opacity-80 transition-colors"
            >
              <Square className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Session Types Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-sm">
        {sessionTypes.map((type) => (
          <div key={type.id} className="bg-bg rounded-md p-sm">
            <div className="font-medium text-sm">{type.name}</div>
            <div className="text-xs text-text-secondary">{type.description}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FocusSessionManager