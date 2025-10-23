//atividade 1
const Pessoa = require("./pessoa.js");

let pessoa = new Pessoa ("João", 16);
let pessoa1 = new Pessoa ("José", 17);



//atividade 2
const CalculadoraSimples = require("./calculadora.js");

const calculadora = new CalculadoraSimples();

calculadora.somar(5, 3);
calculadora.subtrair(5, 3);
calculadora.dividir(5, 0);
calculadora.multiplicar(5, 3);



//atividade 3
const Cachorro = require ("./cachorro.js")

let cachorro1 = new Cachorro("Kiara", "Caramelo");
let cachorro2 = new Cachorro("tasha", "Golden");
let cachorro3 = new Cachorro("Sindel", "Pincher");

cachorro1.latir();
cachorro2.latir();
cachorro3.latir();



//atividade 4
const Carro = require('./carro');

const meuCarro = new Carro('ferrari ', 20);

meuCarro.mostrarVelocidadeAtual();
meuCarro.acelerar();
meuCarro.frear();
meuCarro.frear();
meuCarro.frear();



//atividade 5
const Produto = require('./produto');

const meuProduto = new Produto('geladeira', 2500, 10);
meuProduto.mostrarEstoque();
meuProduto.comprar(3);
meuProduto.repor(5);
meuProduto.mostrarEstoque();