import React from 'react'
import { Home, Headphones, Settings, Calendar, User, Play } from 'lucide-react'

const AppShell = ({ children, activeView, onViewChange }) => {
  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'profiles', label: 'Sound Profiles', icon: Headphones },
    { id: 'integrations', label: 'Integrations', icon: Calendar },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <div className="max-w-6xl mx-auto px-6 flex">
        {/* Sidebar */}
        <div className="w-64 min-h-screen bg-surface rounded-lg mr-lg p-lg">
          <div className="flex items-center gap-sm mb-xl">
            <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
              <Play className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-xl font-bold">AuraMind</h1>
          </div>

          <nav className="space-y-sm">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center gap-sm px-md py-sm rounded-md text-left transition-colors ${
                    activeView === item.id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="mt-xl pt-lg border-t border-surface">
            <div className="flex items-center gap-sm">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-medium">Pro Plan</div>
                <div className="text-xs text-text-secondary">Premium user</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 py-lg">
          <div className="mb-lg">
            <h2 className="text-3xl font-semibold mb-sm">Focus Dashboard</h2>
            <p className="text-text-secondary">Your AI-powered soundscape for deep focus</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}

export default AppShell