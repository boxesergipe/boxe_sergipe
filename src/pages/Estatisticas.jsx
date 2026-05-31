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
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl text-slate-950">
            Estatísticas
          </h1>
          <p className="text-lg sm:text-xl text-slate-600">
            Acesse rankings oficiais, resultados de competições e documentos estatísticos do Boxe de Sergipe.
          </p>
        </section>
        
        {/* Select Dropdown */}
        <section className="max-w-4xl mx-auto mb-12 text-center">
          <label htmlFor="categoria" className="block mb-3 text-sm font-semibold text-slate-700">
            Selecione uma categoria:
          </label>
          <select
            id="categoria"
            value={categoriaEscolhida}
            onChange={handleSelectChange}
            className="w-full px-4 py-3 font-semibold bg-white border-2 rounded-lg cursor-pointer md:w-64 border-slate-300 focus:outline-none focus:border-blue-600"
          >
            <option value="">Selecione uma opção</option>
            <option value="rankings">Rankings</option>
            <option value="resultados">Resultados</option>
          </select>
        </section>
        
        {/* Cards */}
        <section className="max-w-4xl mx-auto mb-12">
          <h2 className="mb-8 text-2xl font-bold text-center text-slate-900">Escolha uma Categoria</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Card Rankings */}
            <button
              onClick={() => handleCardClick('/estatisticas/rankings')}
              className="p-8 transition transform border-2 border-blue-300 cursor-pointer group bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl hover:shadow-xl hover:border-blue-500 hover:-translate-y-2"
            >
              <div className="flex items-center justify-center mb-4">
                <div className="p-4 text-white transition bg-blue-600 rounded-full group-hover:bg-blue-700">
                  <BarChart2 size={32} />
                </div>
              </div>
              <h3 className="mb-2 text-2xl font-bold text-blue-900">Rankings</h3>
              <p className="text-sm text-blue-700">
                Acesse os rankings oficiais de atletas e equipes.
              </p>
            </button>
            
            {/* Card Resultados */}
            <button
              onClick={() => handleCardClick('/estatisticas/resultados')}
              className="p-8 transition transform border-2 border-green-300 cursor-pointer group bg-gradient-to-br from-green-50 to-green-100 rounded-xl hover:shadow-xl hover:border-green-500 hover:-translate-y-2"
            >
              <div className="flex items-center justify-center mb-4">
                <div className="p-4 text-white transition bg-green-600 rounded-full group-hover:bg-green-700">
                  <Zap size={32} />
                </div>
              </div>
              <h3 className="mb-2 text-2xl font-bold text-green-900">Resultados</h3>
              <p className="text-sm text-green-700">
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