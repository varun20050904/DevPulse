import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fetchProfile } from '../services/api'
import StatCard from '../components/StatCard'
import LanguageBar from '../components/LanguageBar'
import RepoItem from '../components/RepoItem'
import CommitHeatmap from '../components/CommitHeatmap'

const Dashboard = () => {
  const { username } = useParams()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true)
        const data = await fetchProfile(username)
        setProfile(data)
      } catch (err) {
        setError('Developer not found. Check the username and try again.')
      } finally {
        setLoading(false)
      }
    }

    if (username) loadProfile()
  }, [username])

  // Loading UI
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full border-2 border-[#6d28d9]
            border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-gray-400 text-sm">Fetching GitHub data...</p>
        </div>
      </div>
    )
  }

  // Error UI
  if (error) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-4">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 rounded-xl text-white font-medium"
            style={{ background: 'linear-gradient(135deg, #241942, #6d28d9)' }}
          >
            Go Back
          </button>
        </div>
      </div>
    )
  }

  // Safety check
  if (!profile) return null

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8 p-6 rounded-2xl
            border border-purple-900/30"
          style={{ background: 'linear-gradient(135deg, #13131a, #1a1a2e)' }}
        >
          <div className="flex items-center gap-5">
            <div className="relative">
              <img
                src={profile?.avatarUrl}
                alt={profile?.name}
                className="w-20 h-20 rounded-2xl object-cover"
              />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full
                bg-green-400 border-2 border-[#13131a]" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-white">
                {profile?.name || profile?.githubUsername}
              </h1>

              <p className="text-[#a78bfa] text-sm mt-1">
                @{profile?.githubUsername}
              </p>

              {profile?.bio && (
                <p className="text-gray-400 text-sm mt-2 max-w-md">
                  {profile.bio}
                </p>
              )}

              {profile?.location && (
                <p className="text-gray-500 text-xs mt-1 flex items-center gap-1">
                  📍 {profile.location}
                </p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate(`/report/${username}`)}
              className="px-6 py-3 rounded-xl text-white font-semibold
                hover:opacity-90 hover:scale-105 transition-all duration-300"
              style={{ background: 'linear-gradient(135deg, #241942, #6d28d9)' }}
            >
              Generate AI Report ✨
            </button>

            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl text-[#a78bfa] font-medium text-center
                border border-purple-900/40 hover:bg-purple-900/20 transition-all duration-300"
            >
              View on GitHub
            </a>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <StatCard
            label="Total Stars"
            value={profile?.totalStars?.toLocaleString?.() || 0}
            icon="⭐"
          />
          <StatCard
            label="Total Commits"
            value={profile?.totalCommits?.toLocaleString?.() || 0}
            icon="💻"
          />
          <StatCard
            label="Public Repos"
            value={profile?.publicRepos || 0}
            icon="📁"
          />
          <StatCard
            label="Followers"
            value={profile?.followers?.toLocaleString?.() || 0}
            icon="👥"
          />
        </motion.div>

        {/* Middle Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

          {/* Language Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl border border-purple-900/30"
            style={{ background: 'linear-gradient(135deg, #13131a, #1a1a2e)' }}
          >
            <h2 className="text-white font-semibold text-lg mb-5 flex items-center gap-2">
              <span>🧠</span> Language Breakdown
            </h2>

            <div className="space-y-3">
              {Object.entries(profile?.languagePercentages || {}).map(([lang, pct]) => (
                <LanguageBar key={lang} language={lang} percentage={pct} />
              ))}
            </div>
          </motion.div>

          {/* Commit Heatmap */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl border border-purple-900/30"
            style={{ background: 'linear-gradient(135deg, #13131a, #1a1a2e)' }}
          >
            <h2 className="text-white font-semibold text-lg mb-5 flex items-center gap-2">
              <span>🔥</span> Commit Activity
            </h2>

            <CommitHeatmap totalCommits={profile?.totalCommits || 0} />
          </motion.div>
        </div>

        {/* Top Repos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6 rounded-2xl border border-purple-900/30"
          style={{ background: 'linear-gradient(135deg, #13131a, #1a1a2e)' }}
        >
          <h2 className="text-white font-semibold text-lg mb-5 flex items-center gap-2">
            <span>🚀</span> Top Repositories
          </h2>

          <div className="space-y-3">
            {profile?.topRepos?.map((repo) => (
              <RepoItem key={repo.repoName} repo={repo} />
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  )
}

export default Dashboard