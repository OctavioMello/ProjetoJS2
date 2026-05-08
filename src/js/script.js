function trocar(cor){
    document.body.style.background=cor;
}

const produtos = [ 
    {nome: "Teclado gamer", preco:200,emPromocao:true},
    {nome: "Mouse gamer", preco:150,emPromocao:false},
    {nome: "Monitor gamer", preco:200,emPromocao:true},
    {nome: "Mouse Pad", preco:50,emPromocao:false},
];

//Map - Transforma o array em objetos em um único array no html

const container = document.getElementById('lista-produtos');
const mostrarTotal = document.getElementById('resultado-total');

function cardProdutos(lista){
    mostrarTotal.innerText="";
    const htmlProdutos = lista.map(item =>`
        <div class="card">
            <h3>${item.nome}</h3>
            <p>Preço: R$ ${item.preco}</p>
            ${item.emPromocao ? "<span class='tag'>Promoção</span>" : ""}
        </div>
        `).join('');
        container.innerHTML = htmlProdutos;
}

//Filter - cria uma nova lista apenas com o que selecionou

function filtrarPromocoes(){
    const promocionais =produtos.filter(item => item.emPromocao);
    cardProdutos(promocionais);
}

//Reduce - reduz o array a um único valor(soma dos preços)
// `` - crase - chamada de template string significa concatenar

function calcularTotal(){
    const total = produtos.reduce((acumulador, item) =>{
        return acumulador + item.preco;
    },0)

    mostrarTotal.innerHTML = `Valor total é de R$${total}`
}