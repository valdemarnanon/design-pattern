type Car = {
  modelo: string
  motor: string
  porta?: number
  janela?: number
  roda?: string
  automatico?: boolean
  tripComputer?: boolean
  gps?: boolean
}

interface Builder {
  reset(): void
  setModelo(modelo: string): void
  setMotor(motor: string): void
  setPorta(quantidade: number): void
  setJanela(quantidade: number): void
  setRoda(roda: string): void
  setAutomatico(): void
  setTripComputer(): void
  setGPS(): void
}

class CarBuilder implements Builder {
  private car: Partial<Car> = {}

  reset(): void {
    this.car = {}
  }

  setModelo(modelo: string): void {
    if (typeof modelo !== "string" || !modelo) {
      throw new Error("Informe um modelo válido.")
    }
    this.car.modelo = modelo
  }

  setMotor(motor: string): void {
    if (typeof motor !== "string" || !motor) {
      throw new Error("Informe um motor válido.")
    }
    this.car.motor = motor
  }

  setPorta(quantidade: number): void {
    if (!Number.isInteger(quantidade)) {
      throw new Error("Informe um número inteiro de portas.")
    }
    this.car.porta = quantidade
  }

  setJanela(quantidade: number): void {
    if (!Number.isInteger(quantidade)) {
      throw new Error("Informe um número inteiro de janelas.")
    }
    this.car.janela = quantidade
  }

  setRoda(roda: string): void {
    if (typeof roda !== "string" || !roda) {
      throw new Error("Informe uma descrição válida para a roda.")
    }
    this.car.roda = roda
  }

  setAutomatico(): void {
    this.car.automatico = true
  }

  setTripComputer(): void {
    this.car.tripComputer = true
  }

  setGPS(): void {
    this.car.gps = true
  }

  build(): Car {
    const { modelo, motor } = this.car

    if (modelo === undefined || motor === undefined) {
      throw new Error("Defina o modelo e o motor antes de montar o carro.")
    }

    return { ...this.car, modelo, motor }
  }
}

class ManualBuilder implements Builder {
  private secoes = new Map<keyof Car, string>()

  reset(): void {
    this.secoes.clear()
  }

  setModelo(modelo: string): void {
    this.secoes.set("modelo", `Modelo: ${modelo}`)
  }

  setMotor(motor: string): void {
    this.secoes.set("motor", `Motor: ${motor}`)
  }

  setPorta(quantidade: number): void {
    this.secoes.set("porta", `Portas: ${quantidade}`)
  }

  setJanela(quantidade: number): void {
    this.secoes.set("janela", `Janelas: ${quantidade}`)
  }

  setRoda(roda: string): void {
    this.secoes.set("roda", `Rodas: ${roda}`)
  }

  setAutomatico(): void {
    this.secoes.set("automatico", "Câmbio automático")
  }

  setTripComputer(): void {
    this.secoes.set("tripComputer", "Computador de bordo incluso")
  }

  setGPS(): void {
    this.secoes.set("gps", "GPS incluso")
  }

  build(): string {
    return ["Manual do carro", ...this.secoes.values()].join("\n")
  }
}

class Diretor {
  montarEsportivo(builder: Builder): void {
    builder.reset()
    builder.setModelo("Froksvagen")
    builder.setMotor("v8")
    builder.setPorta(2)
    builder.setJanela(2)
    builder.setRoda("BBS 19")
    builder.setTripComputer()
    builder.setGPS()
  }
}

const diretor = new Diretor()
const carBuilder = new CarBuilder()
const manualBuilder = new ManualBuilder()

diretor.montarEsportivo(carBuilder)
diretor.montarEsportivo(manualBuilder)

const carro = carBuilder.build()
const manual = manualBuilder.build()

console.log("Meu carro:", carro)
console.log("\n" + manual)
