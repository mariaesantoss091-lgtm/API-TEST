const piadaElemento = document.getElementById('piada');
const botao = document.getElementById('botao');

function carregarPiada() {
fetch('https://official-joke-api.appspot.com/random_joke')
    .then(response => response.json())//converte a resposta para JSON
    .then(dados => {
        piadaElemento.textContent = `${dados.setup} ${dados.punchline}`;
    })
    .catch(() => {
        piadaElemento.textContent = 'Ops! Não consegui carregar a piada.';
    });
}
botao.addEventListener('click',carregarPiada);
// Mostrar uma piada ao abrir o site
carregarPiada();