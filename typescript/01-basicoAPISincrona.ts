export {};

const urlApi = "https://localhost:7196/api/BasicoAPI/Saudacao";

// Pegar elementos do HTML
const botao = document.getElementById('btnChamar') as HTMLButtonElement;

// Área sucesso
const divSucesso = document.getElementById('areaSucesso') as HTMLDivElement;
const spanSucesso = document.getElementById('sucesso') as HTMLSpanElement;

// Área erro
const divErro = document.getElementById('areaErro') as HTMLDivElement;
const spanErro = document.getElementById('erro') as HTMLSpanElement;

// Adicionar evento de clique ao botão
botao.addEventListener('click', chamarApi);

// Função para chamar a API
function chamarApi(): void {
    divSucesso.classList.add('d-none');
    divErro.classList.add('d-none');

    // Fazer a chamada e ancadeia as ações
    fetch(urlApi)
        .then(resposta => {
            if (!resposta.ok) {
                throw new Error('Erro na requisição');
            }
            return resposta.text()
        })
        .then(texto => {
            // Esse bloco executa se a requisição for bem sucedida
            spanSucesso.textContent = texto;
            divSucesso.classList.remove('d-none');
        })
        .catch(erro => {
            // Esse bloco executa se a requisição falhar
            spanErro.textContent = 'Erro: Não foi possível conectar a API';
            divErro.classList.remove('d-none');
            console.error(erro);
        });
}
