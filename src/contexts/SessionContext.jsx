import React, { createContext, useContext, useState, useEffect, useRef } from 'react'

const SessionContext = createContext()

export const useSession = () => {
  const context = useContext(SessionContext)
  if (!context) {
    throw new Error('useSession must be used within a SessionProvider')
  }
  return context
}

export const SessionProvider = ({ children }) => {
  const [isSessionActive, setIsSessionActive] = useState(false)
  const [sessionType, setSessionType] = useState('')
  const [remainingTime, setRemainingTime] = useState(0)
  const [currentTask, setCurrentTask] = useState('')
  const [sessionHistory, setSessionHistory] = useState([])
  const intervalRef = useRef(null)

  useEffect(() => {
    if (isSessionActive && remainingTime > 0) {
      intervalRef.current = setInterval(() => {
        setRemainingTime(prev => {
          if (prev <= 1) {
            completeSession()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isSessionActive, remainingTime])

  const startSession = (type, duration) => {
    setSessionType(type)
    setRemainingTime(duration)
    setIsSessionActive(true)
  }

  const pauseSession = () => {
    setIsSessionActive(false)
  }

  const stopSession = () => {
    setIsSessionActive(false)
    setRemainingTime(0)
    setSessionType('')
  }

  const completeSession = () => {
    const session = {
      id: Date.now(),
      type: sessionType,
      task: currentTask,
      completedAt: new Date(),
      duration: sessionType === 'pomodoro' ? 25 * 60 : sessionType === 'deep' ? 90 * 60 : 15 * 60
    }
    
    setSessionHistory(prev => [session, ...prev.slice(0, 9)]) // Keep last 10 sessions
    setIsSessionActive(false)
    setSessionType('')
    setRemainingTime(0)
    
    // Show completion notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Focus session completed!', {
        body: `You've completed a ${sessionType} session${currentTask ? ` working on: ${currentTask}` : ''}`,
        icon: '/favicon.ico'
      })
    }
  }

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  return (
    <SessionContext.Provider value={{
      isSessionActive,
      sessionType,
      remainingTime,
      currentTask,
      sessionHistory,
      startSession,
      pauseSession,
      stopSession,
      setCurrentTask
    }}>
      {children}
    </SessionContext.Provider>
  )
}