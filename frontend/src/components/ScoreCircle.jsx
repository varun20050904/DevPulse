const ScoreCircle = ({ score }) => {
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  const getColor = () => {
    if (score >= 80) return '#22c55e'
    if (score >= 60) return '#a78bfa'
    if (score >= 40) return '#f59e0b'
    return '#ef4444'
  }

  return (
    <div className="relative w-36 h-36 flex items-center justify-center">
      <svg width="144" height="144" viewBox="0 0 144 144">
        {/* Background circle */}
        <circle
          cx="72" cy="72" r={radius}
          fill="none"
          stroke="#1a1a2e"
          strokeWidth="10"
        />
        {/* Score arc */}
        <circle
          cx="72" cy="72" r={radius}
          fill="none"
          stroke={getColor()}
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 72 72)"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
      </svg>
      {/* Score text */}
      <div className="absolute text-center">
        <div className="text-3xl font-bold text-white">{score}</div>
        <div className="text-xs text-gray-500 mt-1">/ 100</div>
      </div>
    </div>
  )
}

export default ScoreCircle