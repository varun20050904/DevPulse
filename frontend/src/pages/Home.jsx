import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const Home = () => {
  const [username, setUsername] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const handleAnalyze = (e) => {
    e.preventDefault()
    if (username.trim()) {
      setIsLoading(true)
      setTimeout(() => {
        navigate(`/dashboard/${username.trim()}`)
      }, 800)
    }
  }

const exampleDevs = ['torvalds', 'bradtraversy', 'ThePrimeagen', 'sindresorhus']

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col items-center justify-center px-6 relative overflow-hidden">

      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px]
        rounded-full opacity-10 blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6d28d9, #241942)' }} />
      <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px]
        rounded-full opacity-5 blur-[80px] pointer-events-none"
        style={{ background: '#241942' }} />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto z-10"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full
            border border-purple-800/50 bg-purple-900/20 text-[#a78bfa]
            text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#a78bfa] animate-pulse" />
          AI-Powered GitHub Analysis
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-6xl font-bold text-white mb-6 leading-tight"
        >
          Analyze any
          <span className="block mt-2"
            style={{ background: 'linear-gradient(135deg, #a78bfa, #6d28d9)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            GitHub Developer
          </span>
          with AI
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 text-lg mb-12 max-w-xl mx-auto leading-relaxed"
        >
          Get an AI-generated developer report card, skill analysis, career fit,
          and deep insights from any GitHub profile in seconds.
        </motion.p>

        {/* Search Box */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          onSubmit={handleAnalyze}
          className="flex items-center gap-3 max-w-lg mx-auto mb-6"
        >
          <div className="flex-1 flex items-center gap-3 bg-[#13131a]
            border border-purple-900/40 rounded-xl px-5 py-4
            focus-within:border-[#6d28d9] transition-all duration-300">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35
                6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16
                2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44
                5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"
                stroke="#6d28d9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter GitHub username..."
              className="bg-transparent text-white placeholder-gray-600
                outline-none flex-1 text-base"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !username.trim()}
            className="px-6 py-4 rounded-xl font-semibold text-white text-base
              transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
              hover:opacity-90 hover:scale-105 active:scale-95"
            style={{ background: 'linear-gradient(135deg, #241942, #6d28d9)' }}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3"
                    strokeDasharray="30" strokeDashoffset="10"/>
                </svg>
                Analyzing...
              </span>
            ) : 'Analyze →'}
          </button>
        </motion.form>

        {/* Example devs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-3 flex-wrap"
        >
          <span className="text-gray-600 text-sm">Try:</span>
          {exampleDevs.map((dev) => (
            <button
              key={dev}
              onClick={() => navigate(`/dashboard/${dev}`)}
              className="px-3 py-1 rounded-lg text-sm text-[#a78bfa]
                border border-purple-900/40 bg-purple-900/10
                hover:bg-purple-900/30 transition-all duration-200"
            >
              @{dev}
            </button>
          ))}
        </motion.div>
      </motion.div>

      {/* Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="absolute bottom-12 flex items-center gap-12 z-10"
      >
        {[
          { label: 'Developers Analyzed', value: '10K+' },
          { label: 'AI Reports Generated', value: '25K+' },
          { label: 'GitHub Repos Scanned', value: '500K+' },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
          </div>
        ))}
      </motion.div>

    </div>
  )
}

export default Home