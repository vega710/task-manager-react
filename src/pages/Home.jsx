import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import TaskCard from '../components/TaskCard'

// Filtres disponibles
const FILTRES = ['Toutes', 'À faire', 'En cours', 'Terminé']

export default function Home() {
  const [tasks, setTasks]       = useState([])   // toutes les tâches
  const [filtre, setFiltre]     = useState('Toutes') // filtre actif
  const [loading, setLoading]   = useState(true)
  const navigate = useNavigate()

  // Charge les tâches depuis l'API au montage du composant
  useEffect(() => {
    axios.get('http://localhost:3001/tasks')
      .then(res => setTasks(res.data))
      .catch(() => alert('Impossible de contacter le serveur. Lance json-server !'))
      .finally(() => setLoading(false))
  }, [])

  // Filtre les tâches selon le statut sélectionné
  const tasksFiltrees = filtre === 'Toutes'
    ? tasks
    : tasks.filter(t => t.statut === filtre)

  // Supprime une tâche de l'état local (appelé depuis TaskCard)
  const handleDelete = (id) => setTasks(prev => prev.filter(t => t.id !== id))

  // Nombre de tâches par statut pour les badges
  const count = (s) => tasks.filter(t => t.statut === s).length

  return (
    <div>
      {/* En-tête de page */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Mes Tâches</h1>
          <p className="text-sm text-gray-400 mt-1">Gérez toutes vos tâches ici</p>
        </div>
        {/* Bouton ajouter */}
        <button
          onClick={() => navigate('/ajouter')}
          className="bg-cyan-400 hover:bg-cyan-500 text-white font-semibold px-5 py-2.5 rounded-xl shadow-md shadow-cyan-200 transition-colors flex items-center gap-2"
        >
          <span className="text-lg">+</span> Nouvelle tâche
        </button>
      </div>

      {/* Barre de filtres avec compteurs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {FILTRES.map(f => {
          const nb = f === 'Toutes' ? tasks.length : count(f)
          const actif = filtre === f
          return (
            <button
              key={f}
              onClick={() => setFiltre(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2
                ${actif
                  ? 'bg-cyan-400 text-white shadow-sm shadow-cyan-200'
                  : 'bg-white text-gray-500 hover:bg-gray-50 shadow-sm'
                }`}
            >
              {f}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${actif ? 'bg-white/30 text-white' : 'bg-gray-100 text-gray-500'}`}>
                {nb}
              </span>
            </button>
          )
        })}
      </div>

      {/* Contenu : chargement / vide / grille de cartes */}
      {loading ? (
        <p className="text-gray-400 text-center mt-20">Chargement...</p>

      ) : tasksFiltrees.length === 0 ? (
        <div className="text-center mt-20">
          <p className="text-4xl mb-3">📭</p>
          <p className="text-gray-400">Aucune tâche trouvée</p>
          <button onClick={() => navigate('/ajouter')} className="mt-4 text-cyan-500 hover:underline text-sm">
            Créer une tâche
          </button>
        </div>

      ) : (
        // Grille responsive : 1 → 2 → 3 → 4 colonnes
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {tasksFiltrees.map((task, i) => (
            <TaskCard key={task.id} task={task} index={i} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  )
}
