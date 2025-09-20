import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  user: {
    userId: 'user_1',
    email: 'user@example.com',
    subscriptionStatus: 'pro',
    preferences: {
      defaultProfile: 'forest',
      autoStart: true,
      sessionDuration: 25
    }
  },
  currentSession: null,
  soundProfiles: [
    {
      profileId: 'forest',
      name: 'Forest Ambience',
      soundscapeParameters: {
        baseType: 'nature',
        intensity: 0.7,
        elements: ['birds', 'wind', 'leaves']
      },
      isDefault: true
    },
    {
      profileId: 'cafe',
      name: 'Coffee Shop',
      soundscapeParameters: {
        baseType: 'ambient',
        intensity: 0.5,
        elements: ['chatter', 'coffee', 'music']
      },
      isDefault: true
    },
    {
      profileId: 'rain',
      name: 'Gentle Rain',
      soundscapeParameters: {
        baseType: 'weather',
        intensity: 0.6,
        elements: ['rain', 'thunder']
      },
      isDefault: true
    },
    {
      profileId: 'electronic',
      name: 'Ambient Electronic',
      soundscapeParameters: {
        baseType: 'electronic',
        intensity: 0.4,
        elements: ['synth', 'ambient']
      },
      isDefault: true
    }
  ],
  activeProfile: 'forest',
  isPlaying: false,
  volume: 0.7,
  focusMode: 'pomodoro', // 'pomodoro', 'custom', 'infinite'
  sessionTime: 25 * 60, // in seconds
  timeRemaining: 25 * 60,
  isSessionActive: false,
  completedSessions: 0,
  audioContext: null,
  visualizerData: new Array(128).fill(0)
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_ACTIVE_PROFILE':
      return { ...state, activeProfile: action.payload };
    
    case 'TOGGLE_PLAYBACK':
      return { ...state, isPlaying: !state.isPlaying };
    
    case 'SET_VOLUME':
      return { ...state, volume: action.payload };
    
    case 'START_SESSION':
      return {
        ...state,
        isSessionActive: true,
        currentSession: {
          sessionId: Date.now().toString(),
          userId: state.user.userId,
          startTime: new Date().toISOString(),
          taskAssociated: action.payload.task || null,
          soundProfileUsed: state.activeProfile
        },
        timeRemaining: state.sessionTime
      };
    
    case 'PAUSE_SESSION':
      return { ...state, isSessionActive: false };
    
    case 'COMPLETE_SESSION':
      return {
        ...state,
        isSessionActive: false,
        completedSessions: state.completedSessions + 1,
        currentSession: state.currentSession ? {
          ...state.currentSession,
          endTime: new Date().toISOString()
        } : null
      };
    
    case 'UPDATE_TIME':
      const newTime = Math.max(0, state.timeRemaining - 1);
      if (newTime === 0 && state.isSessionActive) {
        return appReducer(state, { type: 'COMPLETE_SESSION' });
      }
      return { ...state, timeRemaining: newTime };
    
    case 'SET_SESSION_TIME':
      return { ...state, sessionTime: action.payload, timeRemaining: action.payload };
    
    case 'SET_FOCUS_MODE':
      return { ...state, focusMode: action.payload };
    
    case 'UPDATE_VISUALIZER_DATA':
      return { ...state, visualizerData: action.payload };
    
    case 'SET_AUDIO_CONTEXT':
      return { ...state, audioContext: action.payload };
    
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Timer effect
  useEffect(() => {
    let interval;
    if (state.isSessionActive && state.timeRemaining > 0) {
      interval = setInterval(() => {
        dispatch({ type: 'UPDATE_TIME' });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [state.isSessionActive, state.timeRemaining]);

  const value = {
    state,
    dispatch,
    // Helper functions
    startSession: (task) => dispatch({ type: 'START_SESSION', payload: { task } }),
    pauseSession: () => dispatch({ type: 'PAUSE_SESSION' }),
    completeSession: () => dispatch({ type: 'COMPLETE_SESSION' }),
    setActiveProfile: (profileId) => dispatch({ type: 'SET_ACTIVE_PROFILE', payload: profileId }),
    togglePlayback: () => dispatch({ type: 'TOGGLE_PLAYBACK' }),
    setVolume: (volume) => dispatch({ type: 'SET_VOLUME', payload: volume }),
    setSessionTime: (time) => dispatch({ type: 'SET_SESSION_TIME', payload: time }),
    setFocusMode: (mode) => dispatch({ type: 'SET_FOCUS_MODE', payload: mode }),
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}