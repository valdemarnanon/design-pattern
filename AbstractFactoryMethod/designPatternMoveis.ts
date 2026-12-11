type Tipo = "Moderno" | "Rustica"

interface Sentar {
  sentar(): void
}

interface Deitar {
  deitar(): void
}

class Cadeira implements Sentar {
  constructor(private readonly tipo: Tipo) {}

  sentar(): void {
    console.log("Sentou-se ná cadeira " + this.tipo)
  }
}

class Sofa implements Sentar, Deitar {
  constructor(private readonly tipo: Tipo) {}

  sentar(): void {
    console.log("Sentou-se no sofá " + this.tipo)
  }
  deitar(): void {
    console.log("Deitou-se no sofá " + this.tipo)
  }
}

class Cama implements Deitar {
  constructor(private readonly tipo: Tipo) {}

  deitar(): void {
    console.log("Deitou-se ná cama " + this.tipo)
  }
}

abstract class FabricaMoveis {
  abstract criarCadeira(): Cadeira
  abstract criarSofa(): Sofa
  abstract criarCama(): Cama

  cadeira(): void {
    const criarCadeira = this.criarCadeira()
    criarCadeira.sentar()
  }

  sofa(): void {
    const criarSofa = this.criarSofa()
    criarSofa.deitar()
  }

  cama(): void {
    const criarCama = this.criarCama()
    criarCama.deitar()
  }
}

class ServicoModerno extends FabricaMoveis {
  criarCadeira(): Cadeira {
    console.log()
    return new Cadeira("Moderno")
  }
  criarSofa(): Sofa {
    return new Sofa("Moderno")
  }
  criarCama(): Cama {
    return new Cama("Moderno")
  }
}

class ServicoRustico extends FabricaMoveis {
  criarCadeira(): Cadeira {
    console.log()
    return new Cadeira("Rustica")
  }
  criarSofa(): Sofa {
    return new Sofa("Rustica")
  }
  criarCama(): Cama {
    return new Cama("Rustica")
  }
}

const cadeiraModerna = new ServicoModerno().criarCadeira()
const sofaModerna = new ServicoModerno().criarSofa()
const camaModerna = new ServicoModerno().criarCama()
cadeiraModerna.sentar()
sofaModerna.sentar()
camaModerna.deitar()

const cadeiraRustica = new ServicoRustico().criarCadeira()
const sofaRustica = new ServicoRustico().criarSofa()
const camaRustica = new ServicoRustico().criarCama()
cadeiraRustica.sentar()
sofaRustica.sentar()
camaRustica.deitar()
