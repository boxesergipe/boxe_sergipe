import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { BarChart2, Zap } from 'lucide-react'

function Estatisticas() {
  const navigate = useNavigate()
  const [categoriaEscolhida, setCategoriaEscolhida] = useState('')
  
  const handleSelectChange = (e) => {
    const categoria = e.target.value
    if (categoria === 'rankings') {
      navigate('/estatisticas/rankings')
    } else if (categoria === 'resultados') {
      navigate('/estatisticas/resultados')
    }
  }
  
  const handleCardClick = (rota) => {
    navigate(rota)
  }
  
  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900">
      <Header actionLabel="Fale com a gente" onAction={() => alert('Contato enviado!')} />
      
      <main className="flex-1 px-6 py-12 sm:px-10">
        {/* Hero Section */}
        <section className="max-w-4xl mx-auto mb-12 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-slate-950 mb-4">
            Estatísticas
          </h1>
          <p className="text-lg sm:text-xl text-slate-600">
            Acesse rankings oficiais, resultados de competições e documentos estatísticos do Boxe de Sergipe.
          </p>
        </section>
        
        {/* Select Dropdown */}
        <section className="max-w-4xl mx-auto mb-12 text-center">
          <label htmlFor="categoria" className="block text-sm font-semibold text-slate-700 mb-3">
            Selecione uma categoria:
          </label>
          <select
            id="categoria"
            value={categoriaEscolhida}
            onChange={handleSelectChange}
            className="w-full md:w-64 px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-600 bg-white cursor-pointer font-semibold"
          >
            <option value="">Selecione uma opção</option>
            <option value="rankings">Rankings</option>
            <option value="resultados">Resultados</option>
          </select>
        </section>
        
        {/* Cards */}
        <section className="max-w-4xl mx-auto mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Escolha uma Categoria</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card Rankings */}
            <button
              onClick={() => handleCardClick('/estatisticas/rankings')}
              className="group p-8 bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300 rounded-xl hover:shadow-xl hover:border-blue-500 transition cursor-pointer transform hover:-translate-y-2"
            >
              <div className="flex items-center justify-center mb-4">
                <div className="p-4 bg-blue-600 text-white rounded-full group-hover:bg-blue-700 transition">
                  <BarChart2 size={32} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-2">Rankings</h3>
              <p className="text-blue-700 text-sm">
                Acesse os rankings oficiais de atletas e equipes.
              </p>
            </button>
            
            {/* Card Resultados */}
            <button
              onClick={() => handleCardClick('/estatisticas/resultados')}
              className="group p-8 bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300 rounded-xl hover:shadow-xl hover:border-green-500 transition cursor-pointer transform hover:-translate-y-2"
            >
              <div className="flex items-center justify-center mb-4">
                <div className="p-4 bg-green-600 text-white rounded-full group-hover:bg-green-700 transition">
                  <Zap size={32} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-green-900 mb-2">Resultados</h3>
              <p className="text-green-700 text-sm">
                Confira os resultados das competições.
              </p>
            </button>
          </div>
        </section>
      </main>
      
      <Footer>© 2026 Federação Sergipana de Boxe | Todos os direitos reservados</Footer>
    </div>
  )
}

export default Estatisticas;