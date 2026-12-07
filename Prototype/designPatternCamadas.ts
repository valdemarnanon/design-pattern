interface Prototype<T> {
  clone(): T
}

interface Estilo {
  cor: string
  opacidade: number,
  zIndex: number
}

const estiloLotes: Estilo = {
  cor: '#FF0000',
  opacidade: 1,
  zIndex: 8
}

const estiloUnidades: Estilo = {
  cor: '#245ea0',
  opacidade: 0.79,
  zIndex: 9
}

const estiloQuadras: Estilo = {
  cor: '#24a02e',
  opacidade: 0.5,
  zIndex: 10
}

class Camada implements Prototype<Camada> {
  constructor(
    public nome: string,
    public visivel: boolean,
    public estilo: Estilo
  ) {}

  clone(): Camada {
    return new Camada(
      this.nome,
      this.visivel,
      { ...this.estilo }
    )
  }
}

const lotes = new Camada('Lotes', true, estiloLotes)
console.log('Lotes', lotes)

const unidades = lotes.clone()
unidades.nome = 'Unidades'
unidades.estilo = estiloUnidades
console.log('Unidades', unidades)

const quadras = unidades.clone()
quadras.nome = 'Quadras'
quadras.estilo = estiloQuadras
console.log('Quadras', quadras)
