interface Jogador {
    jogador(nome: string, numero: number): void
}

class Futebol implements Jogador {
    jogador(nome: string, numero: number): void {
        console.log(`Sejá bem vindo ${nome} ao clube de Futebol, você usará a camisa ${numero}`)
    }
}

class Volei implements Jogador {
    jogador(nome: string, numero: number): void {
        console.log(`Sejá bem vindo ${nome} ao clube de Volei, você usará a camisa ${numero}`)
    }
}

class Basquete implements Jogador {
    jogador(nome: string, numero: number): void {
        console.log(`Sejá bem vindo ${nome} ao clube de Basquete, você usará a camisa ${numero}`)
    }
}

abstract class ServicoEsporte {
    abstract criarJogador(): Jogador

    entregarJogador(nome: string, numero: number): void {
        if(typeof nome !== 'string' || !nome.trim()) {
            throw new Error("Digite um nome válido.")
        }

        if(!Number.isInteger(numero)) {
            throw new Error("Digite um numero inteiro válido.")
        }
        
        const jogador = this.criarJogador()
        jogador.jogador(nome, numero)
    }
}

class ServicoFutebol extends ServicoEsporte {
    criarJogador(): Jogador {
        return new Futebol()
    }
}

class ServicoVolei extends ServicoEsporte {
    criarJogador(): Jogador {
        return new Volei()
    }
}

class ServicoBasquete extends ServicoEsporte {
    criarJogador(): Jogador {
        return new Basquete()
    }
}

const futebol = new ServicoFutebol()
const volei = new ServicoVolei()
const basquete = new ServicoBasquete()

futebol.entregarJogador('Barcelos Vascuncelos', 10)
volei.entregarJogador('Sonya', 7)
basquete.entregarJogador('Jair', 9)