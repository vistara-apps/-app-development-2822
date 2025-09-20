import React, { useState } from 'react'
import { Calendar, CheckCircle, ExternalLink, Settings, Zap } from 'lucide-react'

const Integrations = () => {
  const [integrations, setIntegrations] = useState([
    {
      id: 'google-calendar',
      name: 'Google Calendar',
      description: 'Automatically start focus sessions based on calendar events',
      icon: Calendar,
      connected: false,
      features: [
        'Auto-start sessions from calendar blocks',
        'Smart break scheduling',
        'Meeting-aware soundscapes'
      ]
    },
    {
      id: 'todoist',
      name: 'Todoist',
      description: 'Link focus sessions to specific tasks and projects',
      icon: CheckCircle,
      connected: true,
      features: [
        'Task-based session tracking',
        'Automatic task completion',
        'Project-specific sound profiles'
      ]
    }
  ])

  const toggleIntegration = (id) => {
    setIntegrations(integrations.map(integration =>
      integration.id === id
        ? { ...integration, connected: !integration.connected }
        : integration
    ))
  }

  const connectCalendar = async () => {
    // In a real app, this would initiate OAuth flow
    try {
      // Simulate OAuth flow
      await new Promise(resolve => setTimeout(resolve, 1000))
      toggleIntegration('google-calendar')
    } catch (error) {
      console.error('Failed to connect calendar:', error)
    }
  }

  return (
    <div className="space-y-lg">
      <div>
        <h2 className="text-3xl font-semibold mb-sm">Integrations</h2>
        <p className="text-text-secondary">Connect your productivity tools for seamless focus management</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {integrations.map((integration) => {
          const Icon = integration.icon
          return (
            <div key={integration.id} className="bg-surface rounded-lg p-lg">
              <div className="flex items-start justify-between mb-md">
                <div className="flex items-center gap-md">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium">{integration.name}</h3>
                    <p className="text-sm text-text-secondary">{integration.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-sm">
                  {integration.connected && (
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  )}
                  <span className={`text-xs px-xs py-xs rounded ${
                    integration.connected 
                      ? 'bg-green-400 bg-opacity-20 text-green-400' 
                      : 'bg-surface text-text-secondary'
                  }`}>
                    {integration.connected ? 'Connected' : 'Not connected'}
                  </span>
                </div>
              </div>

              <div className="mb-md">
                <h4 className="text-sm font-medium mb-sm">Features:</h4>
                <ul className="space-y-xs">
                  {integration.features.map((feature, index) => (
                    <li key={index} className="text-sm text-text-secondary flex items-center gap-xs">
                      <Zap className="w-3 h-3 text-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-sm">
                {integration.connected ? (
                  <>
                    <button
                      onClick={() => toggleIntegration(integration.id)}
                      className="flex-1 px-md py-sm bg-red-600 text-white rounded-md hover:bg-opacity-80 transition-colors text-sm"
                    >
                      Disconnect
                    </button>
                    <button className="px-md py-sm bg-bg text-text-primary rounded-md hover:bg-opacity-80 transition-colors text-sm">
                      <Settings className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <button
                    onClick={integration.id === 'google-calendar' ? connectCalendar : () => toggleIntegration(integration.id)}
                    className="flex-1 px-md py-sm bg-accent text-white rounded-md hover:bg-opacity-80 transition-colors text-sm flex items-center justify-center gap-xs"
                  >
                    Connect
                    <ExternalLink className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Integration Benefits */}
      <div className="bg-surface rounded-lg p-lg">
        <h3 className="font-medium mb-md">Why integrate?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          <div className="text-center">
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-sm">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-medium mb-xs">Automated Sessions</h4>
            <p className="text-sm text-text-secondary">Start focus sessions automatically based on your schedule</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-sm">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-medium mb-xs">Smart Adaptation</h4>
            <p className="text-sm text-text-secondary">Soundscapes adapt based on your task type and duration</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-sm">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-medium mb-xs">Seamless Workflow</h4>
            <p className="text-sm text-text-secondary">No manual setup required - focus on what matters</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Integrations