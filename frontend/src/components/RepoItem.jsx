const RepoItem = ({ repo }) => {
  if (!repo) return null

  return (
    <a
      href={repo?.repoUrl}
      target="_blank"
      rel="noreferrer"
      className="flex items-center justify-between p-4 rounded-xl
        border border-purple-900/20 hover:border-purple-700/50
        bg-[#0f0f1a] hover:bg-[#13131a] transition-all duration-300 group"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span
            className="text-[#a78bfa] font-medium group-hover:text-white
            transition-colors truncate"
          >
            {repo?.repoName || 'Unnamed Repo'}
          </span>

          {repo?.forked && (
            <span
              className="text-xs px-2 py-0.5 rounded-full bg-purple-900/30
              text-purple-400 shrink-0"
            >
              fork
            </span>
          )}
        </div>

        {repo?.description && (
          <p className="text-gray-500 text-xs mt-1 truncate">
            {repo.description}
          </p>
        )}
      </div>

      <div className="flex items-center gap-4 ml-4 shrink-0">
        {repo?.language && (
          <span className="text-gray-500 text-xs">
            {repo.language}
          </span>
        )}

        <div className="flex items-center gap-1 text-yellow-500 text-sm">
          <span>⭐</span>
          <span className="text-gray-300">
            {repo?.stars?.toLocaleString?.() || 0}
          </span>
        </div>

        <div className="flex items-center gap-1 text-sm">
          <span>🍴</span>
          <span className="text-gray-300">
            {repo?.forks?.toLocaleString?.() || 0}
          </span>
        </div>
      </div>
    </a>
  )
}

export default RepoItem