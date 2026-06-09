export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-slate-900 to-slate-800 text-slate-400 py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm">
          🏏 <span className="font-semibold text-white">CriCal</span> - Cricket Score Calculator
        </p>
        <p className="text-xs mt-1">
          Built with React + Tailwind CSS • {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
