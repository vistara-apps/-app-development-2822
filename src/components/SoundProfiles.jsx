import React, { useState } from 'react'
import { Plus, Edit, Trash2, Volume2, Waves } from 'lucide-react'

const SoundProfiles = () => {
  const [profiles, setProfiles] = useState([
    {
      id: 1,
      name: 'Deep Focus Forest',
      description: 'Enhanced forest sounds with adaptive filtering',
      parameters: {
        ambientLevel: 70,
        birdSounds: 40,
        windLevel: 30,
        rainIntensity: 0
      },
      isCustom: true
    },
    {
      id: 2,
      name: 'Coding Zone',
      description: 'Minimal ambient with subtle electronic undertones',
      parameters: {
        ambientLevel: 50,
        birdSounds: 0,
        windLevel: 20,
        rainIntensity: 0
      },
      isCustom: true
    },
    {
      id: 3,
      name: 'Rainy Day Writing',
      description: 'Gentle rain with distant thunder',
      parameters: {
        ambientLevel: 60,
        birdSounds: 10,
        windLevel: 40,
        rainIntensity: 80
      },
      isCustom: true
    }
  ])

  const [editingProfile, setEditingProfile] = useState(null)
  const [showCreateModal, setShowCreateModal] = useState(false)

  const createNewProfile = () => {
    const newProfile = {
      id: Date.now(),
      name: 'New Profile',
      description: 'Custom soundscape profile',
      parameters: {
        ambientLevel: 50,
        birdSounds: 50,
        windLevel: 50,
        rainIntensity: 50
      },
      isCustom: true
    }
    setProfiles([...profiles, newProfile])
    setEditingProfile(newProfile)
    setShowCreateModal(false)
  }

  const updateProfile = (id, updates) => {
    setProfiles(profiles.map(profile => 
      profile.id === id ? { ...profile, ...updates } : profile
    ))
  }

  const deleteProfile = (id) => {
    setProfiles(profiles.filter(profile => profile.id !== id))
    if (editingProfile?.id === id) {
      setEditingProfile(null)
    }
  }

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-semibold mb-sm">Sound Profiles</h2>
          <p className="text-text-secondary">Create and customize your perfect focus soundscapes</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-sm px-md py-sm bg-accent text-white rounded-md hover:bg-opacity-80 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {/* Profile List */}
        <div className="space-y-md">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              className={`bg-surface rounded-lg p-lg cursor-pointer transition-colors ${
                editingProfile?.id === profile.id ? 'ring-2 ring-accent' : 'hover:bg-opacity-80'
              }`}
              onClick={() => setEditingProfile(profile)}
            >
              <div className="flex items-start justify-between mb-sm">
                <div>
                  <h3 className="font-medium">{profile.name}</h3>
                  <p className="text-sm text-text-secondary">{profile.description}</p>
                </div>
                <div className="flex items-center gap-xs">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setEditingProfile(profile)
                    }}
                    className="p-xs text-text-secondary hover:text-text-primary"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  {profile.isCustom && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteProfile(profile.id)
                      }}
                      className="p-xs text-text-secondary hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              
              {/* Parameter Preview */}
              <div className="grid grid-cols-2 gap-sm">
                <div className="flex items-center gap-xs text-xs text-text-secondary">
                  <Volume2 className="w-3 h-3" />
                  Ambient: {profile.parameters.ambientLevel}%
                </div>
                <div className="flex items-center gap-xs text-xs text-text-secondary">
                  <Waves className="w-3 h-3" />
                  Rain: {profile.parameters.rainIntensity}%
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Profile Editor */}
        {editingProfile && (
          <div className="bg-surface rounded-lg p-lg">
            <h3 className="font-medium mb-lg">Edit Profile</h3>
            
            <div className="space-y-md">
              <div>
                <label className="block text-sm font-medium mb-xs">Profile Name</label>
                <input
                  type="text"
                  value={editingProfile.name}
                  onChange={(e) => updateProfile(editingProfile.id, { name: e.target.value })}
                  className="w-full bg-bg border border-surface rounded-md px-md py-sm text-text-primary focus:outline-none focus:border-accent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-xs">Description</label>
                <input
                  type="text"
                  value={editingProfile.description}
                  onChange={(e) => updateProfile(editingProfile.id, { description: e.target.value })}
                  className="w-full bg-bg border border-surface rounded-md px-md py-sm text-text-primary focus:outline-none focus:border-accent"
                />
              </div>

              {/* Parameter Controls */}
              <div className="space-y-sm">
                <h4 className="font-medium">Sound Parameters</h4>
                
                {Object.entries(editingProfile.parameters).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex justify-between items-center mb-xs">
                      <label className="text-sm capitalize">
                        {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                      </label>
                      <span className="text-sm text-text-secondary">{value}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={value}
                      onChange={(e) => updateProfile(editingProfile.id, {
                        parameters: {
                          ...editingProfile.parameters,
                          [key]: parseInt(e.target.value)
                        }
                      })}
                      className="w-full accent-accent"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-lg max-w-md w-full mx-md">
            <h3 className="font-medium mb-md">Create New Profile</h3>
            <p className="text-text-secondary mb-lg">
              Start with a blank profile and customize it to your preferences.
            </p>
            <div className="flex gap-sm">
              <button
                onClick={createNewProfile}
                className="flex-1 px-md py-sm bg-accent text-white rounded-md hover:bg-opacity-80 transition-colors"
              >
                Create Profile
              </button>
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-md py-sm bg-bg text-text-primary rounded-md hover:bg-opacity-80 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SoundProfiles