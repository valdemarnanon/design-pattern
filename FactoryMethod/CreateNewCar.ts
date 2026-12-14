interface Automovel {
  ligar(): void
  desligar(): void
  entregar(): void
}

class Carro implements Automovel {
  desligar (): void {
    console.log('Carro foi desligado.')
  }
  entregar (): void {
    console.log('Carro foi entregue.')
  }
  ligar (): void {
    console.log('Carro foi ligado.')
  }
}

class Moto implements Automovel {
  desligar (): void {
    console.log('Moto foi desligada.')
  }
  entregar (): void {
    console.log('Moto foi entregue.')
  }
  ligar (): void {
    console.log('Moto foi ligada.')
  }
}

class Caminhao implements Automovel {
  desligar (): void {
    console.log('Caminhão foi desligado.')
  }
  entregar (): void {
    console.log('Caminhão foi entregue.')
  }
  ligar (): void {
    console.log('Caminhão foi ligado.')
  }
}

abstract class FabricarAuto {
  abstract automovel(): Automovel
}

class CarroNovo extends FabricarAuto {
  automovel (): Automovel {
    return new Carro()
  }
}

class MotoNova extends FabricarAuto {
  automovel (): Automovel {
    return new Moto()
  }
}

class CaminhaoNovo extends FabricarAuto {
  automovel (): Automovel {
    return new Caminhao()
  }
}

const carro = new CarroNovo().automovel()
const moto = new MotoNova().automovel()
const caminhao = new CaminhaoNovo().automovel()

carro.ligar()
moto.desligar()
caminhao.entregar()
