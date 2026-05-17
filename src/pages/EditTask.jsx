import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

export default function EditTask() {
  const { id } = useParams()       // Récupère l'id depuis l'URL
  const navigate = useNavigate()

  const [form, setForm]     = useState({ titre: '', description: '', statut: 'À faire' })
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState('')

  // Charge la tâche existante pour pré-remplir le formulaire
  useEffect(() => {
    axios.get(`http://localhost:3001/tasks/${id}`)
      .then(res => { setForm(res.data); setLoading(false) })
      .catch(() => { alert('Tâche introuvable'); navigate('/') })
  }, [id])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // Envoie la mise à jour via PUT
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.titre.trim()) { setError('Le titre est obligatoire.'); return }

    await axios.put(`http://localhost:3001/tasks/${id}`, form)
    navigate('/')  // Retour à la liste après modification
  }

  if (loading) return <p className="text-gray-400 text-center mt-20">Chargement...</p>

  return (
    <div className="max-w-lg mx-auto">
      {/* En-tête */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Modifier la tâche</h1>
        <p className="text-sm text-gray-400 mt-1">Modifiez les informations de la tâche</p>
      </div>

      {/* Carte formulaire (identique à AddTask mais avec données pré-remplies) */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col gap-5">
          {/* Titre */}
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">
              Titre <span className="text-red-400">*</span>
            </label>
            <input
              name="titre"
              value={form.titre}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 transition"
            />
            {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 transition resize-none"
            />
          </div>

          {/* Statut */}
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Statut</label>
            <select
              name="statut"
              value={form.statut}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 transition bg-white"
            >
              <option>À faire</option>
              <option>En cours</option>
              <option>Terminé</option>
            </select>
          </div>

          {/* Boutons */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => navigate('/')}
              className="flex-1 border border-gray-200 text-gray-500 rounded-xl py-2.5 text-sm font-medium hover:bg-gray-50 transition"
            >
              Annuler
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 bg-cyan-400 hover:bg-cyan-500 text-white rounded-xl py-2.5 text-sm font-semibold shadow-md shadow-cyan-200 transition"
            >
              Enregistrer
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
