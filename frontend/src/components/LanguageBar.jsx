const languageColors = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  Ruby: '#701516',
  Go: '#00ADD8',
  Rust: '#dea584',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  PHP: '#4F5D95',
  default: '#6d28d9',
}

const LanguageBar = ({ language, percentage }) => {
  const color = languageColors[language] || languageColors.default

  return (
    <div className="flex items-center gap-3">
      <span className="text-gray-300 text-sm w-24 shrink-0">{language}</span>
      <div className="flex-1 h-2 rounded-full bg-[#0a0a0f] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${percentage}%`, background: color }}
        />
      </div>
      <span className="text-gray-400 text-sm w-10 text-right">{percentage}%</span>
    </div>
  )
}

export default LanguageBar