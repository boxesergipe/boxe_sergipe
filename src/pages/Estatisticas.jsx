import React, { useMemo, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import {
  BarChart2,
  Trophy,
  Download,
  Calendar,
  Search,
  FileText,
  Tag,
} from 'lucide-react'

function Estatisticas() {
  const [anoSelecionado, setAnoSelecionado] = useState('')
  const [tipoSelecionado, setTipoSelecionado] = useState('')

  const documentos = [
    {
      id: 1,
      tipo: 'ranking',
      titulo: 'RANKING MIRIM MASCULINO, INFANTIL MASCULINO E FEMININO 2025',
      data: '2025',
      ano: '2025',
      tags: ['Ranking', 'Estadual', 'Atletas'],
      arquivo: '/documents/estatisticas/RANKING_MIRIM_E_INFANTIL2025.pdf',
    },
    {
      id: 2,
      tipo: 'resultado',
      titulo: 'RESULTADO DO CAMPEONATO SERGIPANO MASCULINO E FEMININO ELITE 2025',
      data: '2025',
      ano: '2025',
      tags: ['Resultado', 'Campeonato', 'Sergipano','Elite', 'FEMININO'],
      arquivo: '/documents/estatisticas/RESULTADOS_DO_CAMPEONATO_SERGIPANOS_ELITE_FEMININO_MASCULINO.pdf',
    },
     {
      id: 3,
      tipo: 'resultado',
      titulo: 'RESULTADO DO CAMPEONATO SERGIPANO MASCULINO E FEMININO CADETE 2025',
      data: '2025',
      ano: '2025',
      tags: ['Resultado', 'CAMPEONATO SERGIPANO', 'CADETE'],
      arquivo: 'documents/estatisticas/RESULTADOS_DO_CAMPEONATO_SERGIPANO_CADETE_2025.pdf',
    },
    {
        id: 4,
        tipo: 'resultado',
        titulo: 'RESULTADO DO CAMPEONATO SERGIPANO MASCULINO E FEMININO JUVENIL 2025 ',
        data: '2025',
        ano: '2025',
        tags: ['Resultado', 'CAMPEONATO SERGIPANO', 'JUVENIL'],
        arquivo: 'documents/estatisticas/RESULTADOS_DO_CAMPEONATO_SERGIPANO_CADETE_2025.pdf',
    }

  ]

 
  const anosDisponiveis = useMemo(() => {
    return [...new Set(documentos.map((doc) => doc.ano))].sort((a, b) => b - a)
  }, [documentos])

  const documentosFiltrados = documentos.filter((doc) => {
    const filtroAno = anoSelecionado ? doc.ano === anoSelecionado : true
    const filtroTipo = tipoSelecionado ? doc.tipo === tipoSelecionado : true

    return filtroAno && filtroTipo
  })

  const rankings = documentosFiltrados.filter((doc) => doc.tipo === 'ranking')
  const resultados = documentosFiltrados.filter((doc) => doc.tipo === 'resultado')

  const formatarData = (data) => {
    return new Date(data + 'T00:00:00').toLocaleDateString('pt-BR')
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      <Header actionLabel="Fale com a gente" onAction={() => alert('Contato enviado!')} />

      <main className="flex-1 px-6 py-12 sm:px-10">
        {/* Hero */}
        <section className="max-w-5xl mx-auto mb-12 text-center">
          <span className="inline-flex px-4 py-2 mb-4 text-sm font-bold text-blue-900 uppercase bg-yellow-300 rounded-full">
            Documentos oficiais
          </span>

          <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl text-slate-950">
            Estatísticas
          </h1>

          <p className="max-w-3xl mx-auto text-lg sm:text-xl text-slate-600">
            Acesse rankings, resultados de competições e documentos estatísticos
            oficiais do Boxe de Sergipe.
          </p>
        </section>

        {/* Filtros */}
        <section className="max-w-5xl mx-auto mb-12">
          <div className="p-6 bg-white border shadow-sm rounded-2xl border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 text-white bg-blue-900 rounded-xl">
                <Search size={22} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-slate-950">
                  Pesquisar documentos
                </h2>
                <p className="text-sm text-slate-600">
                  Filtre os documentos por ano ou categoria.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label
                  htmlFor="ano"
                  className="block mb-2 text-sm font-bold text-slate-700"
                >
                  Pesquisar por ano
                </label>

                <select
                  id="ano"
                  value={anoSelecionado}
                  onChange={(e) => setAnoSelecionado(e.target.value)}
                  className="w-full px-4 py-3 font-semibold bg-white border-2 rounded-lg cursor-pointer border-slate-300 focus:outline-none focus:border-blue-600"
                >
                  <option value="">Todos os anos</option>
                  {anosDisponiveis.map((ano) => (
                    <option key={ano} value={ano}>
                      {ano}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="tipo"
                  className="block mb-2 text-sm font-bold text-slate-700"
                >
                  Categoria
                </label>

                <select
                  id="tipo"
                  value={tipoSelecionado}
                  onChange={(e) => setTipoSelecionado(e.target.value)}
                  className="w-full px-4 py-3 font-semibold bg-white border-2 rounded-lg cursor-pointer border-slate-300 focus:outline-none focus:border-blue-600"
                >
                  <option value="">Rankings e Resultados</option>
                  <option value="ranking">Apenas Rankings</option>
                  <option value="resultado">Apenas Resultados</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Cards resumo */}
        <section className="max-w-5xl mx-auto mb-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="p-6 bg-white border-l-4 border-blue-700 shadow-sm rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="p-4 text-white bg-blue-700 rounded-full">
                  <BarChart2 size={28} />
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-blue-900">
                    Rankings
                  </h3>
                  <p className="text-sm text-slate-600">
                    {rankings.length} documento(s) encontrado(s)
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white border-l-4 border-green-700 shadow-sm rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="p-4 text-white bg-green-700 rounded-full">
                  <Trophy size={28} />
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-green-900">
                    Resultados
                  </h3>
                  <p className="text-sm text-slate-600">
                    {resultados.length} documento(s) encontrado(s)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lista de documentos */}
        <section className="max-w-6xl mx-auto">
          {documentosFiltrados.length === 0 ? (
            <div className="p-10 text-center bg-white border shadow-sm rounded-2xl border-slate-200">
              <FileText className="mx-auto mb-4 text-slate-400" size={44} />
              <h2 className="text-2xl font-extrabold text-slate-900">
                Nenhum documento encontrado
              </h2>
              <p className="mt-2 text-slate-600">
                Tente selecionar outro ano ou outra categoria.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {documentosFiltrados.map((doc) => (
                <DocumentoCard
                  key={doc.id}
                  documento={doc}
                  formatarData={formatarData}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer>
        © 2026 Federação Sergipana de Boxe | Todos os direitos reservados
      </Footer>
    </div>
  )
}

function DocumentoCard({ documento, formatarData }) {
  const isRanking = documento.tipo === 'ranking'

  return (
    <article className="overflow-hidden transition bg-white border shadow-sm rounded-2xl border-slate-200 hover:shadow-lg">
      <div
        className={`h-2 ${
          isRanking ? 'bg-blue-700' : 'bg-green-700'
        }`}
      />

      <div className="p-6">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold uppercase ${
              isRanking
                ? 'bg-blue-100 text-blue-900'
                : 'bg-green-100 text-green-900'
            }`}
          >
            {isRanking ? <BarChart2 size={14} /> : <Trophy size={14} />}
            {isRanking ? 'Ranking' : 'Resultado'}
          </span>

          <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500">
            <Calendar size={16} />
             {documento.ano}
          </span>
        </div>

        <h2 className="text-xl font-extrabold leading-tight text-slate-950">
          {documento.titulo}
        </h2>

        <div className="flex flex-wrap gap-2 mt-4">
          {documento.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-3 py-1 text-xs font-bold rounded-full bg-slate-100 text-slate-700"
            >
              <Tag size={12} />
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6">
          <a
            href={documento.arquivo}
            download
            className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold text-white transition sm:w-auto ${
              isRanking
                ? 'bg-blue-700 hover:bg-blue-800'
                : 'bg-green-700 hover:bg-green-800'
            }`}
          >
            <Download size={18} />
            Baixar PDF
          </a>
        </div>
      </div>
    </article>
  )
}

export default Estatisticas