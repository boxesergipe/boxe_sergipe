import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Boxe from './pages/Boxe'
import Contato from './pages/Contato'
import Transparencia from './pages/Transparencia'
import Noticias from './pages/Noticias'
import Estatisticas from './pages/Estatisticas'
import Calendario from './pages/Calendario'
import Competicoes from './pages/Competicoes'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/boxe" element={<Boxe />} />
      <Route path="/noticias" element={<Noticias />} />
      <Route path="/federacao" element={<Home />} />
      <Route path="/estatisticas" element={<Estatisticas />} />
      <Route path="/calendario" element={<Calendario />} />
      <Route path="/transparencia" element={<Transparencia />} />
      <Route path="/competicoes" element={<Competicoes />} />
      <Route path="/contato" element={<Contato />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}

export default App