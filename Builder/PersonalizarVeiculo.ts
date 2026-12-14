interface ConfiguracaoVeiculo {
  modelo: string
  cor: string
  motor: string
  automatico?: boolean
  tetoSolar?: boolean
  blindagem?: boolean
  aerofolio?: boolean
  som?: boolean
}

interface Builder {
  reset(): void
  setModelo(modelo: string): void
  setCor(cor: string): void
  setMotor(motor: string): void
  setAutomatico(): void
  setTetoSolar(): void
  setBlindagem(): void
  setAerofolio(): void
  setSom(): void
}

const validateString = (value: string): void => {
    if (typeof value !== 'string' || !value.trim()) {
        throw new Error('Valor inválido.')
    }
}

class VeiculoBuilder implements Builder {
  private veiculo: Partial<ConfiguracaoVeiculo> = {}

  reset (): void {
    this.veiculo = {}
  }
  setModelo (modelo: string): void {
    validateString(modelo)
    this.veiculo.modelo = modelo
  }
  setCor (cor: string): void {
    validateString(cor)
    this.veiculo.cor = cor
  }
  setMotor (motor: string): void {
    validateString(motor)
    this.veiculo.motor = motor
  }
  setAutomatico (): void {
    this.veiculo.automatico = true
  }
  setTetoSolar (): void {
    this.veiculo.tetoSolar = true
  }
  setBlindagem (): void {
    this.veiculo.blindagem = true
  }
  setAerofolio (): void {
    this.veiculo.aerofolio = true
  }
  setSom (): void {
    this.veiculo.som = true
  }

  build (): ConfiguracaoVeiculo {
    const { modelo, motor, cor } = this.veiculo
    if (modelo === undefined || motor === undefined || cor === undefined) {
      throw new Error('Algum componente do carro que não pode ser vazio, está retornando vazio.')
    }

    return { ...this.veiculo, modelo, motor, cor }
  }
}


class Diretor {
  criar (builder: Builder): void {
    builder.reset()
    builder.setModelo('Ferrari')
    builder.setMotor('v8')
    builder.setCor('#ff0000')
    builder.setAutomatico()
    builder.setTetoSolar()
    builder.setBlindagem()
    builder.setAerofolio()
    builder.setSom()
  }
}

const diretor = new Diretor()
const veiculoBuilder = new VeiculoBuilder()

diretor.criar(veiculoBuilder)

const carro = veiculoBuilder.build()
console.log(carro)

