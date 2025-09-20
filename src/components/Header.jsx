import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Bell, Search } from 'lucide-react';

export default function Header() {
  const { state } = useApp();
  const currentProfile = state.soundProfiles.find(p => p.profileId === state.activeProfile);

  return (
    <header className="bg-surface border-b border-surface px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-text-primary">Dashboard</h1>
          <p className="text-sm text-text-secondary">
            Currently playing: {currentProfile?.name || 'None'}
          </p>
        </div>

        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-background border border-surface rounded-lg pl-10 pr-4 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>

          {/* Notifications */}
          <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-background rounded-lg transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
          </button>

          {/* Upgrade Button */}
          <button className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-opacity-90 transition-colors">
            Upgrade
          </button>
        </div>
      </div>
    </header>
  );
}