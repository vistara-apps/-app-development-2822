import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Home, Settings, User, BarChart3, Calendar, Play } from 'lucide-react';

export default function Sidebar() {
  const { state, setActiveProfile } = useApp();

  const menuItems = [
    { icon: Home, label: 'Dashboard', active: true },
    { icon: Play, label: 'Sessions', active: false },
    { icon: BarChart3, label: 'Analytics', active: false },
    { icon: Calendar, label: 'Calendar', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-surface">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <span className="text-lg font-semibold text-text-primary">AuraMind</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <button
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  item.active
                    ? 'bg-accent text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                }`}
              >
                <item.icon size={20} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>

        {/* Sound Profiles */}
        <div className="mt-8">
          <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
            Sound Profiles
          </h3>
          <ul className="space-y-1">
            {state.soundProfiles.map((profile) => (
              <li key={profile.profileId}>
                <button
                  onClick={() => setActiveProfile(profile.profileId)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    state.activeProfile === profile.profileId
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                  }`}
                >
                  {profile.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-surface">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">Pro Member</p>
            <p className="text-xs text-text-secondary truncate">{state.user.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}