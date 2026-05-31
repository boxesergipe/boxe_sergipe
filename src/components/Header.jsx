import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Search, Lock } from "lucide-react";

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

 const links = [
  { nome: "A Federação", href: "/federacao" },
  { nome: "Boxe", href: "/boxe" },
  { nome: "Estatísticas", href: "/estatisticas" },
  { nome: "Notícias", href: "/noticias" },
  { nome: "Calendário", href: "/calendario" },
  { nome: "Transparência", href: "/transparencia" },
  { nome: "Competições", href: "/competicoes" },
  { nome: "Contato", href: "/contato" },
];

    
  

  return (
    <header className="w-full bg-white border-b shadow-sm border-slate-200">
      {/* Faixa superior */}
      <div className="text-sm text-white bg-blue-900">
        <div className="flex flex-col gap-1 px-4 py-2 mx-auto max-w-7xl md:flex-row md:items-center md:justify-between">
          <span>Federação Sergipana de Boxe</span>

          <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-6 text-white/90">
            <span>Atendimento: segunda a sexta</span>
            <span>Aracaju - Sergipe</span>
          </div>
        </div>
      </div>

      {/* Cabeçalho principal */}
      <div className="px-4 mx-auto max-w-7xl">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="h-10 overflow-hidden border rounded-sm shadow-sm w-14 border-slate-200">
              <div className="w-full h-full grid grid-cols-[40%_60%]">
                <div className="flex items-center justify-center bg-blue-800">
                  <div className="grid grid-cols-2 gap-0.5">
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    <span className="w-1.5 h-1.5 bg-white rounded-full col-span-2 mx-auto" />
                  </div>
                </div>

                <div className="grid grid-rows-4">
                  <div className="bg-green-600" />
                  <div className="bg-yellow-400" />
                  <div className="bg-green-600" />
                  <div className="bg-yellow-400" />
                </div>
              </div>
            </div>

            <div className="leading-tight">
              <h1 className="text-2xl italic font-black tracking-tight text-blue-900 md:text-3xl">
                Boxe de Sergipe
              </h1>
              <p className="text-xs md:text-sm text-slate-600 uppercase tracking-[0.2em]">
                Federação Sergipana
              </p>
            </div>
          </Link>

          {/* Busca e botão mobile */}
          <div className="flex items-center gap-3">
            <Link
              to="/admin/login"
              className="items-center hidden gap-2 px-4 py-2 text-sm font-semibold transition border rounded-full md:flex border-green-600 text-green-600 bg-green-50 hover:bg-green-100 hover:border-green-700"
              title="Painel Administrativo"
            >
              <Lock size={16} />
              Admin
            </Link>

            <button
              className="items-center hidden gap-2 px-4 py-2 text-sm transition border rounded-full md:flex border-slate-200 text-slate-600 hover:border-blue-900 hover:text-blue-900"
              type="button"
            >
              <Search size={16} />
              Buscar
            </button>

            <button
              className="p-2 text-blue-900 border rounded-lg md:hidden border-slate-200"
              onClick={() => setMenuAberto(!menuAberto)}
              type="button"
              aria-label="Abrir menu"
            >
              {menuAberto ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Menu desktop */}
        <nav className="items-center justify-center hidden border-t md:flex border-slate-100">
          {links.map((link) => (
            <Link
              key={link.nome}
              to={link.href}
              className="px-4 py-4 text-sm font-bold tracking-wide uppercase transition text-slate-700 hover:text-blue-900 hover:bg-slate-50"
            >
              {link.nome}
            </Link>
          ))}
        </nav>

        {/* Menu mobile */}
        {menuAberto && (
          <nav className="py-3 border-t md:hidden border-slate-100">
            <div className="flex flex-col">
              <Link
                to="/admin/login"
                onClick={() => setMenuAberto(false)}
                className="px-2 py-3 text-sm font-bold tracking-wide uppercase text-green-600 hover:text-green-800 flex items-center gap-2"
              >
                <Lock size={16} />
                Admin
              </Link>
              {links.map((link) => (
                <Link
                  key={link.nome}
                  to={link.href}
                  onClick={() => setMenuAberto(false)}
                  className="px-2 py-3 text-sm font-bold tracking-wide uppercase text-slate-700 hover:text-blue-900"
                >
                  {link.nome}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}