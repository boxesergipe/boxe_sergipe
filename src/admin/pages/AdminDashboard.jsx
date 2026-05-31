import { Link } from 'react-router-dom'
import { FileText, BarChart2, Zap } from 'lucide-react'
import { AdminLayout } from '../components/AdminLayout'
import { contarDocumentos } from '../../services/documentosService'

export const AdminDashboard = () => {
  const { total, rankings, resultados } = contarDocumentos()
  
  const cards = [
    {
      titulo: 'Total de Documentos',
      numero: total,
      icone: FileText,
      cor: 'blue',
      descricao: 'Documentos cadastrados',
    },
    {
      titulo: 'Rankings',
      numero: rankings,
      icone: BarChart2,
      cor: 'green',
      descricao: 'Documentos de ranking',
    },
    {
      titulo: 'Resultados',
      numero: resultados,
      icone: Zap,
      cor: 'yellow',
      descricao: 'Documentos de resultado',
    },
  ]
  
  return (
    <AdminLayout titulo="Dashboard" pagina_ativa="dashboard">
      <div className="space-y-8">
        {/* Cards de Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => {
            const Icon = card.icone
            const corClasses = {
              blue: 'bg-blue-50 border-blue-200 text-blue-600',
              green: 'bg-green-50 border-green-200 text-green-600',
              yellow: 'bg-yellow-50 border-yellow-200 text-yellow-600',
            }
            
            const iconoCorClasses = {
              blue: 'bg-blue-100',
              green: 'bg-green-100',
              yellow: 'bg-yellow-100',
            }
            
            return (
              <div key={card.titulo} className={`border-l-4 rounded-lg p-6 ${corClasses[card.cor]}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">{card.titulo}</p>
                    <p className="text-4xl font-bold mt-2">{card.numero}</p>
                    <p className="text-xs text-gray-500 mt-1">{card.descricao}</p>
                  </div>
                  <div className={`p-4 rounded-lg ${iconoCorClasses[card.cor]}`}>
                    <Icon size={32} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        
        {/* Seção de Ações */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Ações Rápidas</h3>
          <p className="text-gray-600 mb-6">
            Acesse o gerenciamento de estatísticas para cadastrar, editar e excluir documentos de rankings e resultados.
          </p>
          
          <Link
            to="/admin/estatisticas"
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Gerenciar Estatísticas
          </Link>
        </div>
        
        {/* Dicas */}
        <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6">
          <h4 className="font-bold text-blue-900 mb-3">📌 Dicas</h4>
          <ul className="text-blue-800 space-y-2 text-sm">
            <li>✓ Todos os documentos são salvos localmente no seu navegador</li>
            <li>✓ Você pode editar e excluir documentos já cadastrados</li>
            <li>✓ Apenas arquivos PDF são aceitos</li>
            <li>✓ Clique em "Sair" para fazer logout</li>
          </ul>
        </div>
      </div>
    </AdminLayout>
  )
}
