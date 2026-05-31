import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Boxe from './pages/Boxe'
import Contato from './pages/Contato'
import Transparencia from './pages/Transparencia'
import Noticias from './pages/Noticias'
import Estatisticas from './pages/Estatisticas'
import Calendario from './pages/Calendario'
import Competicoes from './pages/Competicoes'
import Rankings from './pages/Rankings'
import Resultados from './pages/Resultados'

// Admin
import { AdminLogin } from './admin/pages/AdminLogin'
import { AdminDashboard } from './admin/pages/AdminDashboard'
import { AdminEstatisticas } from './admin/pages/AdminEstatisticas'
import { ProtectedAdminRoute } from './admin/components/ProtectedAdminRoute'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/boxe" element={<Boxe />} />
      <Route path="/noticias" element={<Noticias />} />
      <Route path="/federacao" element={<Home />} />
      <Route path="/estatisticas" element={<Estatisticas />} />
      <Route path="/estatisticas/rankings" element={<Rankings />} />
      <Route path="/estatisticas/resultados" element={<Resultados />} />
      <Route path="/calendario" element={<Calendario />} />
      <Route path="/transparencia" element={<Transparencia />} />
      <Route path="/competicoes" element={<Competicoes />} />
      <Route path="/contato" element={<Contato />} />
      
      {/* Rotas de Admin */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedAdminRoute>
            <AdminDashboard />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/estatisticas"
        element={
          <ProtectedAdminRoute>
            <AdminEstatisticas />
          </ProtectedAdminRoute>
        }
      />
      
      <Route path="*" element={<Home />} />
    </Routes>
  )
}

export default App