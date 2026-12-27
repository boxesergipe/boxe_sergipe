import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'


// Admin
import { AdminLogin } from './admin/pages/AdminLogin'
import { AdminDashboard } from './admin/pages/AdminDashboard'
import { AdminEstatisticas } from './admin/pages/AdminEstatisticas'
import { ProtectedAdminRoute } from './admin/components/ProtectedAdminRoute'

function App() {
  return (
    <Routes>
    
      <Route path="/federacao" element={<Home />} />
     
      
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