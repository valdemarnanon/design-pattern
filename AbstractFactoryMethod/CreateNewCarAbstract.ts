interface IBanco {
  banco(): void
}
interface IVolante {
  volante(): void
}
interface IRodas {
  rodas(): void
}

function tipo (msg: string): string {
  return msg
    .split(' ')
    .map(p => p.charAt(0).toUpperCase() + p.slice(1))
    .join(' ')
}

class Banco implements IBanco {
  constructor (private readonly tipo: string) {}

  banco (): void {
    console.log('Banco, material usado: ' + tipo(this.tipo))
  }
}
class Volante implements IVolante {
  constructor (private readonly tipo: string) {}

  volante (): void {
    console.log('Volante, material usado: ' + tipo(this.tipo))
  }
}
class Rodas implements IRodas {
  constructor (private readonly tipo: string) {}

  rodas (): void {
    console.log('Rodas, material usado: ' + tipo(this.tipo))
  }
}

abstract class FabricaAutomovel {
  abstract criarBanco(): IBanco
  abstract criarVolante(): IVolante
  abstract criarRodas(): IRodas
}

class Economico extends FabricaAutomovel {
  criarBanco (): Banco {
    return new Banco('tecido')
  }
  criarVolante (): Volante {
    return new Volante('padrão')
  }
  criarRodas (): Rodas {
    return new Rodas('aço')
  }
}

class Esportivo extends FabricaAutomovel {
  criarBanco (): Banco {
    return new Banco('concha')
  }
  criarVolante (): Volante {
    return new Volante('competição')
  }
  criarRodas (): Rodas {
    return new Rodas('esportivas')
  }
}

class Luxo extends FabricaAutomovel {
  criarBanco (): Banco {
    return new Banco('couro')
  }
  criarVolante (): Volante {
    return new Volante('premium')
  }
  criarRodas (): Rodas {
    return new Rodas('cromadas')
  }
}

const economico = new Economico()
const esportivo = new Esportivo()
const luxo = new Luxo()

const banco = economico.criarBanco()
const volante = esportivo.criarVolante()
const rodas = luxo.criarRodas()

banco.banco()
volante.volante()
rodas.rodas()
