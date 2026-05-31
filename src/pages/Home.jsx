import Header from '../components/Header'
import Footer from '../components/Footer'
import ActionButton from '../components/ActionButton'

function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      <Header actionLabel="Fale com a gente" onAction={() => alert('Contato enviado!')} />

      <main className="flex flex-col items-center justify-center flex-1 px-6 py-12 text-center sm:px-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-slate-950">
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

export default Home;
