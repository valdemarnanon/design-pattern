interface Prototype<T> {
  clone(): T
}

interface Permissoes {
  nome: string
  habilitada: boolean
}

const permissoes: Permissoes[] = [
  { nome: 'visualizar', habilitada: true},
  { nome: 'editar', habilitada: true},
  { nome: 'excluir', habilitada: false}
]

class Usuario implements Prototype<Usuario>{
  constructor(
    public nome: string,
    public ativo: boolean,
    public permissoes: Permissoes[]
  ) {}

  clone(): Usuario {
    return new Usuario(
      this.nome,
      this.ativo,
      this.permissoes.map(Permissoes => ({ ...Permissoes}))
    )
  }
}

const valdemar = new Usuario('Valdemar Nanon', true, permissoes)
const sonya = valdemar.clone()

sonya.nome = 'Sonya'
sonya.permissoes[2].habilitada = true

console.log('Valdemar', valdemar)
console.log('Sonya', sonya)
console.log('\n==========================================================\n')
console.log('Usuário', valdemar === sonya)
console.log('Permissão', valdemar.permissoes === sonya.permissoes)
console.log('Clone', valdemar.clone === sonya.clone)
