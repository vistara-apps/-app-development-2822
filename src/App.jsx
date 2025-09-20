import React, { useState } from 'react'
import AppShell from './components/AppShell'
import SoundscapePlayer from './components/SoundscapePlayer'
import FocusSessionManager from './components/FocusSessionManager'
import SoundProfiles from './components/SoundProfiles'
import Integrations from './components/Integrations'
import { AudioProvider } from './contexts/AudioContext'
import { SessionProvider } from './contexts/SessionContext'

function App() {
  const [activeView, setActiveView] = useState('dashboard')

  const renderMainContent = () => {
    switch (activeView) {
      case 'profiles':
        return <SoundProfiles />
      case 'integrations':
        return <Integrations />
      case 'dashboard':
      default:
        return (
          <div className="space-y-lg">
            <SoundscapePlayer />
            <FocusSessionManager />
          </div>
        )
    }
  }

  return (
    <AudioProvider>
      <SessionProvider>
        <AppShell activeView={activeView} onViewChange={setActiveView}>
          {renderMainContent()}
        </AppShell>
      </SessionProvider>
    </AudioProvider>
  )
}

export default App