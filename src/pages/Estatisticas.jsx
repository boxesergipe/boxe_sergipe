import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ActionButton from '../components/ActionButton'

function Estatisticas() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      <div className="text-white bg-indigo-700"
      >
        <Header actionLabel="Fale com a gente" onAction={() => alert('Contato enviado!')} />
      </div>
      

      <main className="flex flex-col items-center justify-center flex-1 px-6 py-12 text-center sm:px-10">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-950">contato</h1>
          <p className="mt-4 text-lg sm:text-xl text-slate-600">
            Nesta seção você encontra relatórios, prestações de contas e documentos públicos.
          </p>
          <div className="mt-8">
            <ActionButton onClick={() => alert('Baixando relatório...')}>Baixar Relatório</ActionButton>
          </div>
        </div>
      </main>

      <Footer>© 2026 Federação Sergipana de Boxe | Todos os direitos reservados</Footer>
    </div>
  )
}

export default Estatisticas;