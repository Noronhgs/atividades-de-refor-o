class Cachorro {
    constructor(nome, raca) {
      this.nome = nome;
      this.raca = raca;
    }
  
    latir() {
    console.log(`Au au! Eu sou o ${this.nome}, da raça ${this.raca}.`);
    }
  }

  module.exports = Cachorro

  let cachorro1 = new Cachorro("poliana", "Caramelo");
  let cachorro2 = new Cachorro("kauã", "Golden");
  let cachorro3 = new Cachorro("katia", "Pincher");
  
  cachorro1.latir();
  cachorro2.latir();
  cachorro3.latir();