import React from 'react';
import { useApp } from '../contexts/AppContext';
import Sidebar from './Sidebar';
import Header from './Header';
import SoundscapePlayer from './SoundscapePlayer';
import FocusSessionManager from './FocusSessionManager';

export default function AppShell() {
  const { state } = useApp();

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <div className="flex h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-surface border-r border-surface">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <Header />

          {/* Main Content Area */}
          <main className="flex-1 p-6 overflow-auto">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Soundscape Player - Takes up 2/3 */}
                <div className="lg:col-span-2">
                  <SoundscapePlayer />
                </div>

                {/* Focus Session Manager - Takes up 1/3 */}
                <div className="lg:col-span-1">
                  <FocusSessionManager />
                </div>
              </div>

              {/* Stats Section */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-surface rounded-lg p-4 shadow-card">
                  <h3 className="text-sm font-medium text-text-secondary mb-1">Today's Sessions</h3>
                  <p className="text-2xl font-bold text-accent">{state.completedSessions}</p>
                </div>
                <div className="bg-surface rounded-lg p-4 shadow-card">
                  <h3 className="text-sm font-medium text-text-secondary mb-1">Focus Time</h3>
                  <p className="text-2xl font-bold text-accent">{Math.floor(state.completedSessions * 25 / 60)}h {(state.completedSessions * 25) % 60}m</p>
                </div>
                <div className="bg-surface rounded-lg p-4 shadow-card">
                  <h3 className="text-sm font-medium text-text-secondary mb-1">Current Streak</h3>
                  <p className="text-2xl font-bold text-accent">{state.completedSessions}</p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}