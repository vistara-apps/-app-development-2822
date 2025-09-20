import React, { useState } from 'react'
import { Sidebar } from './Sidebar'
import { MainContent } from './MainContent'
import { MobileNav } from './MobileNav'

export function AppShell() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)

  return (
    <div className="flex h-screen bg-bg overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      </div>

      {/* Mobile Navigation */}
      <MobileNav
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <MainContent
          currentView={currentView}
          onMobileNavToggle={() => setIsMobileNavOpen(true)}
        />
      </div>
    </div>
  )
}