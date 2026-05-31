// Serviço de autenticação para admin
const AUTH_KEY = 'adminLogado'

// Verificar se está logado
export const estaLogado = () => {
  return localStorage.getItem(AUTH_KEY) === 'true'
}

// Fazer login com senha
export const fazerLogin = (senha) => {
  const senhaCorreta = import.meta.env.VITE_ADMIN_PASSWORD
  
  if (!senhaCorreta) {
    throw new Error('Senha não configurada no .env')
  }
  
  if (senha === senhaCorreta) {
    localStorage.setItem(AUTH_KEY, 'true')
    return true
  }
  
  throw new Error('Senha incorreta')
}

// Fazer logout
export const fazerLogout = () => {
  localStorage.removeItem(AUTH_KEY)
  return true
}
