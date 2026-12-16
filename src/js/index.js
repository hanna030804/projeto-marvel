const personagens = document.querySelectorAll('.personagem');

personagens.forEach((personagem) => {
    personagem.addEventListener('mouseenter', () => {
        const idSelecionado = personagem.attributes.id.value;
        if(idSelecionado === 'ultron') return;

        const personangemSelecionado = document.querySelector('.selecionado');
        personangemSelecionado.classList.remove('selecionado');

        personagem.classList.add('selecionado');

        const imgemJogador1 = document.getElementById('personagem-jogador-1');
        imgemJogador1.src = `./src/imgs/${idSelecionado}.png`;

        const nomeJogador1 = document.getElementById('nome-jogador-1');
        nomeJogador1.innerHTML = personagem.getAttribute('data-name');
    })
})

