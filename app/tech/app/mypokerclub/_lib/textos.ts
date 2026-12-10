import type { Idioma } from "./config";

type Passo = { titulo: string; texto: string };

export type Textos = {
  htmlLang: string;
  meta: { titulo: string; descricao: string };
  nav: { recursos: string; instalar: string; duvidas: string; abrir: string; idioma: string };
  hero: { selo: string; titulo: string; destaque: string; texto: string; cta: string; secundario: string; nota: string };
  telas: {
    mesa: string; aoVivo: string; pote: string; fichas: string; jogadores: string; rebuy: string; sentar: string; fechar: string;
    contagem: string; emJogo: string; contadas: string; batem: string;
    quemPaga: string; paga: string; pix: string; pago: string; copiar: string;
  };
  como: { rotulo: string; titulo: string; passos: [Passo, Passo, Passo] };
  recursos: { rotulo: string; titulo: string; itens: Passo[] };
  instalar: {
    rotulo: string; titulo: string; texto: string;
    iphone: { nome: string; passos: string[] };
    android: { nome: string; passos: string[] };
  };
  duvidas: { rotulo: string; titulo: string; itens: { p: string; r: string }[] };
  final: { titulo: string; cta: string };
  rodape: { feito: string; privacidade: string; termos: string; contato: string; aviso: string };
};

const pt: Textos = {
  htmlLang: "pt-BR",
  meta: {
    titulo: "MyPokerClub · Fichas, acertos e ranking do seu home game",
    descricao:
      "Controle buy-ins e rebuys, conte as fichas, veja quem paga quem com Pix e acompanhe o ranking do seu clube de poker. Grátis.",
  },
  nav: { recursos: "Recursos", instalar: "Instalar", duvidas: "Dúvidas", abrir: "Abrir o app", idioma: "Idioma" },
  hero: {
    selo: "Para o poker com os amigos",
    titulo: "O fim da noite",
    destaque: "sem planilha e sem discussão.",
    texto:
      "Anote buy-ins e rebuys enquanto o jogo rola. No fim, conte as fichas e o MyPokerClub diz quem paga quem, com a chave Pix de cada um.",
    cta: "Abrir o app",
    secundario: "Como instalar",
    nota: "Grátis. Funciona no navegador do iPhone e do Android.",
  },
  telas: {
    mesa: "Mesa de Sexta", aoVivo: "Ao vivo", pote: "Pote", fichas: "fichas", jogadores: "6 jogadores", rebuy: "Rebuy",
    sentar: "Sentar", fechar: "Fechar mesa",
    contagem: "Contagem de fichas", emJogo: "Fichas em jogo", contadas: "Contadas", batem: "Fichas batem!",
    quemPaga: "Quem paga quem", paga: "paga", pix: "Pix", pago: "Pago", copiar: "Compartilhar resultado",
  },
  como: {
    rotulo: "Como funciona",
    titulo: "Três passos, do primeiro buy-in ao último Pix",
    passos: [
      { titulo: "Abra a mesa", texto: "Cash game ou torneio. Escolha o buy-in, sente a turma e marque cada rebuy e add-on com um toque. Todo mundo do clube vê a mesma mesa, ao vivo." },
      { titulo: "Conte as fichas", texto: "No fim, digite as fichas de cada um. O app mostra quanto falta ou sobra até a conta fechar e avisa quando as fichas batem." },
      { titulo: "Acerte com Pix", texto: "O app calcula o menor número de pagamentos, mostra a chave Pix de quem recebe e manda o resumo para o grupo da galera." },
    ],
  },
  recursos: {
    rotulo: "Recursos",
    titulo: "Feito para a mesa de casa",
    itens: [
      { titulo: "Cash game e torneio", texto: "Rebuys com limite, add-on, premiação por posição e eliminações em ordem." },
      { titulo: "Clubes", texto: "Um clube para cada mesa. Convide pelo @ ou por um código de 6 letras." },
      { titulo: "Ranking", texto: "Pontos, lucro, maior vitória e quem mais ganhou na semana, no mês ou desde sempre." },
      { titulo: "Sorteio de lugares", texto: "Embaralha os assentos de quem vai jogar, sem papelzinho." },
      { titulo: "Dealer e caixinha", texto: "Separe as fichas do dealer antes de fechar a conta." },
      { titulo: "Inscrições", texto: "Marque o jogo para outro dia e deixe o pessoal confirmar presença." },
    ],
  },
  instalar: {
    rotulo: "Instalar",
    titulo: "Na tela inicial, como um app",
    texto: "Não precisa de loja. Abra o app no navegador e adicione à tela inicial: ele abre em tela cheia, com ícone próprio.",
    iphone: { nome: "iPhone", passos: ["Abra o app no Safari.", "Toque em Compartilhar, o quadrado com a seta para cima.", "Escolha “Adicionar à Tela de Início”."] },
    android: { nome: "Android", passos: ["Abra o app no Chrome.", "Toque no menu ⋮ no canto de cima.", "Escolha “Instalar app” ou “Adicionar à tela inicial”."] },
  },
  duvidas: {
    rotulo: "Dúvidas",
    titulo: "Perguntas frequentes",
    itens: [
      { p: "O MyPokerClub mexe com dinheiro?", r: "Não. O app só anota o jogo e faz as contas. Os pagamentos acontecem fora dele, entre vocês, por Pix ou como preferirem. Não há apostas, cassino nem dinheiro guardado no app." },
      { p: "Quanto custa?", r: "Nada. O MyPokerClub é grátis." },
      { p: "Todo mundo da mesa precisa ter o app?", r: "Não. Quem organiza cadastra os jogadores pelo nome. Quem quiser acompanhar o ranking e receber convites cria uma conta." },
      { p: "Funciona no iPhone e no Android?", r: "Sim. Por enquanto pelo navegador, que você instala na tela inicial. As versões para a App Store e o Google Play estão a caminho." },
      { p: "Posso apagar minha conta?", r: "Sim, a qualquer momento, em Minha conta → Excluir minha conta. Seus dados pessoais são apagados; nos clubes, seu histórico de jogo fica só com o seu nome." },
    ],
  },
  final: { titulo: "Bora pra mesa?", cta: "Criar minha conta" },
  rodape: {
    feito: "Um app da DAMA Digital",
    privacidade: "Privacidade",
    termos: "Termos de uso",
    contato: "Contato",
    aviso: "O MyPokerClub não promove apostas nem processa pagamentos. Jogue com responsabilidade. Proibido para menores de 18 anos.",
  },
};

const es: Textos = {
  htmlLang: "es",
  meta: {
    titulo: "MyPokerClub · Fichas, cuentas y ranking de tu partida en casa",
    descricao:
      "Anota buy-ins y recompras, cuenta las fichas, mira quién le paga a quién y sigue el ranking de tu club de póker. Gratis.",
  },
  nav: { recursos: "Funciones", instalar: "Instalar", duvidas: "Preguntas", abrir: "Abrir la app", idioma: "Idioma" },
  hero: {
    selo: "Para el póker con amigos",
    titulo: "El final de la noche",
    destaque: "sin planillas y sin discusiones.",
    texto:
      "Anota buy-ins y recompras mientras se juega. Al final, cuenta las fichas y MyPokerClub te dice quién le paga a quién.",
    cta: "Abrir la app",
    secundario: "Cómo instalar",
    nota: "Gratis. Funciona en el navegador de iPhone y Android.",
  },
  telas: {
    mesa: "Mesa del viernes", aoVivo: "En vivo", pote: "Bote", fichas: "fichas", jogadores: "6 jugadores", rebuy: "Recompra",
    sentar: "Sentar", fechar: "Cerrar mesa",
    contagem: "Conteo de fichas", emJogo: "Fichas en juego", contadas: "Contadas", batem: "¡Las fichas cuadran!",
    quemPaga: "Quién le paga a quién", paga: "paga a", pix: "Pix", pago: "Pagado", copiar: "Compartir resultado",
  },
  como: {
    rotulo: "Cómo funciona",
    titulo: "Tres pasos, del primer buy-in al último pago",
    passos: [
      { titulo: "Abre la mesa", texto: "Cash game o torneo. Elige el buy-in, sienta a la gente y marca cada recompra y add-on con un toque. Todo el club ve la misma mesa, en vivo." },
      { titulo: "Cuenta las fichas", texto: "Al final, escribe las fichas de cada uno. La app muestra cuánto falta o sobra y avisa cuando las fichas cuadran." },
      { titulo: "Salden las cuentas", texto: "La app calcula la menor cantidad de pagos, muestra el dato de pago de quien cobra y comparte el resumen con el grupo." },
    ],
  },
  recursos: {
    rotulo: "Funciones",
    titulo: "Hecha para la mesa de casa",
    itens: [
      { titulo: "Cash game y torneo", texto: "Recompras con límite, add-on, premios por posición y eliminaciones en orden." },
      { titulo: "Clubes", texto: "Un club para cada mesa. Invita por @ o con un código de 6 letras." },
      { titulo: "Ranking", texto: "Puntos, ganancias, mayor victoria y quién más ganó en la semana, el mes o desde siempre." },
      { titulo: "Sorteo de asientos", texto: "Mezcla los lugares de quienes van a jugar, sin papelitos." },
      { titulo: "Dealer y propina", texto: "Separa las fichas del dealer antes de cerrar las cuentas." },
      { titulo: "Inscripciones", texto: "Agenda la partida para otro día y deja que la gente confirme." },
    ],
  },
  instalar: {
    rotulo: "Instalar",
    titulo: "En la pantalla de inicio, como una app",
    texto: "No necesitas tienda. Abre la app en el navegador y agrégala a la pantalla de inicio: se abre a pantalla completa, con su propio ícono.",
    iphone: { nome: "iPhone", passos: ["Abre la app en Safari.", "Toca Compartir, el cuadrado con la flecha hacia arriba.", "Elige “Agregar a pantalla de inicio”."] },
    android: { nome: "Android", passos: ["Abre la app en Chrome.", "Toca el menú ⋮ arriba a la derecha.", "Elige “Instalar app” o “Agregar a la pantalla principal”."] },
  },
  duvidas: {
    rotulo: "Preguntas",
    titulo: "Preguntas frecuentes",
    itens: [
      { p: "¿MyPokerClub maneja dinero?", r: "No. La app solo anota la partida y hace las cuentas. Los pagos se hacen fuera de ella, entre ustedes. No hay apuestas, casino ni dinero guardado en la app." },
      { p: "¿Cuánto cuesta?", r: "Nada. MyPokerClub es gratis." },
      { p: "¿Todos en la mesa necesitan la app?", r: "No. Quien organiza registra a los jugadores por nombre. Quien quiera seguir el ranking y recibir invitaciones crea una cuenta." },
      { p: "¿Funciona en iPhone y Android?", r: "Sí. Por ahora desde el navegador, instalándola en la pantalla de inicio. Las versiones para App Store y Google Play están en camino." },
      { p: "¿Puedo borrar mi cuenta?", r: "Sí, cuando quieras, en Mi cuenta → Eliminar mi cuenta. Se borran tus datos personales; en los clubes, tu historial queda solo con tu nombre." },
    ],
  },
  final: { titulo: "¿Vamos a la mesa?", cta: "Crear mi cuenta" },
  rodape: {
    feito: "Una app de DAMA Digital",
    privacidade: "Privacidad",
    termos: "Términos de uso",
    contato: "Contacto",
    aviso: "MyPokerClub no promueve apuestas ni procesa pagos. Juega con responsabilidad. Prohibido para menores de 18 años.",
  },
};

const en: Textos = {
  htmlLang: "en",
  meta: {
    titulo: "MyPokerClub · Chips, settlements and rankings for your home game",
    descricao:
      "Track buy-ins and rebuys, count the chips, see who pays whom and follow your poker club's ranking. Free.",
  },
  nav: { recursos: "Features", instalar: "Install", duvidas: "FAQ", abrir: "Open the app", idioma: "Language" },
  hero: {
    selo: "For poker night with friends",
    titulo: "The end of the night,",
    destaque: "no spreadsheet, no arguing.",
    texto:
      "Log buy-ins and rebuys as the game goes. At the end, count the chips and MyPokerClub tells you who pays whom.",
    cta: "Open the app",
    secundario: "How to install",
    nota: "Free. Works in the browser on iPhone and Android.",
  },
  telas: {
    mesa: "Friday Game", aoVivo: "Live", pote: "Pot", fichas: "chips", jogadores: "6 players", rebuy: "Rebuy",
    sentar: "Seat", fechar: "Close table",
    contagem: "Chip count", emJogo: "Chips in play", contadas: "Counted", batem: "Chips match!",
    quemPaga: "Who pays whom", paga: "pays", pix: "Pay to", pago: "Paid", copiar: "Share result",
  },
  como: {
    rotulo: "How it works",
    titulo: "Three steps, from the first buy-in to the last payment",
    passos: [
      { titulo: "Open the table", texto: "Cash game or tournament. Pick the buy-in, seat everyone and log each rebuy and add-on with one tap. The whole club sees the same table, live." },
      { titulo: "Count the chips", texto: "At the end, type each player's chips. The app shows how many are missing or extra and tells you when the chips match." },
      { titulo: "Settle up", texto: "The app works out the fewest payments, shows where to send them and shares the summary with the group chat." },
    ],
  },
  recursos: {
    rotulo: "Features",
    titulo: "Made for the home table",
    itens: [
      { titulo: "Cash game and tournament", texto: "Rebuy limits, add-on, payouts by position and eliminations in order." },
      { titulo: "Clubs", texto: "One club per table. Invite by @ or with a 6-letter code." },
      { titulo: "Rankings", texto: "Points, profit, biggest win and top winner for the week, the month or all time." },
      { titulo: "Seat draw", texto: "Shuffles the seats of everyone playing, no slips of paper." },
      { titulo: "Dealer and tips", texto: "Set the dealer's chips aside before settling up." },
      { titulo: "Sign-ups", texto: "Schedule the game for another day and let people confirm." },
    ],
  },
  instalar: {
    rotulo: "Install",
    titulo: "On your home screen, like an app",
    texto: "No store needed. Open the app in your browser and add it to your home screen: it opens full screen, with its own icon.",
    iphone: { nome: "iPhone", passos: ["Open the app in Safari.", "Tap Share, the square with the up arrow.", "Choose “Add to Home Screen”."] },
    android: { nome: "Android", passos: ["Open the app in Chrome.", "Tap the ⋮ menu at the top.", "Choose “Install app” or “Add to Home screen”."] },
  },
  duvidas: {
    rotulo: "FAQ",
    titulo: "Questions",
    itens: [
      { p: "Does MyPokerClub handle money?", r: "No. The app only records the game and does the math. Payments happen outside it, between you. There's no betting, no casino and no money held in the app." },
      { p: "How much does it cost?", r: "Nothing. MyPokerClub is free." },
      { p: "Does everyone at the table need the app?", r: "No. Whoever runs the game adds players by name. Anyone who wants to follow the ranking and get invites creates an account." },
      { p: "Does it work on iPhone and Android?", r: "Yes. For now in the browser, installed on your home screen. App Store and Google Play versions are on the way." },
      { p: "Can I delete my account?", r: "Yes, any time, in My account → Delete my account. Your personal data is deleted; in clubs, your game history stays with just your name." },
    ],
  },
  final: { titulo: "Shuffle up and deal?", cta: "Create my account" },
  rodape: {
    feito: "An app by DAMA Digital",
    privacidade: "Privacy",
    termos: "Terms of use",
    contato: "Contact",
    aviso: "MyPokerClub does not promote gambling or process payments. Play responsibly. 18+ only.",
  },
};

export const textos: Record<Idioma, Textos> = { pt, es, en };
