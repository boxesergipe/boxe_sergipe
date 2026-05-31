# Painel Administrativo - Guia Completo

## 📁 Arquivos Criados

### Serviços
- `src/services/documentosService.js` - Gerenciamento de documentos com localStorage
- `src/services/autenticacaoService.js` - Serviço de autenticação com senha

### Componentes Admin
- `src/admin/components/ProtectedAdminRoute.jsx` - Componente que protege rotas administrativas
- `src/admin/components/AdminLayout.jsx` - Layout padrão do painel admin com sidebar

### Páginas Admin
- `src/admin/pages/AdminLogin.jsx` - Página de login com senha
- `src/admin/pages/AdminDashboard.jsx` - Dashboard com estatísticas
- `src/admin/pages/AdminEstatisticas.jsx` - Gerenciador de documentos

### Páginas Públicas
- `src/pages/Rankings.jsx` - Página pública de rankings
- `src/pages/Resultados.jsx` - Página pública de resultados

### Configuração
- `.env` - Arquivo com a senha do admin
- `.env.example` - Exemplo de configuração

---

## 📝 Arquivos Alterados

- `src/App.jsx` - Adicionadas todas as rotas de admin e públicas
- `src/pages/Estatisticas.jsx` - Página reformulada com select e cards
- `src/components/Header.jsx` - Adicionado botão "Admin" de acesso rápido

---

## ⚙️ Como Configurar

### 1. Definir a Senha do Admin

Abra o arquivo `.env` na raiz do projeto:

```
VITE_ADMIN_PASSWORD=admin123
```

**Altere `admin123` para uma senha segura de sua escolha.**

### 2. Iniciar o Servidor de Desenvolvimento

```bash
npm run dev
```

O site estará disponível em `http://localhost:5174` (ou a porta que aparecer)

---

## 🔐 Como Acessar o Painel Administrativo

### Opção 1: Pelo Botão no Header
1. Clique no botão **"Admin"** (com ícone de cadeado) no canto superior direito do site
2. Será redirecionado para `/admin/login`

### Opção 2: URL Direta
- Acesse `http://localhost:5174/admin/login`

### Faça Login
1. Digite a senha configurada em `.env`
2. Clique em **"Entrar"**
3. Será redirecionado para o Dashboard

---

## 📊 Dashboard Admin (`/admin/dashboard`)

Exibe:
- **Total de Documentos** cadastrados
- **Total de Rankings** publicados
- **Total de Resultados** publicados
- Botão **"Gerenciar Estatísticas"**

---

## 📄 Gerenciar Estatísticas (`/admin/estatisticas`)

### Cadastrar Novo Documento

1. Clique no botão **"Novo Documento"** (verde)
2. Preencha o formulário:
   - **Título** - Nome do documento
   - **Categoria** - Escolha entre "Ranking" ou "Resultado"
   - **Descrição** - Detalhes do documento
   - **Data de Publicação** - Quando foi publicado
   - **Arquivo PDF** - Selecione o arquivo (apenas PDF aceito)
3. Clique em **"Cadastrar"**

### Visualizar Documentos Cadastrados

- Todos os documentos aparecem em uma lista com:
  - Título e descrição
  - Categoria (badge azul para Ranking, verde para Resultado)
  - Data de publicação
  - Botões de ação

### Baixar PDF

- Clique no botão **azul com ícone de download** para fazer download do PDF

### Editar Documento

1. Clique no botão **amarelo** (ícone de lápis) no documento
2. O formulário abrirá com os dados preenchidos
3. Altere os campos desejados
4. Para alterar o PDF, selecione um novo arquivo
5. Clique em **"Atualizar"**

### Excluir Documento

1. Clique no botão **vermelho** (ícone de lixeira) no documento
2. Confirme a exclusão
3. O documento será removido

---

## 🌐 Páginas Públicas

### `/estatisticas`
- Select para escolher categoria
- Cards clicáveis para Rankings e Resultados

### `/estatisticas/rankings`
- Lista de documentos com categoria "ranking"
- Botão para baixar PDF de cada documento
- Mensagem quando não há documentos

### `/estatisticas/resultados`
- Lista de documentos com categoria "resultado"
- Botão para baixar PDF de cada documento
- Mensagem quando não há documentos

---

## 🔓 Fazer Logout

- No painel administrativo, clique no botão **"Sair"** (canto inferior esquerdo da sidebar)
- Você será redirecionado para `/admin/login`
- A sessão será encerrada

---

## 💾 Armazenamento de Dados

### Onde os Documentos São Salvos?

Todos os documentos e PDFs são salvos no **localStorage do navegador**.

**Localização**: Ferramentas do Navegador → Application/Storage → Local Storage → http://localhost:5174

**Chave**: `boxe_documentos`

### ⚠️ Importante

- Os dados são salvos **apenas no navegador** em que foram criados
- Se limpar o cache/cookies do navegador, os dados serão perdidos
- Se acessar de outro navegador ou dispositivo, os dados não estarão lá
- Os PDFs são convertidos para Base64 e armazenados junto com os dados

---

## 🚀 Migração Futura para Supabase

Para migrar do localStorage para Supabase Storage/Database no futuro:

### Arquivos a Modificar:

1. **`src/services/documentosService.js`**
   - Substituir `localStorage.getItem/setItem` por chamadas de API Supabase
   - Manter nomes das funções iguais para compatibilidade

2. **`src/services/autenticacaoService.js`**
   - Integrar com Supabase Auth
   - Manter função `estaLogado()` compatível

### Estrutura Esperada no Supabase:

**Tabela: `documentos`**
```
- id (UUID, primary key)
- titulo (text)
- descricao (text)
- categoria (text) - "ranking" ou "resultado"
- data (date)
- pdf_url (text) - URL do arquivo no Storage
- data_criacao (timestamp)
- data_atualizacao (timestamp)
```

**Storage: `documentos-pdf`**
- Salvar PDFs em: `/ranking/{id}.pdf` ou `/resultado/{id}.pdf`

---

## 🧪 Testes Rápidos

### Teste 1: Login
1. Vá para `/admin/login`
2. Digite a senha errada → deve mostrar erro
3. Digite a senha correta → deve ir para o dashboard

### Teste 2: Cadastrar Documento
1. Vá para `/admin/estatisticas`
2. Clique em "Novo Documento"
3. Preencha todos os campos
4. Escolha um PDF (teste com um arquivo PDF real)
5. Clique em "Cadastrar"
6. Documento deve aparecer na lista

### Teste 3: Ver Público
1. Vá para `/estatisticas`
2. Escolha "Rankings" no select ou clique no card
3. O documento cadastrado deve aparecer
4. Clique em "Baixar PDF" → download deve funcionar

### Teste 4: Editar
1. No painel admin, clique em editar um documento
2. Altere o título
3. Clique em "Atualizar"
4. Volte à página pública → mudança deve aparecer

### Teste 5: Excluir
1. No painel admin, clique em excluir
2. Confirme
3. Documento desaparece
4. Na página pública também desaparece

---

## 🎨 Cores Utilizadas

- **Azul Principal (#0057B8)**: Header, sidebar, cards de rankings
- **Verde (#009B3A)**: Botões de ação, cards de resultados, botão Admin
- **Amarelo (#FFCC00)**: Botões de destaque, edição
- **Branco (#FFFFFF)**: Fundo principal
- **Cinza Claro (#F5F7FA)**: Áreas secundárias
- **Cinza Escuro (#374151)**: Textos

---

## 📱 Responsividade

Tudo foi construído com Tailwind CSS e é totalmente responsivo:
- ✓ Desktop (1920px+)
- ✓ Tablet (768px - 1024px)
- ✓ Mobile (320px - 767px)

---

## ❓ Perguntas Frequentes

### P: Onde estão meus documentos se eu fechar o navegador?
R: Eles continuam salvos. Os dados no localStorage persistem. Se você acessar novamente, todos estarão lá.

### P: Como faço backup dos documentos?
R: No console do navegador (F12 → Console), execute:
```javascript
copy(localStorage.getItem('boxe_documentos'))
```
E salve o texto em um arquivo.

### P: Posso usar o mesmo login para múltiplos usuários?
R: Sim! A mesma senha funciona para todos. No futuro, com Supabase Auth, você pode ter usuários diferentes.

### P: O que acontece se alguém descobrir a senha?
R: Qualquer um pode entrar no painel e editar/excluir documentos. Para proteger melhor, considere:
- Usar Supabase Auth com 2FA
- Implementar role-based access control
- Adicionar logs de auditoria

---

## 🆘 Solução de Problemas

### Erro: "Senha não configurada no .env"
- Verifique se o arquivo `.env` existe na raiz do projeto
- Confirme que contém: `VITE_ADMIN_PASSWORD=sua_senha`
- Reinicie o servidor (`npm run dev`)

### Erro: "Apenas arquivos PDF são aceitos"
- Certifique-se de que está selecionando um arquivo PDF real
- Não use imagens com extensão .pdf

### Documentos não aparecem na página pública
- Verifique se foram cadastrados no painel admin
- Confirme que a categoria está correta
- Limpe o cache do navegador e recarregue

### Sidebar desapareceu/ficou estranha
- Esse é um comportamento esperado em mobile (sidebar colapsada)
- Use o menu hamburger para acessar as opções

---

## 📚 Dependências Utilizadas

- **React**: Framework principal
- **React Router DOM**: Roteamento
- **Tailwind CSS**: Estilos
- **Lucide React**: Ícones

Todas já estão instaladas no `package.json`.

---

**Desenvolvido em 31 de maio de 2026** ✓
