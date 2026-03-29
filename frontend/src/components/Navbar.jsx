import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) {
      navigate(`/dashboard/${search.trim()}`)
      setSearch('')
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-purple-900/30"
      style={{ background: 'rgba(10, 10, 15, 0.85)', backdropFilter: 'blur(12px)' }}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate('/')}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#241942] to-[#6d28d9]
            flex items-center justify-center shadow-glow-purple">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="3" fill="white"/>
              <circle cx="8" cy="8" r="6" stroke="white" strokeWidth="1.5" strokeDasharray="3 2"/>
            </svg>
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">
            Dev<span className="text-[#a78bfa]">Pulse</span>
          </span>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch}
          className="flex items-center gap-2 bg-[#13131a] border border-purple-900/40
            rounded-xl px-4 py-2 w-80 focus-within:border-[#6d28d9] transition-all duration-300">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gray-500">
            <circle cx="6.5" cy="6.5" r="4.5" stroke="#94a3b8" strokeWidth="1.5"/>
            <path d="M10 10l3 3" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search GitHub username..."
            className="bg-transparent text-sm text-gray-300 placeholder-gray-600
              outline-none flex-1 w-full"
          />
          {search && (
            <button type="submit"
              className="text-[#a78bfa] text-xs font-medium hover:text-white transition-colors">
              Go →
            </button>
          )}
        </form>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <a href="https://github.com" target="_blank" rel="noreferrer"
            className="text-gray-400 hover:text-white transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57
                0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695
                -.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99
                .105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225
                -.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 
                2.04.138 3 .405 2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 
                1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 
                0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </a>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 rounded-lg text-sm font-medium text-white
              bg-gradient-to-r from-[#241942] to-[#6d28d9] hover:opacity-90
              transition-all duration-300 shadow-glow-purple">
            Analyze Dev
          </button>
        </div>

      </div>
    </nav>
  )
}

export default Navbar