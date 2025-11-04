let pessoaerick = {
  nome = "erick",
  idade = 13,
  profissao = "programador"

  falar: function(){
    console.log(`ola meu nome é ${this.nome}`);
  }
}
pessoaerick.falar();

class pessoa{
  constructor(nome,idade,profissao){
    this.nome = nome;
    this.idade = idade;
    this.profissao = profissao;
  }
  falar(){
    console.log(`oi meu nome e ${this.nome}`); 
  }
}

let erick = new pessoa("erick",13,"programador")