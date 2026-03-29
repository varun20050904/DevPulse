const CommitHeatmap = ({ totalCommits }) => {
  const weeks = 16
  const days = 7

  const getIntensity = (val) => {
    if (val > 0.75) return 'bg-[#6d28d9]'
    if (val > 0.5) return 'bg-[#4c1d95]'
    if (val > 0.25) return 'bg-[#2e1065]'
    return 'bg-[#13131a]'
  }

  return (
    <div>
      <div className="flex gap-1">
        {Array.from({ length: weeks }).map((_, w) => (
          <div key={w} className="flex flex-col gap-1">
            {Array.from({ length: days }).map((_, d) => (
              <div
                key={d}
                className={`w-3 h-3 rounded-sm ${getIntensity(Math.random())}
                  hover:opacity-80 transition-opacity cursor-pointer`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-3">
        <span className="text-gray-600 text-xs">Less</span>
        <div className="w-3 h-3 rounded-sm bg-[#13131a]" />
        <div className="w-3 h-3 rounded-sm bg-[#2e1065]" />
        <div className="w-3 h-3 rounded-sm bg-[#4c1d95]" />
        <div className="w-3 h-3 rounded-sm bg-[#6d28d9]" />
        <span className="text-gray-600 text-xs">More</span>
      </div>
    </div>
  )
}

export default CommitHeatmap