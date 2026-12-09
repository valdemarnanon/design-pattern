interface Transporte {
  entregar(): void
}

class Caminhao implements Transporte {
  entregar(): void {
    console.log("Entrega por terra")
  }
}

class Navio implements Transporte {
  entregar(): void {
    console.log("Entrega pelo mar")
  }
}

class Aviao implements Transporte {
  entregar(): void {
    console.log("Entrega pelo ar")
  }
}

abstract class Logistica {
  abstract criarTransporte(): Transporte

  realizarEntrega(): void {
    const transporte = this.criarTransporte()
    transporte.entregar()
  }
}

class LogisticaTerreste extends Logistica {
  criarTransporte(): Transporte {
    return new Caminhao()
  }
}

class LogisticaMaritima extends Logistica {
  criarTransporte(): Transporte {
    return new Navio()
  }
}

class LogisticaAerea extends Logistica {
  criarTransporte(): Transporte {
    return new Aviao()
  }
}


const terrestre = new LogisticaTerreste()
const maritimo = new LogisticaMaritima()
const aereo = new LogisticaAerea()

terrestre.realizarEntrega()
maritimo.realizarEntrega()
aereo.realizarEntrega()
