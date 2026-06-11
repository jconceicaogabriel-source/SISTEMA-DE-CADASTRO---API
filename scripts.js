const API_URL = "https://crudcrud.com/api/6a2ae79bee62c203e8572822/clientes";
// Referências do DOM
const formCliente = document.getElementById("formCliente");
const tabelaCorpo = document.getElementById("tabelaClientesCorpo");

/*REQUISITO: Listar Clientes (Verbo HTTP: GET)
 *Busca a coleção de dados no servidor remoto e renderiza dinamicamente na tabela*/
async function listarClientes() {
    try {
        const resposta = await fetch("https://crudcrud.com/api/211c50d225c24060b498de2774467fe8/clientes");
        
        if (!resposta.ok) {
            throw new Error("Erro de comunicação com a API ao buscar registros.");
        }

        const clientes = await resposta.json();
        
        // Limpa a tabela antes de preencher
        tabelaCorpo.innerHTML = "";

        if (clientes.length === 0) {
            tabelaCorpo.innerHTML = `
                <tr>
                    <td colspan="3" class="status-carregando">Nenhum cliente cadastrado na nuvem até o momento.</td>
                </tr>
            `;
            return;
        }
        // Loop para construir as linhas da tabela
        clientes.forEach(cliente => {
            const linha = document.createElement("tr");
            // O CrudCrud gera o ID automaticamente com o nome de propriedade "_id"
            linha.innerHTML = `
                <td>${cliente.nome}</td>
                <td>${cliente.email}</td>
                <td class="txt-centro">
                    <button class="btn-excluir" onclick="excluirCliente('${cliente._id}')">Excluir</button>
                </td>
            `;
            tabelaCorpo.appendChild(linha);
        });
    } catch (erro) {
        console.error("Erro na requisição GET:", erro);
        tabelaCorpo.innerHTML = `
            <tr>
                <td colspan="3" class="status-carregando" style="color: #e53e3e;">
                    ❌ Falha ao carregar dados. Verifique se o ID da API no arquivo script está correto ou se expirou.
                </td>
            </tr>
        `;
    }
}
/*REQUISITO: Cadastrar Cliente (Verbo HTTP: POST)
 *Captura os dados do formulário e faz o envio do objeto JSON para salvar na nuvem*/
formCliente.addEventListener("submit", async function(event) {
    event.preventDefault(); // Impede o recarregamento automático da página
    const nomeInput = document.getElementById("nome").value;
    const emailInput = document.getElementById("email").value;
    const novoCliente = {
        nome: nomeInput,
        email: emailInput
    };
    try {
        const resposta = await fetch ("https://crudcrud.com/api/211c50d225c24060b498de2774467fe8/clientes" , {
            method: "POST",
            headers: {
                "Content-Type": "application/json" // Avisa a API que estamos mandando um JSON estruturado
            },
            body: JSON.stringify(novoCliente) // Transforma o objeto JS em string de texto para trafegar na rede
        });
        if (!resposta.ok) {
            throw new Error("Erro ao salvar o cliente no servidor remoto.");
        }
        // Reseta o formulário e recarrega a tabela em tempo real com o novo dado vindo do servidor
        formCliente.reset();
        listarClientes();
        document.getElementById("nome").focus();
    } catch (erro) {
        console.error("Erro na requisição POST:", erro);
        alert("Não foi possível salvar o cliente. Veja os detalhes no Console (F12).");
    }
});
/* REQUISITO OPCIONAL DE VALORIZAÇÃO: Excluir Cliente (Verbo HTTP: DELETE)
 * Passa o identificador exclusivo (_id) na URL para remover o registro correspondente da nuvem*/
window.excluirCliente = async function(id) {
    // Confirmação simples de segurança para evitar cliques acidentais
    if (!confirm("Tem certeza que deseja remover este cliente permanentemente da nuvem?")) {
        return;
    }
    try {
        // Na arquitetura REST, passamos o ID do recurso direto na rota (/clientes/id_do_cliente)
        const resposta = await fetch(`${"https://crudcrud.com/api/211c50d225c24060b498de2774467fe8/clientes"}/${id}`, {
            method: "DELETE"
        });
        if (!resposta.ok) {
            throw new Error("Erro ao tentar remover registro na API.");
        }
        // Atualiza a listagem na tela após remover com sucesso do banco
        listarClientes();
    } catch (erro) {
        console.error("Erro na requisição DELETE:", erro);
        alert("Falha ao excluir o registro. Tente novamente.");
    }
};
// Executa a listagem assim que a estrutura do DOM estiver pronta na tela
window.onload = listarClientes;