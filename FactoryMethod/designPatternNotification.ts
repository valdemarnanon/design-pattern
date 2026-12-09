interface Notificacao {
  enviar(destinatario: string, mensagem: string): void
}

class Email implements Notificacao {
  enviar(destinatario: string, mensagem: string): void {
    console.log(`[EMAIL] ${destinatario}: ${mensagem}`)
  }
}

class SMS implements Notificacao {
  enviar(destinatario: string, mensagem: string): void {
    console.log(`[SMS] ${destinatario}: ${mensagem}`)
  }
}

class Push implements Notificacao {
  enviar(destinatario: string, mensagem: string): void {
    console.log(`[PUSH] ${destinatario}: ${mensagem}`)
  }
}

class WhatsApp implements Notificacao {
  enviar(destinatario: string, mensagem: string): void {
    console.log(`[WHATSAPP] ${destinatario}: ${mensagem}`)
  }
}


abstract class ServicoNotificacao {
  abstract criarNotificacao(): Notificacao

  notificar(destinatario: string, mensagem: string): void {
    if(!destinatario.trim() || !mensagem.trim()) {
      throw new Error('Destinatário e mensagem são obrigatórios')
    }

    // if(Se você é burro e da control C + V sem validar) {
    //   throw new Error("Você È BURRO");
    // }

    const enviarMensagem = this.criarNotificacao()
    enviarMensagem.enviar(destinatario, mensagem)
  }
}

class ServicoEmail extends ServicoNotificacao {
  criarNotificacao(): Notificacao {
    return new Email()
  }
}

class ServicoSMS extends ServicoNotificacao {
  criarNotificacao(): Notificacao {
    return new SMS()
  }
}

class ServicoPush extends ServicoNotificacao {
  criarNotificacao(): Notificacao {
    return new Push()
  }
}

class ServicoWhatsApp extends ServicoNotificacao {
  criarNotificacao(): Notificacao {
    return new WhatsApp()
  }
}

const email = new ServicoEmail()
const sms = new ServicoSMS()
const push = new ServicoPush()
const whatsapp = new ServicoWhatsApp()

email.notificar('usuario@gmail.com', 'Bem-vindo!')
sms.notificar('48999999999', 'Código: 1234')
push.notificar('usuario-01', 'Nova atualização!')
whatsapp.notificar('usuario-02', 'Olá usuário!')
