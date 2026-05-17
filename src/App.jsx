import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Home from './pages/Home'
import AddTask from './pages/AddTask'
import EditTask from './pages/EditTask'

function App() {
  return (
    // Layout principal : sidebar fixe à gauche + contenu à droite
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      <Sidebar />

      {/* Zone principale */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        {/* Contenu paginé avec scroll */}
        <main className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route path="/"          element={<Home />} />
            <Route path="/ajouter"   element={<AddTask />} />
            <Route path="/modifier/:id" element={<EditTask />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
