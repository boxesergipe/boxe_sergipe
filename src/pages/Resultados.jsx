import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Download, ArrowLeft } from 'lucide-react'
import { obterDocumentosPorCategoria } from '../services/documentosService'

function Resultados() {
  const navigate = useNavigate()
  const documentos = obterDocumentosPorCategoria('resultado')
  
  const handleBaixar = (pdf, titulo) => {
    const link = document.createElement('a')
    link.href = pdf
    link.download = `${titulo}.pdf`
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
  
  const formatarData = (data) => {
    return new Date(data).toLocaleDateString('pt-BR')
  }
  
  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900">
      <Header actionLabel="Fale com a gente" onAction={() => alert('Contato enviado!')} />
      
      <main className="flex-1 px-6 py-12 sm:px-10">
        <div className="max-w-4xl mx-auto">
          {/* Botão Voltar */}
          <button
            onClick={() => navigate('/estatisticas')}
            className="flex items-center text-green-600 hover:text-green-800 font-semibold mb-8 transition"
          >
            <ArrowLeft size={20} className="mr-2" />
            Voltar
          </button>
          
          {/* Título */}
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-slate-950 mb-4">
            Resultados
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 mb-8">
            Confira os resultados das competições do Boxe de Sergipe.
          </p>
          
          {/* Lista de Documentos */}
          {documentos.length === 0 ? (
            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-12 text-center">
              <p className="text-lg text-green-800 font-semibold">📄 Nenhum resultado publicado no momento.</p>
              <p className="text-green-600 mt-2">Em breve, novos resultados estarão disponíveis.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {documentos.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white border-2 border-green-200 rounded-lg p-6 hover:shadow-lg transition"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-green-900 mb-2">{doc.titulo}</h3>
                      <p className="text-slate-600 mb-3">{doc.descricao}</p>
                      <p className="text-sm text-slate-500">
                        📅 Publicado em: <span className="font-semibold">{formatarData(doc.data)}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => handleBaixar(doc.pdf, doc.titulo)}
                      className="flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition whitespace-nowrap"
                    >
                      <Download size={20} className="mr-2" />
                      Baixar PDF
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      
      <Footer>© 2026 Federação Sergipana de Boxe | Todos os direitos reservados</Footer>
    </div>
  )
}

export default Resultados
