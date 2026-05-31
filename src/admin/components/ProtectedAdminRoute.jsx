import { Navigate } from 'react-router-dom'
import { estaLogado } from '../../services/autenticacaoService'

export const ProtectedAdminRoute = ({ children }) => {
  if (!estaLogado()) {
    return <Navigate to="/admin/login" replace />
  }
  
  return children
}
