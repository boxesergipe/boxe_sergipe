import { ArrowDown, ArrowUpRight, Globe2 } from 'lucide-react'
function Home() {
  const hostname =
    typeof window !== 'undefined'
      ? window.location.hostname.replace(/^www\./i, '')
      : ''
  const domain =
    hostname && hostname !== 'localhost' && hostname !== '127.0.0.1'
      ? hostname
      : 'boxe sergipe'

  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <header className="border-b border-zinc-200">
        <div className="flex items-center justify-between px-6 py-5 mx-auto max-w-7xl sm:px-10">
          <a href="#inicio" className="flex items-center gap-3" aria-label="Início">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff0000] text-white">
              <Globe2 size={22} aria-hidden="true" />
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              DOMÍNIO À VENDA
            </span>
          </a>
          <a
            href="#negociacao"
            className="inline-flex items-center gap-2 rounded-full bg-[#ff0000] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#cc0000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff0000]"
          >
            Tenho interesse <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        <section
          id="inicio"
          className="relative isolate overflow-hidden bg-[#0f0f0f] text-white"
        >
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_40%,rgba(255,0,0,0.25),transparent_42%)]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:py-32">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white/75">
                <span className="h-2 w-2 rounded-full bg-[#ff0000]" />
                Oportunidade de aquisição
              </span>
              <h1 className="mt-8 max-w-3xl text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
                Um endereço forte para o boxe em Sergipe.
              </h1>
              <p className="max-w-xl text-lg leading-8 mt-7 text-zinc-300 sm:text-xl">
                O domínio ideal para dar presença digital a um projeto, uma marca
                ou uma iniciativa ligada ao esporte.
              </p>
              <div className="flex flex-col gap-4 mt-9 sm:flex-row">
                <a
                  href="#negociacao"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff0000] px-7 py-4 font-bold text-white transition hover:bg-[#cc0000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Quero negociar <ArrowUpRight size={19} aria-hidden="true" />
                </a>
                <a
                  href="#vantagens"
                  className="inline-flex items-center justify-center gap-2 py-4 font-bold text-white transition border rounded-full border-white/30 px-7 hover:border-white hover:bg-white/10"
                >
                  Ver detalhes
                </a>
              </div>
            </div>

            <div className="relative w-full max-w-lg mx-auto">
              <div className="absolute -inset-4 rounded-[2rem] bg-[#ff0000]/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-zinc-900 p-6 shadow-2xl sm:p-8">
                <img
                  src="/images/kimono_1.jpg"
                  alt="Atleta vestindo kimono"
                  className="object-cover w-full h-72 rounded-xl sm:h-96"
                />
                <div className="p-5 mt-2 text-center border rounded-2xl border-white/10 bg-black/40">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                    Domínio disponível
                  </p>
                  <p className="mt-2 text-2xl font-black tracking-tight break-all sm:text-3xl">
                    {domain}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="vantagens" className="px-6 py-20 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#e60000]">
                Uma oportunidade digital
              </p>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
                Um nome com identidade e potencial.
              </h2>
              <p className="mt-5 text-lg leading-8 text-zinc-600">
                Um endereço ligado a uma modalidade reconhecida e a uma região
                específica, pronto para receber um novo projeto digital.
              </p>
            </div>
            <div className="grid gap-5 mt-12 md:grid-cols-3">
              {[
                {
                  number: '01',
                  title: 'Fácil de reconhecer',
                  text: 'Um nome direto, conectado ao boxe e ao estado de Sergipe.',
                },
                {
                  number: '02',
                  title: 'Presença digital',
                  text: 'Uma base para divulgar serviços, conteúdo, eventos ou uma nova marca.',
                },
                {
                  number: '03',
                  title: 'Novos caminhos',
                  text: 'Uma oportunidade para quem quer desenvolver uma iniciativa no universo do esporte.',
                },
              ].map((item) => (
                <article
                  key={item.number}
                  className="bg-white border shadow-sm rounded-2xl border-zinc-200 p-7"
                >
                  <span className="text-sm font-black text-[#e60000]">
                    {item.number}
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-zinc-600">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="negociacao"
          className="px-6 py-16 bg-zinc-100 sm:px-10 sm:py-20"
        >
          <div className="flex flex-col items-start justify-between max-w-5xl gap-8 p-8 mx-auto bg-white shadow-sm rounded-3xl sm:p-12 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#e60000]">
                Próximo passo
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Este domínio está à venda.
              </h2>
              <p className="mt-4 leading-7 text-zinc-600">
                Consulte com o titular o valor, as condições de pagamento e os
                detalhes da transferência do domínio.
              </p>
            </div>
            <a
              href="#inicio"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ff0000] px-7 py-4 font-bold text-white transition hover:bg-[#cc0000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff0000]"
            >
              Voltar ao anúncio <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <p className="max-w-5xl mx-auto mt-6 text-xs leading-5 text-zinc-500">
            A oferta refere-se ao domínio. Conteúdo, marca e outros ativos não
            estão incluídos, salvo acordo expresso com o titular.
          </p>
        </section>
      </main>

      <footer className="bg-[#0f0f0f] px-6 py-7 text-center text-sm text-zinc-400 sm:px-10">
        Domínio disponível para negociação
      </footer>
    </div>
  )
}

export default Home