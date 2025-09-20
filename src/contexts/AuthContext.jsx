import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [subscriptionStatus, setSubscriptionStatus] = useState('free')

  const login = (email, password) => {
    // Mock login logic
    const mockUser = {
      userId: '1',
      email,
      subscriptionStatus: 'free',
      preferences: {
        defaultSoundProfile: 'forest',
        sessionDuration: 25,
        breakDuration: 5,
      }
    }
    setUser(mockUser)
    setSubscriptionStatus(mockUser.subscriptionStatus)
    return Promise.resolve(mockUser)
  }

  const logout = () => {
    setUser(null)
    setSubscriptionStatus('free')
  }

  const upgradeSubscription = () => {
    setSubscriptionStatus('pro')
    if (user) {
      setUser({ ...user, subscriptionStatus: 'pro' })
    }
  }

  const value = {
    user,
    subscriptionStatus,
    login,
    logout,
    upgradeSubscription,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}