import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ActionButton from '../components/ActionButton'

function Calendario() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      <div className="text-white bg-indigo-700"
      >
        <Header actionLabel="Fale com a gente" onAction={() => alert('Contato enviado!')} />
      </div>
      

      

      <Footer>© 2026 Federação Sergipana de Boxe | Todos os direitos reservados</Footer>
    </div>
  )
}

export default Calendario;