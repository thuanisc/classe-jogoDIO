class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo.toLowerCase(); // normaliza
  }

  // função auxiliar (estrutura de decisão)
  _ataqueDoTipo() {
    switch (this.tipo) {
      case "mago": return "magia";
      case "guerreiro": return "espada";
      case "monge": return "artes marciais";
      case "ninja": return "shuriken";
      default: return "um ataque básico";
    }
  }

  atacar() {
    const ataque = this._ataqueDoTipo();
    // saída exigida
    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

// ------ Demonstração (variáveis + laço de repetição) ------
const herois = [
  new Heroi("Merlin", 150, "mago"),
  new Heroi("Brienne", 32, "guerreiro"),
  new Heroi("Liang", 40, "monge"),
  new Heroi("Hanzo", 27, "ninja"),
];

for (let i = 0; i < herois.length; i++) {
  herois[i].atacar();
}
