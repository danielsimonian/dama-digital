import type { Idioma } from "./config";
import { CONTATO } from "./config";

export type Documento = { titulo: string; atualizado: string; secoes: { h: string; p: string[] }[] };

const privacidade: Record<Idioma, Documento> = {
  pt: {
    titulo: "Política de privacidade",
    atualizado: "Atualizada em 4 de dezembro de 2026",
    secoes: [
      { h: "Quem somos", p: [
        "O MyPokerClub é um app da DAMA Digital para anotar jogos de poker entre amigos: buy-ins, fichas, acertos e ranking. Esta política explica quais dados guardamos, por quê, com quem eles ficam e como você pode apagá-los, conforme a Lei Geral de Proteção de Dados (LGPD).",
      ]},
      { h: "O que guardamos", p: [
        "Conta: nome, e-mail, o seu @, o idioma do app e a senha (guardada de forma criptografada; nós não conseguimos lê-la).",
        "Chave Pix, se você cadastrar. Ela aparece só para quem joga nos mesmos clubes que você, para facilitar os acertos.",
        "Jogos: os clubes de que você participa, as mesas, buy-ins, rebuys, fichas, resultados e acertos que você ou os administradores do clube registram.",
        "Erros do app: quando algo dá errado, um relatório técnico (tela, tipo de aparelho e navegador, versão do app). Ele não inclui nome, e-mail nem endereço IP.",
      ]},
      { h: "O que não fazemos", p: [
        "Não vendemos seus dados, não mostramos anúncios e não usamos seus dados para publicidade.",
        "Não processamos pagamentos. Os acertos são feitos fora do app, entre os jogadores.",
      ]},
      { h: "Para que usamos", p: [
        "Para fazer o app funcionar: entrar na conta, mostrar seus clubes, calcular os acertos e o ranking, mandar os e-mails de confirmação e de troca de senha e corrigir erros.",
        "A base legal é a execução do serviço que você pediu ao criar a conta (art. 7º, V, da LGPD).",
      ]},
      { h: "Com quem os dados ficam", p: [
        "Supabase: banco de dados e login, em servidores em São Paulo, Brasil.",
        "Resend: envio dos e-mails da conta.",
        "Sentry: relatórios de erro, sem dados pessoais.",
        "Vercel: hospedagem do site e do app.",
        "Esses serviços tratam os dados só para prestar o serviço ao MyPokerClub. Alguns ficam fora do Brasil; a transferência segue as garantias da LGPD.",
      ]},
      { h: "Quem vê o quê", p: [
        "Os outros membros de um clube veem seu nome, seu @, sua chave Pix e seus resultados naquele clube. Quem não está no clube não vê nada dele.",
        "Qualquer pessoa com o app pode achar você pelo @ exato, para te convidar para um clube. Você decide se aceita o convite.",
      ]},
      { h: "Seus direitos", p: [
        "Você pode ver e corrigir seus dados em Minha conta, e apagar a conta a qualquer momento em Minha conta → Excluir minha conta.",
        "Ao excluir a conta, apagamos seus dados pessoais e seu acesso. Nos clubes, o histórico dos jogos continua só com o seu nome, para não desfazer as contas dos outros jogadores.",
        `Para qualquer outro pedido (acesso, cópia, correção, informação), escreva para ${CONTATO}.`,
      ]},
      { h: "Idade", p: ["O MyPokerClub é para maiores de 18 anos."] },
      { h: "Mudanças", p: ["Se esta política mudar, avisamos no app ou por e-mail antes de a mudança valer."] },
    ],
  },
  es: {
    titulo: "Política de privacidad",
    atualizado: "Actualizada el 4 de diciembre de 2026",
    secoes: [
      { h: "Quiénes somos", p: [
        "MyPokerClub es una app de DAMA Digital para anotar partidas de póker entre amigos: buy-ins, fichas, cuentas y ranking. Esta política explica qué datos guardamos, para qué, con quién quedan y cómo puedes borrarlos.",
      ]},
      { h: "Qué guardamos", p: [
        "Cuenta: nombre, e-mail, tu @, el idioma de la app y la contraseña (guardada cifrada; no podemos leerla).",
        "Dato para pagos, si lo registras. Solo lo ven quienes juegan en tus mismos clubes, para facilitar las cuentas.",
        "Partidas: los clubes de los que participas, las mesas, buy-ins, recompras, fichas, resultados y pagos que tú o los administradores del club registran.",
        "Errores de la app: cuando algo falla, un informe técnico (pantalla, tipo de dispositivo y navegador, versión de la app). No incluye nombre, e-mail ni dirección IP.",
      ]},
      { h: "Lo que no hacemos", p: [
        "No vendemos tus datos, no mostramos anuncios y no usamos tus datos para publicidad.",
        "No procesamos pagos. Las cuentas se saldan fuera de la app, entre los jugadores.",
      ]},
      { h: "Para qué los usamos", p: [
        "Para que la app funcione: iniciar sesión, mostrar tus clubes, calcular cuentas y ranking, enviar los e-mails de confirmación y de cambio de contraseña y corregir errores.",
      ]},
      { h: "Con quién quedan los datos", p: [
        "Supabase: base de datos e inicio de sesión, en servidores en São Paulo, Brasil.",
        "Resend: envío de los e-mails de la cuenta.",
        "Sentry: informes de error, sin datos personales.",
        "Vercel: alojamiento del sitio y de la app.",
      ]},
      { h: "Quién ve qué", p: [
        "Los demás miembros de un club ven tu nombre, tu @, tu dato para pagos y tus resultados en ese club. Quien no está en el club no ve nada de él.",
        "Cualquiera con la app puede encontrarte por tu @ exacto para invitarte a un club. Tú decides si aceptas.",
      ]},
      { h: "Tus derechos", p: [
        "Puedes ver y corregir tus datos en Mi cuenta, y borrar la cuenta cuando quieras en Mi cuenta → Eliminar mi cuenta.",
        "Al eliminar la cuenta borramos tus datos personales y tu acceso. En los clubes, el historial de partidas queda solo con tu nombre, para no deshacer las cuentas de los demás.",
        `Para cualquier otro pedido, escribe a ${CONTATO}.`,
      ]},
      { h: "Edad", p: ["MyPokerClub es para mayores de 18 años."] },
      { h: "Cambios", p: ["Si esta política cambia, avisaremos en la app o por e-mail antes de que el cambio entre en vigor."] },
    ],
  },
  en: {
    titulo: "Privacy policy",
    atualizado: "Last updated December 4, 2026",
    secoes: [
      { h: "Who we are", p: [
        "MyPokerClub is an app by DAMA Digital for keeping track of poker games among friends: buy-ins, chips, settlements and rankings. This policy explains what data we keep, why, who holds it and how you can delete it.",
      ]},
      { h: "What we keep", p: [
        "Account: name, e-mail, your @, the app language and your password (stored encrypted; we can't read it).",
        "Payment key, if you add one. Only people in your clubs see it, to make settling up easier.",
        "Games: the clubs you're in, the tables, buy-ins, rebuys, chips, results and settlements that you or club admins record.",
        "App errors: when something breaks, a technical report (screen, device type and browser, app version). It doesn't include your name, e-mail or IP address.",
      ]},
      { h: "What we don't do", p: [
        "We don't sell your data, show ads or use your data for advertising.",
        "We don't process payments. Settlements happen outside the app, between players.",
      ]},
      { h: "Why we use it", p: [
        "To run the app: signing in, showing your clubs, working out settlements and rankings, sending confirmation and password e-mails, and fixing bugs.",
      ]},
      { h: "Who holds the data", p: [
        "Supabase: database and sign-in, on servers in São Paulo, Brazil.",
        "Resend: account e-mails.",
        "Sentry: error reports, without personal data.",
        "Vercel: hosting for the website and the app.",
      ]},
      { h: "Who sees what", p: [
        "Other members of a club see your name, your @, your payment key and your results in that club. People outside the club see nothing from it.",
        "Anyone with the app can find you by your exact @ to invite you to a club. You choose whether to accept.",
      ]},
      { h: "Your rights", p: [
        "You can see and correct your data in My account, and delete your account any time in My account → Delete my account.",
        "When you delete your account we erase your personal data and access. In clubs, the game history stays with just your name, so other players' settlements aren't undone.",
        `For any other request, write to ${CONTATO}.`,
      ]},
      { h: "Age", p: ["MyPokerClub is for people 18 and over."] },
      { h: "Changes", p: ["If this policy changes, we'll let you know in the app or by e-mail before the change takes effect."] },
    ],
  },
};

const termos: Record<Idioma, Documento> = {
  pt: {
    titulo: "Termos de uso",
    atualizado: "Atualizados em 4 de dezembro de 2026",
    secoes: [
      { h: "O serviço", p: [
        "O MyPokerClub é um app gratuito da DAMA Digital para registrar jogos de poker entre amigos e calcular quem deve a quem. Ao criar uma conta, você concorda com estes termos e com a política de privacidade.",
      ]},
      { h: "Não é jogo de azar nem meio de pagamento", p: [
        "O app não oferece apostas, cassino, prêmios nem guarda dinheiro. Ele só anota o que acontece na mesa e faz as contas.",
        "Os pagamentos entre jogadores acontecem fora do app e são responsabilidade de quem joga. A DAMA Digital não participa deles nem responde por eles.",
        "Cada pessoa é responsável por seguir as leis do lugar onde joga.",
      ]},
      { h: "Sua conta", p: [
        "Você precisa ter 18 anos ou mais, usar um e-mail seu e manter sua senha em segredo.",
        "Não use o app para enganar outras pessoas, registrar dados de terceiros sem permissão ou atrapalhar o serviço. Contas que fizerem isso podem ser suspensas.",
      ]},
      { h: "Os dados dos clubes", p: [
        "Quem cria um clube é o dono dele e pode convidar pessoas, nomear administradores e apagar mesas. Os resultados ficam visíveis para todos os membros do clube.",
        "Confira os números antes de fechar a mesa: o app calcula a partir do que foi registrado.",
      ]},
      { h: "Disponibilidade", p: [
        "Trabalhamos para o app funcionar bem, mas ele é oferecido como está, sem garantia de que nunca terá falhas ou interrupções. Podemos mudar ou encerrar funções, avisando antes quando a mudança afetar seus dados.",
      ]},
      { h: "Contato", p: [`Dúvidas sobre estes termos: ${CONTATO}.`] },
    ],
  },
  es: {
    titulo: "Términos de uso",
    atualizado: "Actualizados el 4 de diciembre de 2026",
    secoes: [
      { h: "El servicio", p: [
        "MyPokerClub es una app gratuita de DAMA Digital para registrar partidas de póker entre amigos y calcular quién le debe a quién. Al crear una cuenta, aceptas estos términos y la política de privacidad.",
      ]},
      { h: "No es juego de azar ni medio de pago", p: [
        "La app no ofrece apuestas, casino ni premios, y no guarda dinero. Solo anota lo que pasa en la mesa y hace las cuentas.",
        "Los pagos entre jugadores ocurren fuera de la app y son responsabilidad de quienes juegan. DAMA Digital no participa en ellos ni responde por ellos.",
        "Cada persona es responsable de cumplir las leyes del lugar donde juega.",
      ]},
      { h: "Tu cuenta", p: [
        "Debes tener 18 años o más, usar un e-mail propio y mantener tu contraseña en secreto.",
        "No uses la app para engañar a otras personas, registrar datos de terceros sin permiso o perjudicar el servicio. Las cuentas que lo hagan pueden ser suspendidas.",
      ]},
      { h: "Los datos de los clubes", p: [
        "Quien crea un club es su dueño y puede invitar personas, nombrar administradores y borrar mesas. Los resultados son visibles para todos los miembros del club.",
        "Revisa los números antes de cerrar la mesa: la app calcula a partir de lo registrado.",
      ]},
      { h: "Disponibilidad", p: [
        "Trabajamos para que la app funcione bien, pero se ofrece tal cual, sin garantía de que nunca tendrá fallas o interrupciones. Podemos cambiar o cerrar funciones, avisando antes cuando el cambio afecte tus datos.",
      ]},
      { h: "Contacto", p: [`Preguntas sobre estos términos: ${CONTATO}.`] },
    ],
  },
  en: {
    titulo: "Terms of use",
    atualizado: "Last updated December 4, 2026",
    secoes: [
      { h: "The service", p: [
        "MyPokerClub is a free app by DAMA Digital for recording poker games among friends and working out who owes whom. By creating an account, you agree to these terms and to the privacy policy.",
      ]},
      { h: "Not gambling, not a payment service", p: [
        "The app offers no betting, casino games or prizes, and holds no money. It only records what happens at the table and does the math.",
        "Payments between players happen outside the app and are the players' responsibility. DAMA Digital takes no part in them and is not liable for them.",
        "Everyone is responsible for following the laws where they play.",
      ]},
      { h: "Your account", p: [
        "You must be 18 or older, use your own e-mail and keep your password secret.",
        "Don't use the app to deceive others, record other people's data without permission or disrupt the service. Accounts that do may be suspended.",
      ]},
      { h: "Club data", p: [
        "Whoever creates a club owns it and can invite people, appoint admins and delete tables. Results are visible to every member of the club.",
        "Check the numbers before closing a table: the app calculates from what was recorded.",
      ]},
      { h: "Availability", p: [
        "We work to keep the app running well, but it's provided as is, with no guarantee it will never have bugs or downtime. We may change or retire features, with notice when a change affects your data.",
      ]},
      { h: "Contact", p: [`Questions about these terms: ${CONTATO}.`] },
    ],
  },
};

export const documentos = { privacidade, termos };
