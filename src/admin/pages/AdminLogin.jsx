import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fazerLogin } from '../../services/autenticacaoService'

export const AdminLogin = () => {
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)
  const navigate = useNavigate()
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setErro('')
    setCarregando(true)
    
    try {
      fazerLogin(senha)
      setSenha('')
      navigate('/admin/dashboard')
    } catch (err) {
      setErro(err.message)
    } finally {
      setCarregando(false)
    }
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Card de Login */}
        <div className="bg-white rounded-xl shadow-2xl p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="text-5xl font-bold text-blue-600 mb-2">FSBoxe</div>
            <p className="text-gray-600">Painel Administrativo</p>
          </div>
          
          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="senha" className="block text-sm font-semibold text-gray-700 mb-2">
                Senha de Acesso
              </label>
              <input
                id="senha"
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Digite sua senha"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 transition"
                disabled={carregando}
              />
            </div>
            
            {/* Erro */}
            {erro && (
              <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700">
                <p className="font-semibold">Erro</p>
                <p className="text-sm">{erro}</p>
              </div>
            )}
            
            {/* Botão */}
            <button
              type="submit"
              disabled={carregando}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {carregando ? 'Autenticando...' : 'Entrar'}
            </button>
          </form>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-full mt-4 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold py-3 px-4 rounded-lg transition"
          >
            Voltar para a página principal
          </button>
          
          {/* Footer */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg text-center">
            <p className="text-sm text-gray-600">
              <span className="font-semibold">Dica:</span> A senha está configurada em <code className="bg-gray-200 px-2 py-1 rounded">.env</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
