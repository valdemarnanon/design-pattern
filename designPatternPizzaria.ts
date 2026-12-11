interface Pizza {
  tamanho: "P" | "M" | "G"
  ingredientes: string[]
}

class PizzaBuilder {
  private ingredientes: string[] = []

  constructor(private tamanho: Pizza["tamanho"]) {}

  adicionarIngrediente(ingrediente: string) {
    this.ingredientes.push(ingrediente)
    return this
  }

  build(): Pizza {
    if(this.ingredientes.length === 0) {
      throw new Error("Escolha pelo menos um ingrediente.")
    }

    return {
      tamanho: this.tamanho,
      ingredientes: [...this.ingredientes]
    }
  }
}

const calabresa = true
const tomate = false

const builder = new PizzaBuilder("M").adicionarIngrediente("queijo")

if (calabresa) {
  builder.adicionarIngrediente("calabresa")
}
if (tomate) {
  builder.adicionarIngrediente("tomate")
}

const pizza = builder.build()
console.log(pizza)
