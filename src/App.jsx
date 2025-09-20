import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { AuthProvider } from './contexts/AuthContext'
import { AudioProvider } from './contexts/AudioContext'
import { SessionProvider } from './contexts/SessionContext'
import { LoginScreen } from './components/LoginScreen'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    <AuthProvider>
      <AudioProvider>
        <SessionProvider>
          <div className="min-h-screen bg-bg">
            {isAuthenticated ? (
              <AppShell />
            ) : (
              <LoginScreen onLogin={() => setIsAuthenticated(true)} />
            )}
          </div>
        </SessionProvider>
      </AudioProvider>
    </AuthProvider>
  )
}

export default App