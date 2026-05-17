import { useNavigate } from 'react-router-dom'
import axios from 'axios'

// Couleurs et icônes selon le statut
const statusConfig = {
  'À faire':  { bg: 'bg-orange-100', text: 'text-orange-600', dot: 'bg-orange-400' },
  'En cours': { bg: 'bg-blue-100',   text: 'text-blue-600',   dot: 'bg-blue-400'   },
  'Terminé':  { bg: 'bg-green-100',  text: 'text-green-600',  dot: 'bg-green-400'  },
}

// Couleurs des icônes de carte (cycle parmi plusieurs couleurs)
const iconColors = ['bg-pink-400', 'bg-teal-400', 'bg-blue-400', 'bg-orange-400', 'bg-purple-400', 'bg-cyan-400']

export default function TaskCard({ task, index, onDelete }) {
  const navigate = useNavigate()
  const cfg = statusConfig[task.statut] || statusConfig['À faire']
  const color = iconColors[index % iconColors.length]

  // Supprime la tâche via l'API et notifie le parent
  const handleDelete = async () => {
    if (!confirm(`Supprimer "${task.titre}" ?`)) return
    await axios.delete(`http://localhost:3001/tasks/${task.id}`)
    onDelete(task.id)
  }

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
      {/* Icône colorée + Titre */}
      <div className="flex items-start gap-3">
        <div className={`w-11 h-11 ${color} rounded-xl flex items-center justify-center shrink-0`}>
          {/* Initiale du titre */}
          <span className="text-white font-bold text-base">{task.titre.charAt(0).toUpperCase()}</span>
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 text-base leading-tight">{task.titre}</h3>
          {/* Description tronquée */}
          <p className="text-xs text-gray-400 mt-1 line-clamp-2">{task.description || 'Aucune description'}</p>
        </div>
      </div>

      {/* Badge statut */}
      <div className="flex items-center gap-2">
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${cfg.bg} ${cfg.text}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`}></span>
          {task.statut}
        </span>
      </div>

      {/* Boutons actions */}
      <div className="flex gap-2 pt-1 border-t border-gray-50">
        <button
          onClick={() => navigate(`/modifier/${task.id}`)}
          className="flex-1 text-xs font-medium text-cyan-500 hover:text-cyan-700 py-1.5 rounded-lg hover:bg-cyan-50 transition-colors"
        >
          ✏️ Modifier
        </button>
        <button
          onClick={handleDelete}
          className="flex-1 text-xs font-medium text-red-400 hover:text-red-600 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
        >
          🗑️ Supprimer
        </button>
      </div>
    </div>
  )
}
