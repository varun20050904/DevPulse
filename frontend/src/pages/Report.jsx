import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { generateReport } from '../services/api'
import ScoreCircle from '../components/ScoreCircle'

const Report = () => {
  const { username } = useParams()
  const navigate = useNavigate()
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadReport = async () => {
      try {
        setLoading(true)
        const data = await generateReport(username)
        setReport(data)
      } catch (err) {
        setError('Failed to generate report. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    if (username) loadReport()
  }, [username])

  if (loading) return (
  <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 rounded-full border-2 border-[#6d28d9]
        border-t-transparent animate-spin mx-auto mb-4" />
      <p className="text-[#a78bfa] text-sm font-medium mb-2">
        Generating AI Report...
      </p>
      <p className="text-gray-600 text-xs max-w-xs mx-auto">
        This may take 15-30 seconds. We are analyzing GitHub data
        and generating your AI report.
      </p>
    </div>
  </div>
)

  if (error) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-4">{error}</p>
          <button
            onClick={() => navigate(`/dashboard/${username}`)}
            className="px-6 py-3 rounded-xl text-white font-medium"
            style={{ background: 'linear-gradient(135deg, #241942, #6d28d9)' }}
          >
            Go Back
          </button>
        </div>
      </div>
    )
  }

  if (!report) return null

  const strengths = report?.strengths
    ?.split('\n')
    .filter(s => s.trim().startsWith('-'))
    .map(s => s.replace('-', '').trim()) || []

  const improvements = report?.improvements
    ?.split('\n')
    .filter(s => s.trim().startsWith('-'))
    .map(s => s.replace('-', '').trim()) || []

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-12 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate(`/dashboard/${username}`)}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          Back to Dashboard
        </button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 rounded-2xl border border-purple-900/30 mb-6"
          style={{ background: 'linear-gradient(135deg, #13131a, #1a1a2e)' }}
        >
          <div className="flex items-center justify-between flex-wrap gap-6">
            <div className="flex items-center gap-5">
              <img
                src={report?.avatarUrl}
                alt={report?.name}
                className="w-16 h-16 rounded-2xl object-cover"
              />
              <div>
                <h1 className="text-2xl font-bold text-white">
                  {report?.name || report?.githubUsername}
                </h1>
                <p className="text-[#a78bfa] text-sm mt-1">
                  @{report?.githubUsername}
                </p>
                <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs
                  font-medium border border-purple-700/50 text-[#a78bfa]
                  bg-purple-900/20">
                  {report?.careerFit}
                </span>
              </div>
            </div>

            <div className="text-center">
              <ScoreCircle score={report?.developerScore || 0} />
              <p className="text-gray-500 text-xs mt-2">Developer Score</p>
            </div>
          </div>
        </motion.div>

        {/* AI Summary */}
        <motion.div className="p-6 rounded-2xl border border-purple-900/30 mb-6"
          style={{ background: 'linear-gradient(135deg, #13131a, #1a1a2e)' }}>
          <h2 className="text-white font-semibold text-lg mb-4">🤖 AI Summary</h2>
          <p className="text-gray-300 text-sm">{report?.aiSummary}</p>
        </motion.div>

        {/* Strengths & Improvements */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="p-6 rounded-2xl border border-green-900/30">
            <h2 className="text-white mb-4">💪 Strengths</h2>
            {strengths.map((s, i) => (
              <p key={i} className="text-gray-300 text-sm mb-2">✓ {s}</p>
            ))}
          </div>

          <div className="p-6 rounded-2xl border border-amber-900/30">
            <h2 className="text-white mb-4">🎯 Improvements</h2>
            {improvements.map((i, idx) => (
              <p key={idx} className="text-gray-300 text-sm mb-2">→ {i}</p>
            ))}
          </div>
        </div>

        {/* Top Repos */}
        <motion.div className="p-6 rounded-2xl border border-purple-900/30 mb-6">
          <h2 className="text-white mb-5">🚀 Top Repositories</h2>

          {report?.topRepos?.map((repo) => (
            <a
              key={repo.repoName}
              href={repo.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="flex justify-between p-4 rounded-xl border mb-3"
            >
              <div>
                <p className="text-[#a78bfa]">{repo.repoName}</p>
                <p className="text-gray-500 text-xs">{repo.description}</p>
              </div>
              <div>
                ⭐ {repo?.stars?.toLocaleString?.() || 0}
              </div>
            </a>
          ))}
        </motion.div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => navigate(`/dashboard/${username}`)}
            className="flex-1 py-4 border rounded-xl text-[#a78bfa]"
          >
            Back
          </button>

          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 py-4 text-center text-white rounded-xl"
            style={{ background: 'linear-gradient(135deg, #241942, #6d28d9)' }}
          >
            View on GitHub
          </a>
        </div>

      </div>
    </div>
  )
}

export default Report