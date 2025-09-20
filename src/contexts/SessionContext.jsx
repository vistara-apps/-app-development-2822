import React, { createContext, useContext, useState, useEffect } from 'react'

const SessionContext = createContext()

export function useSession() {
  const context = useContext(SessionContext)
  if (!context) {
    throw new Error('useSession must be used within a SessionProvider')
  }
  return context
}

export function SessionProvider({ children }) {
  const [isSessionActive, setIsSessionActive] = useState(false)
  const [sessionType, setSessionType] = useState('focus') // 'focus' | 'break'
  const [timeRemaining, setTimeRemaining] = useState(25 * 60) // 25 minutes in seconds
  const [sessionDuration, setSessionDuration] = useState(25)
  const [breakDuration, setBreakDuration] = useState(5)
  const [completedSessions, setCompletedSessions] = useState(0)
  const [currentTask, setCurrentTask] = useState('')

  useEffect(() => {
    let interval
    if (isSessionActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => prev - 1)
      }, 1000)
    } else if (timeRemaining === 0 && isSessionActive) {
      completeSession()
    }

    return () => clearInterval(interval)
  }, [isSessionActive, timeRemaining])

  const startSession = (task = '') => {
    setCurrentTask(task)
    setTimeRemaining(sessionDuration * 60)
    setSessionType('focus')
    setIsSessionActive(true)
  }

  const pauseSession = () => {
    setIsSessionActive(false)
  }

  const resumeSession = () => {
    setIsSessionActive(true)
  }

  const stopSession = () => {
    setIsSessionActive(false)
    setTimeRemaining(sessionDuration * 60)
    setCurrentTask('')
  }

  const completeSession = () => {
    if (sessionType === 'focus') {
      setCompletedSessions(prev => prev + 1)
      setSessionType('break')
      setTimeRemaining(breakDuration * 60)
    } else {
      setSessionType('focus')
      setTimeRemaining(sessionDuration * 60)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const value = {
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
  }

  return (
    <SessionContext.Provider value={value}>
      {children}
    </SessionContext.Provider>
  )
}