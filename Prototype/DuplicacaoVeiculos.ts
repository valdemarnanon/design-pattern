interface Prototype<T> {
  clone(): T
}

interface Acessorios {
  nome: string
  tipo: string
}

class Veiculo implements Prototype<Veiculo> {
  constructor (
    public modelo: string,
    public cor: string,
    public motor: string,
    public acessorios: Acessorios[]
  ) {}

  clone (): Veiculo {
    return new Veiculo(
      this.modelo,
      this.cor,
      this.motor,
      this.acessorios.map(a => ({ ...a }))
    )
  }
}

const acessorios: Acessorios[] = [
  { nome: 'Aerofolio', tipo: 'Aerofolio' },
  { nome: 'Ar 17', tipo: 'suspenção' }
]

const veiculo = new Veiculo(
  'Ferrari',
  '#ff0000',
  'V8',
  acessorios
)

console.log('Veiculo', veiculo)
const veiculo2 = veiculo.clone()
veiculo2.acessorios[0].nome = 'Banco'
veiculo2.acessorios[0].tipo = 'Couro'
veiculo2.acessorios[1].nome = 'Rodas'
veiculo2.acessorios[1].tipo = 'Cromadas'
console.log('Veiculo 2', veiculo2)
