import { Link, useNavigate } from 'react-router-dom'
import { LogOut, FileText, BarChart3 } from 'lucide-react'
import { fazerLogout } from '../../services/autenticacaoService'

export const AdminLayout = ({ children, titulo, pagina_ativa = 'dashboard' }) => {
  const navigate = useNavigate()
  
  const handleLogout = () => {
    if (window.confirm('Tem certeza que deseja sair?')) {
      fazerLogout()
      navigate('/admin/login')
    }
  }
  
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-blue-600 text-white shadow-lg">
        <div className="p-6">
          <h1 className="text-2xl font-bold">FSBoxe</h1>
          <p className="text-blue-100 text-sm mt-1">Painel Admin</p>
        </div>
        
        <nav className="mt-8">
          <Link
            to="/admin/dashboard"
            className={`flex items-center px-6 py-3 transition ${
              pagina_ativa === 'dashboard'
                ? 'bg-blue-700 border-r-4 border-yellow-400'
                : 'hover:bg-blue-700'
            }`}
          >
            <BarChart3 size={20} className="mr-3" />
            <span>Dashboard</span>
          </Link>
          
          <Link
            to="/admin/estatisticas"
            className={`flex items-center px-6 py-3 transition ${
              pagina_ativa === 'estatisticas'
                ? 'bg-blue-700 border-r-4 border-yellow-400'
                : 'hover:bg-blue-700'
            }`}
          >
            <FileText size={20} className="mr-3" />
            <span>Gerenciar Estatísticas</span>
          </Link>
        </nav>
        
        {/* Botão Sair */}
        <div className="absolute bottom-0 w-64 p-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            <LogOut size={20} className="mr-2" />
            Sair
          </button>
        </div>
      </div>
      
      {/* Conteúdo Principal */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-8 py-6">
            <h2 className="text-3xl font-bold text-gray-800">{titulo}</h2>
          </div>
        </div>
        
        {/* Conteúdo */}
        <div className="flex-1 p-8">
          {children}
        </div>
      </div>
    </div>
  )
}
