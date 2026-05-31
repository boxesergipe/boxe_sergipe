import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Download, ArrowLeft } from 'lucide-react'
import { obterDocumentosPorCategoria } from '../services/documentosService'

function Resultados() {
  const navigate = useNavigate()
  const [documentos, setDocumentos] = useState([])

  useEffect(() => {
    const carregarDocumentos = () => {
      setDocumentos(obterDocumentosPorCategoria('resultado'))
    }

    carregarDocumentos()

    const handleStorageChange = (event) => {
      if (event.key === 'boxe_documentos') {
        carregarDocumentos()
      }
    }

    const handleFocus = () => carregarDocumentos()

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('focus', handleFocus)
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('focus', handleFocus)
    }
  }, [])
  
  const criarBlobPdf = (pdf) => {
    const [prefix, base64] = pdf.split(',')
    const mime = prefix.match(/data:(.*?);/)?.[1] || 'application/pdf'
    const bytes = atob(base64 || '')
    const byteArray = new Uint8Array(bytes.length)

    for (let i = 0; i < bytes.length; i += 1) {
      byteArray[i] = bytes.charCodeAt(i)
    }

    return new Blob([byteArray], { type: mime })
  }

  const handleBaixar = (pdf, titulo) => {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    const blob = pdf.startsWith('data:') ? criarBlobPdf(pdf) : null
    const url = blob ? URL.createObjectURL(blob) : pdf
    const link = document.createElement('a')

    link.href = url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'

    if (!isMobile) {
      link.download = `${titulo}.pdf`
    }

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    if (blob) {
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    }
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
            className="flex items-center mb-8 font-semibold text-green-600 transition hover:text-green-800"
          >
            <ArrowLeft size={20} className="mr-2" />
            Voltar
          </button>
          
          {/* Título */}
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl text-slate-950">
            Resultados
          </h1>
          <p className="mb-8 text-lg sm:text-xl text-slate-600">
            Confira os resultados das competições do Boxe de Sergipe.
          </p>
          
          {/* Lista de Documentos */}
          {documentos.length === 0 ? (
            <div className="p-12 text-center border-2 border-green-200 rounded-lg bg-green-50">
              <p className="text-lg font-semibold text-green-800">📄 Nenhum resultado publicado no momento.</p>
              <p className="mt-2 text-green-600">Em breve, novos resultados estarão disponíveis.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {documentos.map((doc) => (
                <div
                  key={doc.id}
                  className="p-6 transition bg-white border-2 border-green-200 rounded-lg hover:shadow-lg"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex-1">
                      <h3 className="mb-2 text-2xl font-bold text-green-900">{doc.titulo}</h3>
                      <p className="mb-3 text-slate-600">{doc.descricao}</p>
                      <p className="text-sm text-slate-500">
                        📅 Publicado em: <span className="font-semibold">{formatarData(doc.data)}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => handleBaixar(doc.pdf, doc.titulo)}
                      className="flex items-center justify-center px-6 py-3 font-bold text-white transition bg-green-600 rounded-lg hover:bg-green-700 whitespace-nowrap"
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
