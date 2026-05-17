// Header avec barre de recherche et avatar utilisateur
export default function Header() {
  return (
    <header className="bg-white px-6 py-4 flex items-center justify-between shadow-sm">
      {/* Champ de recherche (visuel uniquement) */}
      <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-4 py-2 w-72">
        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          type="text"
          placeholder="Rechercher..."
          className="bg-transparent text-sm text-gray-600 outline-none w-full"
        />
      </div>

      {/* Infos utilisateur */}
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-cyan-400 flex items-center justify-center text-white font-semibold text-sm">
          U
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-gray-800">Hicham LAKLAI</p>
          <p className="text-xs text-gray-400">Étudiant MSID</p>
        </div>
      </div>
    </header>
  )
}
