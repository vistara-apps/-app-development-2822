import React from 'react'
import { Menu } from 'lucide-react'
import { Dashboard } from './views/Dashboard'
import { Soundscapes } from './views/Soundscapes'
import { Sessions } from './views/Sessions'
import { Integrations } from './views/Integrations'
import { Settings } from './views/Settings'

export function MainContent({ currentView, onMobileNavToggle }) {
  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'soundscapes':
        return <Soundscapes />
      case 'sessions':
        return <Sessions />
      case 'integrations':
        return <Integrations />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-surface/50 bg-surface">
        <button
          onClick={onMobileNavToggle}
          className="p-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold text-text-primary">AuraMind</h1>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {renderView()}
      </div>
    </div>
  )
}