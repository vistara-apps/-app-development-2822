import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Waves, Brain, Focus } from 'lucide-react'

export function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Mock authentication
    onLogin()
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-accent blur-3xl" />
        <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-primary blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-28 h-28 rounded-full bg-accent blur-2xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full space-y-8 relative z-10"
      >
        {/* Logo and Title */}
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mx-auto w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center mb-6"
          >
            <Brain className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-4xl font-bold text-text-primary mb-2">AuraMind</h1>
          <p className="text-text-secondary">Your AI-powered soundscape for deep focus</p>
        </div>

        {/* Features Preview */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-3 gap-4 py-6"
        >
          <div className="text-center">
            <Waves className="w-6 h-6 text-accent mx-auto mb-2" />
            <p className="text-xs text-text-secondary">Adaptive Soundscapes</p>
          </div>
          <div className="text-center">
            <Focus className="w-6 h-6 text-accent mx-auto mb-2" />
            <p className="text-xs text-text-secondary">Smart Sessions</p>
          </div>
          <div className="text-center">
            <Brain className="w-6 h-6 text-accent mx-auto mb-2" />
            <p className="text-xs text-text-secondary">AI-Powered</p>
          </div>
        </motion.div>

        {/* Login Form */}
        <motion.form
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input w-full"
              required
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input w-full"
              required
            />
          </div>
          
          <button type="submit" className="btn-primary w-full">
            {isSignUp ? 'Create Account' : 'Sign In'}
          </button>
        </motion.form>

        {/* Switch Mode */}
        <div className="text-center">
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-accent hover:text-accent/80 text-sm transition-colors"
          >
            {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
          </button>
        </div>

        {/* Demo Access */}
        <div className="text-center pt-4 border-t border-surface">
          <p className="text-text-secondary text-sm mb-2">Or try the demo</p>
          <button
            onClick={onLogin}
            className="btn-secondary"
          >
            Continue as Guest
          </button>
        </div>
      </motion.div>
    </div>
  )
}