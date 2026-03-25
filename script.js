const produtos = [
    { id: 1, nome: "Notebook", preco: 3500 },
    { id: 2, nome: "Mouse", preco: 150 },
    { id: 3, nome: "Teclado", preco: 200 },
    { id: 4, nome: "Monitor", preco: 1200 }
];

const produtosCaros = produtos.filter(produto => produto.preco > 500);
const mouse = produtos.find(produto => produto.nome === "Mouse");
const nomesProdutos = produtos.map(produto => produto.nome);
const totalPreco = produtos.reduce((total, produto) => total + produto.preco, 0);


console.log(produtosCaros);
console.log(mouse);
console.log(nomesProdutos);
console.log(totalPreco);

//basico

// 1. Lista numerada
const nomes = ["Ana", "Carlos", "Julia", "Juliana", "Niki"];

nomes.forEach((nome, index) => {
    console.log(`${index} - ${nome}`);
});

// 2. Exibir posições
const cores = ["Azul", "Vermelho", "Verde", "Amarelo"];

cores.forEach((cor, index) => {
    console.log(`A cor ${cor} está na posição ${index}`);
});

// 3. Primeiro e último
const valores = [10, 20, 30, 40, 50];

console.log("Primeiro:", valores[0]);
console.log("Último:", valores[valores.length - 1]);


// 4. Contagem de itens
const frutas = ["Maçã", "Banana", "Uva", "Laranja"];

console.log("Quantidade de frutas:", frutas.length);


//intermediario
// 1. Filtrar por posição (índice par)
const numeros = [10, 20, 30, 40, 50, 60];

const pares = numeros.filter((num, index) => index % 2 === 0);

console.log(pares);

// 2. Mostrar produtos depois da posição 2
const produtos2 = ["Notebook", "Mouse", "Teclado", "Monitor", "Impressora"];

const depoisDaPosicao2 = produtos.filter((produto, index) => index > 2);

console.log(depoisDaPosicao2);

//avançado
// 5. Marcar itens
const tarefas = ["Estudar", "Fazer exercícios", "Ler livro", "Treinar código"];

tarefas.forEach((tarefa) => {
    console.log(`[ ] ${tarefa}`);
});


//Desafio
// Sistema de escolha

const opcoes = ["Azul", "Vermelho", "Verde", "Amarelo"];
opcoes.forEach((opcao, index) => {
    console.log(`${index} - ${opcao}`);
});
const escolha = Number(prompt("Digite o número da opção:"));
if (escolha >= 0 && escolha < opcoes.length) {
    console.log("Você escolheu:", opcoes[escolha]);
} else {
    console.log("Opção inválida!");
}