export {};

let urlCracha: string = "https://localhost:7196/api/basico-api/gerar-cracha/";

const divGCSucesso = document.getElementById("areaSucesso") as HTMLDivElement;
const spanGCSucesso = document.getElementById("sucesso") as HTMLSpanElement;

const divGCErro = document.getElementById("areaErro") as HTMLDivElement;
const spanGCErro = document.getElementById("erro") as HTMLSpanElement;

const btnGerar = document.getElementById("btnGerar") as HTMLButtonElement;

// função para chamar a API de crachá
function gerarCracha(): void {
    const nome = document.getElementById("txtNome") as HTMLInputElement;
    const cargo = document.getElementById("txtCargo") as HTMLInputElement;
    
    if (!nome.value || !cargo.value) {
        spanGCErro.textContent = "Erro: Preencha todos os campos.";
        divGCErro.classList.remove("d-none");
        divGCSucesso.classList.add("d-none"); // Hide success if showing error
        return;
    }

    // Limpar mensagens anteriores
    divGCErro.classList.add("d-none");
    divGCSucesso.classList.add("d-none");  

    // Montar url
    let urlFinal = urlCracha + `${nome.value}/${cargo.value}`;

     // Faz a chamada e encadeia as ações
    fetch(urlFinal)
        .then(resposta => {
            if (!resposta.ok) {
                throw new Error("Erro na requisição");
            }
            return resposta.text(); // Retorna uma nova Promise com o texto
        })
        .then(texto => {
            const txtResultado = document.getElementById("txtResultado") as HTMLInputElement;
            txtResultado.value = texto;

            // Este bloco só executa se o .text() for resolvido
            spanGCSucesso.textContent = texto;
            divGCSucesso.classList.remove("d-none");
        })
        .catch(erro => {
            // Este bloco captura erros do fetch ou de qualquer .then anterior
            spanGCErro.textContent = "Erro: Não foi possível conectar à API.";
            divGCErro.classList.remove("d-none");
            console.error(erro);
        });
}

btnGerar.addEventListener("click", gerarCracha);