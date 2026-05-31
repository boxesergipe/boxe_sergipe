import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { BarChart2, Zap, FileText, Download, Eye, Calendar } from 'lucide-react'

function Estatisticas() {
  const navigate = useNavigate()
  const [categoriaEscolhida, setCategoriaEscolhida] = useState('')

//   ARRAY COM OS ARQUIVOS ALTERAR AQUI
  const documentos = [
    {
      id: 1,
      tipo: 'ranking',
      titulo: 'Ranking Estadual',
      descricao: 'Documento oficial com a classificação dos atletas do Boxe de Sergipe.',
      data: '2026',
      arquivo: '/documents/TEST.pdf',
    },
    {
      id: 2,
      tipo: 'resultado',
      titulo: 'Resultados do Campeonato Sergipano 2026',
      descricao: 'Resultados oficiais das lutas realizadas no campeonato estadual.',
      data: '2026',
      arquivo: '/documents/TEST.pdf',
    },
  ]

  const rankings = documentos.filter((doc) => doc.tipo === 'ranking')
  const resultados = documentos.filter((doc) => doc.tipo === 'resultado')

  const handleSelectChange = (e) => {
    const categoria = e.target.value
    setCategoriaEscolhida(categoria)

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
          <span className="inline-block px-4 py-2 mb-4 text-sm font-bold text-white uppercase bg-blue-900 rounded-full">
            Boxe Sergipe
          </span>

          <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-5xl text-slate-950">
                VERIFIQUE O RANKING E O RESULTADO ANUAL
          </h1>

          <p className="text-lg sm:text-xl text-slate-600">
            Acesse rankings oficiais, resultados de competições e documentos estatísticos do Boxe de Sergipe.
          </p>
        </section>

        {/* Select Dropdown */}
        {/* <section className="max-w-4xl mx-auto mb-12 text-center">
          <label htmlFor="categoria" className="block mb-3 text-sm font-semibold text-slate-700">
            Selecione uma categoria:
          </label>

          <select
            id="categoria"
            value={categoriaEscolhida}
            onChange={handleSelectChange}
            className="w-full px-4 py-3 font-semibold bg-white border-2 rounded-lg cursor-pointer md:w-72 border-slate-300 focus:outline-none focus:border-blue-600"
          >
            <option value="">Selecione uma opção</option>
            <option value="rankings">Rankings</option>
            <option value="resultados">Resultados</option>
          </select>
        </section> */}
            {/* Select Dropdown */ }

            
        {/* Cards
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="mb-8 text-2xl font-bold text-center text-slate-900">
            Escolha uma Categoria
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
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
        </section> */}

        {/* Área de Downloads */}
        <section className="max-w-6xl mx-auto">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-slate-950">
              DOCUMENTOS OFICIAIS PARA DOWNLOAD
            </h2>

            <p className="max-w-2xl mx-auto mt-3 text-slate-600">
              Baixe os documentos oficiais disponíveis em PDF.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <DocumentosGrupo
              titulo="Rankings"
              descricao="Documentos oficiais com classificação de atletas e equipes."
              cor="blue"
              documentos={rankings}
            />

            <DocumentosGrupo
              titulo="Resultados"
              descricao="Documentos oficiais com resultados de competições."
              cor="green"
              documentos={resultados}
            />
          </div>
        </section>
      </main>

      <Footer>© 2026 Federação Sergipana de Boxe | Todos os direitos reservados</Footer>
    </div>
  )
}

function DocumentosGrupo({ titulo, descricao, cor, documentos }) {
  const cores = {
    blue: {
      borda: 'border-blue-200',
      fundo: 'bg-blue-50',
      texto: 'text-blue-900',
      botao: 'bg-blue-700 hover:bg-blue-800',
      icone: 'bg-blue-700',
    },
    green: {
      borda: 'border-green-200',
      fundo: 'bg-green-50',
      texto: 'text-green-900',
      botao: 'bg-green-700 hover:bg-green-800',
      icone: 'bg-green-700',
    },
  }

  const tema = cores[cor]

  return (
    <div className={`p-6 border-2 rounded-2xl ${tema.borda} ${tema.fundo}`}>
      <div className="flex items-start gap-4 mb-6">
        <div className={`p-3 text-white rounded-xl ${tema.icone}`}>
          <FileText size={28} />
        </div>

        <div>
          <h3 className={`text-2xl font-extrabold ${tema.texto}`}>{titulo}</h3>
          <p className="mt-1 text-sm text-slate-600">{descricao}</p>
        </div>
      </div>

      <div className="space-y-4">
        {documentos.map((doc) => (
          <article
            key={doc.id}
            className="p-5 bg-white border shadow-sm rounded-xl border-slate-200"
          >
            <div className="flex items-center gap-2 mb-2 text-sm text-slate-500">
              <Calendar size={16} />
              <span>{doc.data}</span>
            </div>

            <h4 className="text-lg font-bold text-slate-950">{doc.titulo}</h4>

            <p className="mt-2 text-sm leading-6 text-slate-600">{doc.descricao}</p>

            <div className="flex flex-col gap-3 mt-5 sm:flex-row">
              <a
                href={doc.arquivo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-bold text-white transition rounded-lg bg-slate-700 hover:bg-slate-800"
              >
                <Eye size={16} />
                Visualizar
              </a>

              <a
                href={doc.arquivo}
                download
                className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-bold text-white transition rounded-lg ${tema.botao}`}
              >
                <Download size={16} />
                Baixar PDF
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Estatisticas