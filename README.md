# 📋 Sistema de Cadastro de Clientes (API)

> Integração em tempo real usando Fetch API e Banco de Dados CrudCrud.

---

## 📌 Sobre o Projeto

Este é um sistema web de **CRUD completo** para cadastro de clientes, desenvolvido com HTML, CSS e JavaScript puro (Vanilla JS). A aplicação consome uma API REST externa (CrudCrud) para persistir os dados na nuvem, sem necessidade de backend próprio.

---

## ✨ Funcionalidades

- ✅ **Listar clientes** — carrega automaticamente todos os registros da nuvem ao abrir a página (HTTP GET)
- ✅ **Cadastrar cliente** — salva nome e e-mail corporativo na API remota (HTTP POST)
- ✅ **Excluir cliente** — remove um registro permanentemente da nuvem por ID (HTTP DELETE)
- ✅ **Feedback visual** — mensagens de carregamento, erro e estado vazio na tabela

---

## 🗂️ Estrutura de Arquivos

```
SISTEMA-DE-CADASTRO---API/
├── index.html      # Estrutura da interface (formulário + tabela)
├── scripts.js      # Lógica da aplicação e integração com a API
└── styles.css      # Estilização completa da interface
```

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura semântica da página |
| CSS3 | Estilização responsiva e componentes visuais |
| JavaScript (ES6+) | Lógica, manipulação do DOM e requisições assíncronas |
| Fetch API | Comunicação HTTP com a API REST |
| CrudCrud | Backend-as-a-Service para persistência de dados |

---

## 🚀 Como Executar

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/SISTEMA-DE-CADASTRO---API.git
   cd SISTEMA-DE-CADASTRO---API
   ```

2. **Configure sua API:**
   - Acesse [crudcrud.com](https://crudcrud.com) e copie o seu endpoint exclusivo
   - Em `scripts.js`, substitua a URL nas constantes e nas funções `listarClientes` e `excluirCliente`:
     ```js
     const API_URL = "https://crudcrud.com/api/SEU_ID_AQUI/clientes";
     ```

3. **Abra no navegador:**
   - Abra o arquivo `index.html` diretamente no navegador, ou
   - Use a extensão **Live Server** no VS Code para visualização com hot-reload

---

## 📡 Integração com a API (CrudCrud)

| Operação | Verbo HTTP | Endpoint |
|---|---|---|
| Listar clientes | `GET` | `/clientes` |
| Cadastrar cliente | `POST` | `/clientes` |
| Excluir cliente | `DELETE` | `/clientes/:id` |

> **Atenção:** O CrudCrud gera IDs automáticos com o campo `_id`. Cada conta gratuita possui um limite de requisições. Quando o endpoint expirar, gere um novo em [crudcrud.com](https://crudcrud.com) e atualize a URL no `scripts.js`.

---

## 📐 Arquitetura do Código (`scripts.js`)

```
scripts.js
├── listarClientes()       → GET: busca e renderiza todos os clientes na tabela
├── formCliente (submit)   → POST: captura o formulário e salva novo cliente
└── window.excluirCliente()→ DELETE: remove cliente por _id com confirmação
```

O ciclo de vida da aplicação segue o padrão:

```
window.onload → listarClientes() → renderiza tabela
     ↓
  [Submit form] → POST → listarClientes() → atualiza tabela
     ↓
  [Clique Excluir] → confirm() → DELETE → listarClientes() → atualiza tabela
```

---

## 🎨 Layout

- Design limpo e responsivo com paleta em tons de azul
- Formulário flexível com inputs para **Nome** e **E-mail Corporativo**
- Tabela responsiva com hover nas linhas e botão de exclusão destacado em vermelho
- Mensagens de status (carregando, erro, sem registros) exibidas inline na tabela

---

## ⚠️ Possíveis Erros

| Erro | Causa Provável | Solução |
|---|---|---|
| "Falha ao carregar dados" | ID da API expirado ou incorreto | Gere um novo endpoint em crudcrud.com |
| "Não foi possível salvar o cliente" | Limite de requisições atingido | Verifique o console (F12) e renove o endpoint |
| Tabela não carrega | Erro de rede ou CORS | Verifique a conexão e o console do navegador |

---

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais.
