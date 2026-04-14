"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const urlApi = "https://localhost:7196/api/BasicoAPI/Saudacao";
// Pegar elementos do HTML
const botao = document.getElementById('btnChamar');
// Área sucesso
const divSucesso = document.getElementById('areaSucesso');
const spanSucesso = document.getElementById('sucesso');
// Área erro
const divErro = document.getElementById('areaErro');
const spanErro = document.getElementById('erro');
// Adicionar evento de clique ao botão
botao.addEventListener('click', chamarApi);
// Função para chamar a API
function chamarApi() {
    divSucesso.classList.add('d-none');
    divErro.classList.add('d-none');
    // Fazer a chamada e ancadeia as ações
    fetch(urlApi)
        .then(resposta => {
        if (!resposta.ok) {
            throw new Error('Erro na requisição');
        }
        return resposta.text();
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
