import Header from './components/Header'
import Footer from './components/Footer'
import ActionButton from './components/ActionButton'

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header actionLabel="Fale com a gente" onAction={() => alert('Contato enviado!')} />

      <main className="flex-1 px-6 py-12 sm:px-10 flex flex-col items-center justify-center text-center">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
            FEDERAÇÃO SERGIPANA DE BOXE - FSBOXE
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-slate-600">
            Site publicado com React e Vercel.
          </p>
          <div className="mt-8">
            <ActionButton onClick={() => alert('Olá Mundo!')}>Clique Aqui</ActionButton>
          </div>
        </div>
      </main>

      <Footer>© 2026 Federação Sergipana de Boxe | Todos os direitos reservados</Footer>
    </div>
  )
}

export default App;