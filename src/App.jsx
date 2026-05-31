import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Boxe from './pages/Boxe'
import Contato from './pages/Contato'
import Transparencia from './pages/Transparencia'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/boxe" element={<Boxe />} />
      <Route path="/transparencia" element={<Transparencia />} />
      <Route path="/contato" element={<Contato />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}

export default App