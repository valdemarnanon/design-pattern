function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

interface Prototype<T> {
  clone(): T
}

class Carro implements Prototype<Carro> {
  constructor(
    public modelo: string,
    public cor: string,
    public motor: number,
    public automatico: boolean
  ) {}


  clone(): Carro {
    return new Carro(
      this.modelo,
      this.cor,
      this.motor,
      this.automatico
    )
  }
}

class Moto implements Prototype<Moto> {
  constructor(
    public modelo: string,
    public cor: string,
    public cilindradas: number
  ) {}

  clone(): Moto {
    return new Moto(
      this.modelo,
      this.cor,
      this.cilindradas
    )
  }
}

const veiculos = [
  new Carro('Ferrari GTO', 'Branco', 3.0, true),
  new Moto('Hayabusa', 'Branco', 1.341),
  new Carro('Civic 2004', 'Preto', 1.7, false)
]
console.log('Veiculos', veiculos)
const copias = veiculos.map(veiculo => veiculo.clone)
console.log('Copia', copias)

const carroOriginal = new Carro('Ferrari GTO', 'Branco', 3.0, true)
const property = getProperty(carroOriginal, 'modelo')
const carroCopia = carroOriginal.clone()

console.log('Original é igual a copia?', carroOriginal === carroCopia)
carroCopia.cor = 'Vermelho'

console.log('Original', carroOriginal)
console.log('Copia', carroCopia)
