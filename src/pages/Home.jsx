import Header from '../components/Header'
import Footer from '../components/Footer'
import ActionButton from '../components/ActionButton'

function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      <Header actionLabel="Fale com a gente" onAction={() => alert('Contato enviado!')} />

      <main className="flex-1">
        {/* Hero principal */}
        <section className="px-6 py-12 sm:px-10 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="overflow-hidden bg-white border shadow-xl rounded-3xl border-slate-200">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Texto */}
                <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14">
                  <span className="inline-flex px-4 py-2 text-sm font-bold text-blue-950">
                    Federação Sergipana de Boxe
                  </span>

                  <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl text-slate-950">
                    Boxe de Sergipe
                  </h1>

                  <p className="mt-6 text-lg leading-8 text-slate-600">
                    A Federação Sergipana de Boxe representa o desenvolvimento
                    do boxe no estado de Sergipe, promovendo o esporte, apoiando
                    atletas, treinadores, academias e projetos que fortalecem a
                    modalidade.
                  </p>

                  <p className="mt-4 text-base leading-7 text-slate-600">
                    Nosso objetivo é valorizar o boxe sergipano por meio de
                    competições, rankings, resultados oficiais, formação
                    esportiva e divulgação das ações realizadas em todo o estado.
                  </p>

                  <div className="flex flex-col gap-3 mt-8 sm:flex-row">
                    <ActionButton onClick={() => alert('Em breve!')}>
                      Conheça a Federação
                    </ActionButton>

                    <a
                      href="/estatisticas"
                      className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold text-blue-900 transition border-2 border-blue-900 rounded-full hover:bg-blue-900 hover:text-white"
                    >
                      Ver Estatísticas
                    </a>
                  </div>
                </div>

                {/* Imagem */}
                <div className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-full">
                  <img
                    src="/images/logoFSBMedia.png"
                    alt="Atleta de boxe representando o Boxe de Sergipe"
                    className="absolute inset-0 object-cover w-full h-full"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-blue-950/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-blue-950/20" />

                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cards informativos */}
        <section className="px-6 pb-16 sm:px-10">
          <div className="grid max-w-6xl grid-cols-1 gap-6 mx-auto md:grid-cols-3">
            <div className="p-6 bg-white border shadow-sm rounded-2xl border-slate-200">
              <h2 className="text-xl font-extrabold text-blue-950">
                Atletas
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Apoio à formação e valorização dos atletas que representam o
                boxe sergipano.
              </p>
            </div>

            <div className="p-6 bg-white border shadow-sm rounded-2xl border-slate-200">
              <h2 className="text-xl font-extrabold text-green-700">
                Competições
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Organização e divulgação de eventos, campeonatos e atividades
                oficiais.
              </p>
            </div>

            <div className="p-6 bg-white border shadow-sm rounded-2xl border-slate-200">
              <h2 className="text-xl font-extrabold text-yellow-600">
                Resultados
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Consulta de rankings, resultados e documentos estatísticos do
                Boxe de Sergipe.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer>© 2026 Federação Sergipana de Boxe | Todos os direitos reservados</Footer>
    </div>
  )
}

export default Home