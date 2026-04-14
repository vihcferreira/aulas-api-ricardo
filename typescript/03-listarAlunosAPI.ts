

let urlAlunos: string = "https://localhost:7196/api/basico-api/listar-alunos/";

interface Aluno {
    matricula: number;
    nome: string;
    nota1: number;
    nota2: number;
}

const divErro = document.getElementById("divErro") as HTMLDivElement;
const spanErro = document.getElementById("spanErro") as HTMLSpanElement;

const divSucesso = document.getElementById("divSucesso") as HTMLDivElement;
const spanSucesso = document.getElementById("spanSucesso") as HTMLSpanElement;

function listarAlunos(): void {
    divErro.classList.add("d-none");
    divSucesso.classList.add("d-none");

    fetch(urlAlunos)
        .then(resposta => {
            if (!resposta.ok) {
                throw new Error("Erro na requisição");
            }
            return resposta.json(); // Retorna uma nova Promise com o json
        })
        .then((alunos: Aluno[]) => {
            // Formatar os dados recebidos
            renderizarTabela(alunos);

            // Este bloco só executa se o .text() for resolvido
            spanSucesso.textContent = "Dados carregados com sucesso!";
            divSucesso.classList.remove("d-none");
        })
        .catch(erro => {
            // Este bloco captura erros do fetch ou de qualquer .then anterior
            spanErro.textContent = "Erro: Não foi possível conectar à API.";
            divErro.classList.remove("d-none");
            console.error(erro);
        });
}

function renderizarTabela(alunos: Aluno[]): void {
    const corpoTabela = document.getElementById("corpo-tabela") as HTMLTableSectionElement;

    corpoTabela.innerHTML = "";

    alunos.forEach(aluno => {
        // Calcular média
        const media = (aluno.nota1 + aluno.nota2) / 2;

        // Cria uma linha na tabela
        const linha = document.createElement("tr");

        // Preenche a linha com os dados do aluno
        linha.innerHTML = `
            <td>${aluno.matricula}</td>
            <td>${aluno.nome}</td>
            <td class="text-center">${aluno.nota1.toFixed(1)}</td>
            <td class="text-center">${aluno.nota2.toFixed(1)}</td>
            <td class="text-center">${media.toFixed(2)}</td>
        `;

        // Adiciona a linha ao corpo da tabela
        corpoTabela.appendChild(linha);
    })
}