import { NavLink } from 'react-router-dom'

// Icônes SVG simples inline
const IconBoard   = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
const IconAdd     = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
const IconLogout  = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>

// Style commun pour les liens de navigation
const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
   ${isActive
     ? 'bg-cyan-400 text-white shadow-md shadow-cyan-200'
     : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
   }`

export default function Sidebar() {
  return (
    <aside className="w-56 bg-white flex flex-col py-6 px-4 shadow-sm shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8 px-2">
        <div className="w-8 h-8 bg-cyan-400 rounded-lg flex items-center justify-center">
          <IconBoard/>
        </div>
        <span className="text-lg font-bold text-gray-800">TaskBoard</span>
      </div>

      {/* Navigation principale */}
      <nav className="flex flex-col gap-1 flex-1">
        <NavLink to="/"        className={linkClass} end>
          <IconBoard /> Tâches
        </NavLink>
        <NavLink to="/ajouter" className={linkClass}>
          <IconAdd /> Ajouter
        </NavLink>
      </nav>

      {/* Bouton déconnexion (non fonctionnel - déco) */}
      <button className="flex items-center gap-3 px-4 py-3 text-sm text-gray-400 hover:text-gray-700 transition-colors">
        <IconLogout /> Déconnexion
      </button>
    </aside>
  )
}
