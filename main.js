// Seleciona todos os botões de adicionar ao carrinho
const botoes = document.querySelectorAll('.btn-carrinho').forEach(button => {
    button.addEventListener('click', function() {
        const produto = this.parentElement.querySelector('h3').innerText;
        alert(`${produto} foi selecionado para sua coleção.`);
        
        this.innerText = "Adicionado";
        this.style.opacity = "0.5";
        });
    });

botoes.forEach((botao, index) => {
    botao.addEventListener('click', () => {
        // Pega o nome do produto baseado no título dentro do card
        const nomeProduto = botao.parentElement.querySelector('h3').innerText;
        
        // Simulação de adição
        alert(`${nomeProduto} foi adicionado ao seu carrinho!`);
        
        // Efeito visual simples no botão
        botao.innerText = "✓ Adicionado";
        botao.style.backgroundColor = "#2c3e50";
        
        setTimeout(() => {
            botao.innerText = "Adicionar ao carrinho";
            botao.style.backgroundColor = "#27ae60";
        }, 2000);
    });
});