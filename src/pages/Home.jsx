import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'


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
                  <span className="inline-flex px-4 py-2 text-xl font-bold text-blue-950 sm:text-2xl md:text-3xl">
                    Federação Sergipana de Boxe
                  </span>

                  <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl text-slate-950">
                    Boxe Sergipe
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

                  <Link
                    to="/estatisticas"
                    className="inline-flex items-center justify-center px-6 py-3 mt-8 text-sm font-bold text-white transition bg-blue-900 border-2 border-blue-900 rounded-full hover:bg-blue-800 hover:border-blue-800"
                  >
                    Estatísticas
                  </Link> 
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
        {/* Card grande com imagem */}
        <section className="px-6 pb-16 sm:px-10">
          <div className="max-w-6xl mx-auto overflow-hidden bg-white border shadow-lg rounded-3xl border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative min-h-[280px] md:min-h-[420px]">
                <img
                  src="/images/melhorAtleta2.png"
                  alt="Boxe de Sergipe"
                  className="absolute inset-0 object-cover w-full h-full"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-transparent to-transparent" />
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                <span className="inline-flex px-4 py-2 text-sm font-bold text-blue-900 uppercase bg-yellow-300 rounded-full w-fit">
                  Esporte, disciplina e transformação
                </span>

                <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl">
                  O boxe sergipano em constante evolução
                </h2>

                <p className="mt-5 text-base leading-7 text-slate-600">
                  O Boxe de Sergipe fortalece a prática esportiva por meio de
                  treinamentos, competições, projetos sociais e incentivo aos atletas
                  que representam o estado.
                </p>

                <p className="mt-4 text-base leading-7 text-slate-600">
                  A federação trabalha para ampliar oportunidades, promover eventos e
                  valorizar a trajetória de cada atleta, treinador e equipe envolvida
                  com a modalidade.
                </p>

                <div className="grid grid-cols-1 gap-4 mt-8 sm:grid-cols-3">
                  <div className="p-4 rounded-2xl bg-blue-50">
                    <p className="text-2xl font-extrabold text-blue-900">01</p>
                    <p className="mt-1 text-sm font-semibold text-slate-600">
                      Formação esportiva
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-green-50">
                    <p className="text-2xl font-extrabold text-green-700">02</p>
                    <p className="mt-1 text-sm font-semibold text-slate-600">
                      Competições oficiais
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-yellow-50">
                    <p className="text-2xl font-extrabold text-yellow-600">03</p>
                    <p className="mt-1 text-sm font-semibold text-slate-600">
                      Valorização dos atletas
                    </p>
                  </div>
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