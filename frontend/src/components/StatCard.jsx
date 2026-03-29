const StatCard = ({ label, value, icon }) => {
  return (
    <div className="p-5 rounded-2xl border border-purple-900/30 hover:border-purple-700/50
      transition-all duration-300 hover:scale-105 cursor-default"
      style={{ background: 'linear-gradient(135deg, #13131a, #1a1a2e)' }}>
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-gray-500 text-sm mt-1">{label}</div>
    </div>
  )
}

export default StatCard