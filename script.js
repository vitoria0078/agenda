let contatos = [];
let editandoIndex = null;

// Referências dos elementos
const inputNome = document.getElementById('nome');
const inputEmail = document.getElementById('email');
const inputTelefone = document.getElementById('telefone');
const inputFiltro = document.getElementById('filtroNome');
const tabelaCorpo = document.getElementById('listaContatos');
const totalSpan = document.getElementById('totalContatos');
const btnSalvar = document.getElementById('btnSalvar');

// Listener para o Filtro (executa enquanto digita)
inputFiltro.addEventListener('input', () => {
    const termo = inputFiltro.value.toLowerCase();
    const filtrados = contatos.filter(c => c.nome.toLowerCase().includes(termo));
    renderizarTabela(filtrados);
});

function salvarContato() {
    const nome = inputNome.value.trim();
    const email = inputEmail.value.trim();
    const telefone = inputTelefone.value.trim();

    if (!nome || !email || !telefone) {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    const contato = { nome, email, telefone };

    if (editandoIndex !== null) {
        // Modo Edição
        contatos[editandoIndex] = contato;
        editandoIndex = null;
        btnSalvar.innerText = "Cadastrar";
        btnSalvar.style.background = "#2ecc71";
    } else {
        // Modo Novo Cadastro
        contatos.push(contato);
    }

    limparCampos();
    renderizarTabela();
}

function renderizarTabela(dados = contatos) {
    tabelaCorpo.innerHTML = "";

    dados.forEach((contato, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${contato.nome}</td>
            <td>${contato.email}</td>
            <td>${contato.telefone}</td>
            <td>
                <button class="btn-edit" onclick="prepararEdicao(${index})">Alterar</button>
                <button class="btn-delete" onclick="excluirContato(${index})">Excluir</button>
            </td>
        `;
        tabelaCorpo.appendChild(tr);
    });

    totalSpan.innerText = contatos.length;
}

function excluirContato(index) {
    if (confirm("Deseja realmente excluir este contato?")) {
        contatos.splice(index, 1);
        renderizarTabela();
    }
}

function prepararEdicao(index) {
    const contato = contatos[index];
    inputNome.value = contato.nome;
    inputEmail.value = contato.email;
    inputTelefone.value = contato.telefone;

    editandoIndex = index;
    btnSalvar.innerText = "Atualizar";
    btnSalvar.style.background = "#f1c40f";
    inputNome.focus();
}

function limparCampos() {
    inputNome.value = "";
    inputEmail.value = "";
    inputTelefone.value = "";
    inputFiltro.value = "";
}