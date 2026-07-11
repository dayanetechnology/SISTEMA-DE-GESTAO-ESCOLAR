// =========================================
// SISTEMA DE GESTÃO ESCOLAR SENAI
// =========================================

// Vetor de alunos
let alunos = [];

// Contadores
let totalAlunos = 0;
let aprovados = 0;
let reprovados = 0;

// =========================================
// CADASTRAR ALUNO
// =========================================

document.getElementById("btnCadastrar").addEventListener("click", cadastrarAluno);

function cadastrarAluno() {

    const nome = document.getElementById("nome").value.trim();
    const matricula = document.getElementById("matricula").value.trim();
    const turma = document.getElementById("turma").value;

    if (nome === "" || matricula === "") {
        alert("Preencha Nome e Matrícula.");
        return;
    }

    if (alunos.some(a => a.matricula === matricula)) {
        alert("Esta matrícula já está cadastrada.");
        return;
    }

    const aluno = {
        nome,
        matricula,
        turma,
        html: 0,
        css: 0,
        javascript: 0,
        banco: 0,
        media: 0,
        situacao: "-"
    };

    alunos.push(aluno);

    atualizarTabela();
    atualizarSelect();

    totalAlunos = alunos.length;
    document.getElementById("totalAlunos").textContent = totalAlunos;

    document.getElementById("formAluno").reset();

    alert("Aluno cadastrado com sucesso!");
}

// =========================================
// SALVAR NOTAS
// =========================================

document.getElementById("btnSalvarNotas").addEventListener("click", salvarNotas);

function salvarNotas() {

    const matricula = document.getElementById("alunoSelecionado").value;

    const html = Number(document.getElementById("notaHtml").value);
    const css = Number(document.getElementById("notaCss").value);
    const javascript = Number(document.getElementById("notaJavascript").value);
    const banco = Number(document.getElementById("notaBanco").value);

    const aluno = alunos.find(a => a.matricula === matricula);

    if (!aluno) {
        alert("Selecione um aluno.");
        return;
    }

    aluno.html = html;
    aluno.css = css;
    aluno.javascript = javascript;
    aluno.banco = banco;

    aluno.media = Number(((html + css + javascript + banco) / 4).toFixed(1));

    aluno.situacao = aluno.media >= 7 ? "APROVADO" : "REPROVADO";

    atualizarTabela();
    atualizarContadores();

    alert("Notas salvas com sucesso!");
}

// =========================================
// ATUALIZAR TABELAS
// =========================================

function atualizarTabela() {

    document.getElementById("turmaA").innerHTML = "";
    document.getElementById("turmaB").innerHTML = "";
    document.getElementById("turmaC").innerHTML = "";
    document.getElementById("turmaD").innerHTML = "";

    alunos.forEach(aluno => {

        let tabela;

        switch (aluno.turma) {
            case "Turma A":
                tabela = document.getElementById("turmaA");
                break;

            case "Turma B":
                tabela = document.getElementById("turmaB");
                break;

            case "Turma C":
                tabela = document.getElementById("turmaC");
                break;

            case "Turma D":
                tabela = document.getElementById("turmaD");
                break;
        }

        const linha = tabela.insertRow();

        linha.insertCell(0).textContent = aluno.nome;
        linha.insertCell(1).textContent = aluno.matricula;
        linha.insertCell(2).textContent = aluno.html;
        linha.insertCell(3).textContent = aluno.css;
        linha.insertCell(4).textContent = aluno.javascript;
        linha.insertCell(5).textContent = aluno.banco;
        linha.insertCell(6).textContent = aluno.media;

        const situacao = linha.insertCell(7);
        situacao.textContent = aluno.situacao;

        if (aluno.situacao === "APROVADO") {
            situacao.style.color = "blue";
            situacao.style.fontWeight = "bold";
        } else if (aluno.situacao === "REPROVADO") {
            situacao.style.color = "red";
            situacao.style.fontWeight = "bold";
        }

        linha.insertCell(8).innerHTML = `
            <button onclick="editarAluno('${aluno.matricula}')">✏️</button>
            <button onclick="excluirAluno('${aluno.matricula}')">🗑️</button>
        `;
    });

}

// =========================================
// ATUALIZAR SELECT
// =========================================

function atualizarSelect() {

    const select = document.getElementById("alunoSelecionado");

    select.innerHTML = '<option value="">Selecione um aluno</option>';

    alunos.forEach(aluno => {

        const option = document.createElement("option");

        option.value = aluno.matricula;
        option.textContent = aluno.nome;

        select.appendChild(option);

    });

}

// =========================================
// CONTADORES
// =========================================

function atualizarContadores() {

    aprovados = alunos.filter(a => a.situacao === "APROVADO").length;
    reprovados = alunos.filter(a => a.situacao === "REPROVADO").length;

    document.getElementById("aprovados").textContent = aprovados;
    document.getElementById("reprovados").textContent = reprovados;
    document.getElementById("totalAlunos").textContent = alunos.length;

}

// =========================================
// EDITAR ALUNO
// =========================================

function editarAluno(matricula) {

    const aluno = alunos.find(a => a.matricula === matricula);

    if (!aluno) return;

    document.getElementById("alunoSelecionado").value = aluno.matricula;
    document.getElementById("notaHtml").value = aluno.html;
    document.getElementById("notaCss").value = aluno.css;
    document.getElementById("notaJavascript").value = aluno.javascript;
    document.getElementById("notaBanco").value = aluno.banco;

}

// =========================================
// EXCLUIR ALUNO
// =========================================

function excluirAluno(matricula) {

    if (!confirm("Deseja excluir este aluno?")) return;

    alunos = alunos.filter(a => a.matricula !== matricula);

    atualizarTabela();
    atualizarSelect();
    atualizarContadores();

}
