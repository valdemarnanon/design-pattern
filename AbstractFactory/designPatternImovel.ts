interface Cadeira {
    sentar(): string
}

interface Sofa {
    deitar(): string
}

interface FabricaDeMoveis {
    criarCadeira(): Cadeira
    criarSofa(): Sofa
}

const fabricaModerna: FabricaDeMoveis = {
    criarCadeira: () => ({ sentar: () => "Sentei na cadeira moderna." }),
    criarSofa: () => ({ deitar: () => "Deitei no sofá moderno." })
}

const fabricaRustica: FabricaDeMoveis = {
    criarCadeira: () => ({ sentar: () => "Sentei na cadeira rústica."}),
    criarSofa: () => ({ deitar: () => "Deitei no sofá rústico." })
}

function montarSala(fabrica: FabricaDeMoveis) {
    const cadeira: Cadeira = fabrica.criarCadeira()
    const sofa: Sofa = fabrica.criarSofa()

    console.log(cadeira.sentar())
    console.log(sofa.deitar())
}

montarSala(fabricaModerna)
montarSala(fabricaRustica)
