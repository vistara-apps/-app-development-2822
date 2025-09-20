import React from 'react'
import { motion } from 'framer-motion'
import {
  Brain,
  Home,
  Waves,
  Timer,
  Settings,
  Link,
  Crown,
  LogOut
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export function Sidebar({ currentView, onViewChange }) {
  const { user, subscriptionStatus, logout } = useAuth()

  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'soundscapes', icon: Waves, label: 'Soundscapes' },
    { id: 'sessions', icon: Timer, label: 'Focus Sessions' },
    { id: 'integrations', icon: Link, label: 'Integrations' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ]

  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className="w-64 bg-surface border-r border-surface/50 flex flex-col h-full"
    >
      {/* Logo */}
      <div className="p-6 border-b border-surface/50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-text-primary">AuraMind</h1>
            <p className="text-xs text-text-secondary">Deep Focus</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentView === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-surface/50 space-y-3">
        {subscriptionStatus === 'free' && (
          <button className="w-full flex items-center space-x-3 px-4 py-3 bg-gradient-to-r from-accent to-primary rounded-lg text-white font-medium hover:opacity-90 transition-opacity">
            <Crown className="w-5 h-5" />
            <span>Upgrade to Pro</span>
          </button>
        )}
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">
                {user?.email?.[0]?.toUpperCase() || 'G'}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">
                {user?.email || 'Guest'}
              </p>
              <p className="text-xs text-text-secondary capitalize">
                {subscriptionStatus} Plan
              </p>
            </div>
          </div>
          <button
            onClick={logout}
            className="p-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}