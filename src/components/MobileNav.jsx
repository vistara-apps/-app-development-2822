import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Home, Waves, Timer, Settings, Link, Crown } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export function MobileNav({ isOpen, onClose, currentView, onViewChange }) {
  const { subscriptionStatus } = useAuth()

  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'soundscapes', icon: Waves, label: 'Soundscapes' },
    { id: 'sessions', icon: Timer, label: 'Focus Sessions' },
    { id: 'integrations', icon: Link, label: 'Integrations' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ]

  const handleNavClick = (viewId) => {
    onViewChange(viewId)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed left-0 top-0 h-full w-64 bg-surface z-50 md:hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-surface/50">
              <h2 className="text-lg font-semibold text-text-primary">Menu</h2>
              <button
                onClick={onClose}
                className="p-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = currentView === item.id
                
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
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

            {/* Upgrade Button */}
            {subscriptionStatus === 'free' && (
              <div className="p-4 border-t border-surface/50">
                <button className="w-full flex items-center space-x-3 px-4 py-3 bg-gradient-to-r from-accent to-primary rounded-lg text-white font-medium">
                  <Crown className="w-5 h-5" />
                  <span>Upgrade to Pro</span>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}