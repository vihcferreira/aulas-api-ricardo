export {};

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