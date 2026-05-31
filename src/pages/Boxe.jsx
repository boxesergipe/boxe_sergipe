import React from "react";
import Header from '../components/Header'
import Footer from '../components/Footer'

function Boxe() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <main className="flex flex-col items-center justify-center flex-1 px-6 py-12 text-center sm:px-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-slate-950">
            Boxe
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-slate-600">
            Informações sobre o boxe em Sergipe.
          </p>
        </div>
      </main>

      <Footer>© 2026 Federação Sergipana de Boxe | Todos os direitos reservados</Footer>
    </div>
  );
}

export default Boxe;