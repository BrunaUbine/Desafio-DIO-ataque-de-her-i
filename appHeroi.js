const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 1️⃣ Definição da classe Heroi
class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque;

    if (this.tipo === 'mago') {
      ataque = 'magia';
    } else if (this.tipo === 'guerreiro') {
      ataque = 'espada';
    } else if (this.tipo === 'monge') {
      ataque = 'artes marciais';
    } else if (this.tipo === 'ninja') {
      ataque = 'shuriken';
    } else {
      ataque = 'ataque básico';
    }

    console.log(
      `O herói ${this.nome} de ${this.idade} anos do tipo ${this.tipo} atacou usando ${ataque}!`
    );
  }
}

// 2️⃣ Perguntas ao usuário
rl.question('Digite o nome do herói: ', (nome) => {
  rl.question('Digite a idade do herói: ', (idade) => {
    rl.question('Digite o tipo do herói (mago, guerreiro, monge, ninja): ', (tipo) => {
      
      // 3️⃣ Criando o objeto e chamando atacar()
      const heroi = new Heroi(nome, idade, tipo.toLowerCase());
      heroi.atacar();

      rl.close();
    });
  });
});
