// Serviço para gerenciar documentos usando localStorage
const STORAGE_KEY = 'boxe_documentos'

// Inicializar dados padrão
const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]))
  }
}

// Obter todos os documentos
export const obterDocumentos = () => {
  initializeStorage()
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
}

// Obter documentos por categoria
export const obterDocumentosPorCategoria = (categoria) => {
  const documentos = obterDocumentos()
  return documentos.filter(doc => doc.categoria === categoria)
}

// Adicionar novo documento
export const adicionarDocumento = (documento) => {
  initializeStorage()
  const documentos = obterDocumentos()
  
  // Validação básica
  if (!documento.titulo || !documento.descricao || !documento.categoria || !documento.data || !documento.pdf) {
    throw new Error('Todos os campos são obrigatórios')
  }
  
  if (!documento.pdf.includes('data:application/pdf')) {
    throw new Error('Apenas arquivos PDF são aceitos')
  }
  
  const novoDocumento = {
    id: Date.now(),
    ...documento,
    dataCriacao: new Date().toISOString(),
  }
  
  documentos.push(novoDocumento)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(documentos))
  
  return novoDocumento
}

// Editar documento
export const editarDocumento = (id, dadosAtualizados) => {
  initializeStorage()
  const documentos = obterDocumentos()
  const index = documentos.findIndex(doc => doc.id === id)
  
  if (index === -1) {
    throw new Error('Documento não encontrado')
  }
  
  // Validação básica
  if (!dadosAtualizados.titulo || !dadosAtualizados.descricao || !dadosAtualizados.categoria || !dadosAtualizados.data) {
    throw new Error('Todos os campos são obrigatórios')
  }
  
  // Manter PDF original se não for alterado
  const documentoAtualizado = {
    ...documentos[index],
    titulo: dadosAtualizados.titulo,
    descricao: dadosAtualizados.descricao,
    categoria: dadosAtualizados.categoria,
    data: dadosAtualizados.data,
    // Se um novo PDF foi enviado, usar; senão, manter o antigo
    pdf: dadosAtualizados.pdf || documentos[index].pdf,
    dataAtualizacao: new Date().toISOString(),
  }
  
  if (dadosAtualizados.pdf && !dadosAtualizados.pdf.includes('data:application/pdf')) {
    throw new Error('Apenas arquivos PDF são aceitos')
  }
  
  documentos[index] = documentoAtualizado
  localStorage.setItem(STORAGE_KEY, JSON.stringify(documentos))
  
  return documentoAtualizado
}

// Excluir documento
export const excluirDocumento = (id) => {
  initializeStorage()
  const documentos = obterDocumentos()
  const documentosFiltrados = documentos.filter(doc => doc.id !== id)
  
  if (documentosFiltrados.length === documentos.length) {
    throw new Error('Documento não encontrado')
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(documentosFiltrados))
  return true
}

// Obter documento por ID
export const obterDocumentoPorId = (id) => {
  const documentos = obterDocumentos()
  return documentos.find(doc => doc.id === id)
}

// Conversão de File para Base64
export const arquivoParaBase64 = (arquivo) => {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader()
    leitor.onload = () => resolve(leitor.result)
    leitor.onerror = reject
    leitor.readAsDataURL(arquivo)
  })
}

// Contar documentos por categoria
export const contarDocumentos = () => {
  const documentos = obterDocumentos()
  return {
    total: documentos.length,
    rankings: documentos.filter(d => d.categoria === 'ranking').length,
    resultados: documentos.filter(d => d.categoria === 'resultado').length,
  }
}
