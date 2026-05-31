import { useState, useEffect } from 'react'
import { AdminLayout } from '../components/AdminLayout'
import { 
  obterDocumentos, 
  adicionarDocumento, 
  editarDocumento, 
  excluirDocumento,
  arquivoParaBase64 
} from '../../services/documentosService'
import { Edit2, Trash2, Download, Plus, X } from 'lucide-react'

export const AdminEstatisticas = () => {
  const [documentos, setDocumentos] = useState([])
  const [formularioAberto, setFormularioAberto] = useState(false)
  const [editando, setEditando] = useState(null)
  const [carregando, setCarregando] = useState(false)
  const [mensagem, setMensagem] = useState({ tipo: '', texto: '' })
  
  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    categoria: 'ranking',
    data: '',
    pdf: null,
  })
  
  // Carregar documentos ao montar o componente
  useEffect(() => {
    carregarDocumentos()
  }, [])
  
  const carregarDocumentos = () => {
    try {
      const docs = obterDocumentos()
      setDocumentos(docs)
    } catch (err) {
      exibirMensagem('error', 'Erro ao carregar documentos: ' + err.message)
    }
  }
  
  const exibirMensagem = (tipo, texto) => {
    setMensagem({ tipo, texto })
    setTimeout(() => setMensagem({ tipo: '', texto: '' }), 4000)
  }
  
  const handleFileChange = async (e) => {
    const arquivo = e.target.files?.[0]
    if (arquivo) {
      if (arquivo.type !== 'application/pdf') {
        exibirMensagem('error', 'Apenas arquivos PDF são aceitos!')
        e.target.value = ''
        return
      }
      
      try {
        const base64 = await arquivoParaBase64(arquivo)
        setFormData({ ...formData, pdf: base64 })
        exibirMensagem('success', 'Arquivo carregado com sucesso!')
      } catch (err) {
        exibirMensagem('error', 'Erro ao processar arquivo: ' + err.message)
      }
    }
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setCarregando(true)
    
    try {
      if (editando) {
        // Editar documento existente
        const dados = {
          titulo: formData.titulo,
          descricao: formData.descricao,
          categoria: formData.categoria,
          data: formData.data,
          ...(formData.pdf && { pdf: formData.pdf }),
        }
        editarDocumento(editando, dados)
        exibirMensagem('success', 'Documento atualizado com sucesso!')
        setEditando(null)
      } else {
        // Adicionar novo documento
        if (!formData.pdf) {
          exibirMensagem('error', 'Por favor, selecione um arquivo PDF!')
          setCarregando(false)
          return
        }
        adicionarDocumento(formData)
        exibirMensagem('success', 'Documento cadastrado com sucesso!')
      }
      
      // Limpar formulário
      setFormData({ titulo: '', descricao: '', categoria: 'ranking', data: '', pdf: null })
      setFormularioAberto(false)
      carregarDocumentos()
    } catch (err) {
      exibirMensagem('error', 'Erro: ' + err.message)
    } finally {
      setCarregando(false)
    }
  }
  
  const handleEditar = (doc) => {
    setEditando(doc.id)
    setFormData({
      titulo: doc.titulo,
      descricao: doc.descricao,
      categoria: doc.categoria,
      data: doc.data,
      pdf: null, // PDF não é editado diretamente, apenas o arquivo
    })
    setFormularioAberto(true)
  }
  
  const handleExcluir = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este documento?')) {
      try {
        excluirDocumento(id)
        exibirMensagem('success', 'Documento excluído com sucesso!')
        carregarDocumentos()
      } catch (err) {
        exibirMensagem('error', 'Erro ao excluir: ' + err.message)
      }
    }
  }
  
  const handleBaixar = (pdf, titulo) => {
    const link = document.createElement('a')
    link.href = pdf
    link.download = `${titulo}.pdf`
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
  
  const handleCancelar = () => {
    setFormData({ titulo: '', descricao: '', categoria: 'ranking', data: '', pdf: null })
    setEditando(null)
    setFormularioAberto(false)
  }
  
  const formatarData = (data) => {
    return new Date(data).toLocaleDateString('pt-BR')
  }
  
  const getCategoriaCorClasse = (categoria) => {
    return categoria === 'ranking' 
      ? 'bg-blue-100 text-blue-800 border-blue-300' 
      : 'bg-green-100 text-green-800 border-green-300'
  }
  
  return (
    <AdminLayout titulo="Gerenciar Estatísticas" pagina_ativa="estatisticas">
      <div className="space-y-6">
        {/* Mensagens */}
        {mensagem.texto && (
          <div className={`p-4 rounded-lg border-l-4 ${
            mensagem.tipo === 'success'
              ? 'bg-green-50 border-green-500 text-green-700'
              : 'bg-red-50 border-red-500 text-red-700'
          }`}>
            <p className="font-semibold">{mensagem.tipo === 'success' ? '✓' : '✗'} {mensagem.texto}</p>
          </div>
        )}
        
        {/* Botão Novo Documento */}
        {!formularioAberto && (
          <button
            onClick={() => setFormularioAberto(true)}
            className="flex items-center bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            <Plus size={20} className="mr-2" />
            Novo Documento
          </button>
        )}
        
        {/* Formulário */}
        {formularioAberto && (
          <div className="bg-white rounded-lg shadow-md p-6 border-2 border-blue-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">
                {editando ? 'Editar Documento' : 'Novo Documento'}
              </h3>
              <button
                onClick={handleCancelar}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Título */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Título *</label>
                  <input
                    type="text"
                    value={formData.titulo}
                    onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    placeholder="Ex: Ranking 2024"
                    required
                  />
                </div>
                
                {/* Categoria */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Categoria *</label>
                  <select
                    value={formData.categoria}
                    onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    required
                  >
                    <option value="ranking">Ranking</option>
                    <option value="resultado">Resultado</option>
                  </select>
                </div>
              </div>
              
              {/* Descrição */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Descrição *</label>
                <textarea
                  value={formData.descricao}
                  onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                  rows="3"
                  placeholder="Descrição do documento"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Data */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Data de Publicação *</label>
                  <input
                    type="date"
                    value={formData.data}
                    onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    required
                  />
                </div>
                
                {/* Upload PDF */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {editando ? 'Alterar PDF (opcional)' : 'Arquivo PDF *'}
                  </label>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleFileChange}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    required={!editando}
                  />
                  {formData.pdf && <p className="text-xs text-green-600 mt-1">✓ Arquivo carregado</p>}
                </div>
              </div>
              
              {/* Botões */}
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={carregando}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition disabled:opacity-50"
                >
                  {carregando ? 'Salvando...' : editando ? 'Atualizar' : 'Cadastrar'}
                </button>
                <button
                  type="button"
                  onClick={handleCancelar}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-lg transition"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}
        
        {/* Lista de Documentos */}
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Documentos Cadastrados ({documentos.length})
          </h3>
          
          {documentos.length === 0 ? (
            <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <p className="text-gray-600">Nenhum documento cadastrado ainda.</p>
              <p className="text-sm text-gray-500 mt-2">Clique no botão "Novo Documento" para começar.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {documentos.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:shadow-lg transition"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-lg font-bold text-gray-800">{doc.titulo}</h4>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getCategoriaCorClasse(doc.categoria)}`}>
                          {doc.categoria === 'ranking' ? 'Ranking' : 'Resultado'}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-2">{doc.descricao}</p>
                      <p className="text-sm text-gray-500">
                        📅 Publicado em: <span className="font-semibold">{formatarData(doc.data)}</span>
                      </p>
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleBaixar(doc.pdf, doc.titulo)}
                        className="flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-3 rounded-lg transition"
                        title="Baixar PDF"
                      >
                        <Download size={18} />
                      </button>
                      <button
                        onClick={() => handleEditar(doc)}
                        className="flex items-center bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-2 px-3 rounded-lg transition"
                        title="Editar"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleExcluir(doc.id)}
                        className="flex items-center bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-3 rounded-lg transition"
                        title="Excluir"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}
