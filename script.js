let alunos = [];

// evento
document.getElementById("btnCadastrar").addEventListener("click", cadastrarAluno);

function cadastrarAluno() {
    let nome = document.getElementById("nome").value;
    let n1 = document.getElementById("nota1").value;
    let n2 = document.getElementById("nota2").value;

    if (nome === "" || n1 === "" || n2 === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let media = (Number(n1) + Number(n2)) / 2;

    alunos.push({
        nome: nome,
        media: media,
        situacao: media >= 7 ? "Aprovado" : "Reprovado"
    });

    limparCampos();
    atualizarTela();
}


function top5com10(lista) {
    return lista
        .filter(a => a.media === 10) // pega média 10
        .slice(0, 5); // pega no máximo 5
}

function atualizarTela() {
    let lista = document.getElementById("listaAlunos");
    let lista10 = document.getElementById("lista10");

    // lista geral
    let texto = alunos.map(a =>
        a.nome + " | Média: " + a.media + " | " + a.situacao
    ).join("<br>");

    lista.innerHTML = texto;

   
    let top = top5com10(alunos);

    let texto10 = top.map(a =>
        a.nome + " | Média 10"
    ).join("<br>");

    if (texto10 === "") {
        texto10 = "Nenhum aluno com média 10";
    }

    lista10.innerHTML = texto10;
}

function limparCampos() {
    document.getElementById("nome").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
}