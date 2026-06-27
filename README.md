# 👥 Sistema de Cadastro de Clientes (Fetch API & Nuvem)

## 📝 Descrição do Projeto
Esta aplicação consiste em um sistema de gerenciamento e cadastro de clientes que rompe a barreira do armazenamento local. O projeto conecta-se a um servidor remoto na nuvem para persistir e manipular dados cadastrais em tempo real, simulando um ambiente real de backend (CRUD).

## 🚀 O que o site entrega
* Persistência Externa: Salva o nome e o e-mail corporativo do cliente diretamente em um banco de dados em nuvem.
* Sincronização em Tempo Real: Listagem automática e dinâmica dos dados salvos no servidor assim que a página é carregada.
* Remoção de Registros: Mecanismo integrado para deletar clientes específicos diretamente da base de dados remota através da interface.

## 🛠️ Tecnologias Utilizadas e Justificativa
* HTML5 e CSS3: Estruturação em tabelas corporativas responsivas com feedback visual de carregamento.
* Fetch API (Promises / Async-Await): Componente crucial do projeto. Utilizado para realizar a comunicação assíncrona com a API externa (**CrudCrud**), permitindo enviar e ler dados na rede sem a necessidade de recarregar a página.
* Métodos HTTP (POST, GET, DELETE): Implementados para consolidar o entendimento da arquitetura REST, onde cada verbo cumpre uma função exata de manipulação de recursos no servidor remoto.
