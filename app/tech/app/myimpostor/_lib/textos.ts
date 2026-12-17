// Cópia de danielsimonian-dev (content/apps/myimpostor.ts, só o pt). Mudou lá, mudar aqui.
export type MyImpostorTexts = {
  meta: { title: string; description: string }
  nav: { how: string; features: string; install: string; faq: string; open: string }
  /** In titles, *one word* switches typeface. */
  hero: { title: string; text: string; cta: string; note: string }
  try: {
    title: string
    text: string
    people: string[]
    rounds: { word: string; hint: string; impostor: number }[]
    turn: string
    only: string
    hold: string
    theWord: string
    youAre: string
    impostor: string
    hint: string
    advice: string
    look: string
    pass: string
    again: string
  }
  round: { title: string; steps: { title: string; text: string }[] }
  score: { title: string; text: string; head: [string, string, string]; rows: { end: string; impostor: number; others: number }[] }
  features: { title: string; items: { title: string; text: string }[] }
  install: { title: string; text: string; systems: { name: string; steps: string[] }[] }
  faq: { title: string; items: { q: string; a: string }[] }
  final: { title: string }
  footer: { works: string }
}

export const textos: MyImpostorTexts = {
  meta: {
    title: "MyImpostor · O jogo do impostor num celular só",
    description:
      "Jogo de festa para 3 a 15 pessoas com um celular só: todo mundo vê a mesma palavra, menos o impostor. Grátis, sem cadastro, no navegador.",
  },
  nav: { how: "Como se joga", features: "Recursos", install: "Instalar", faq: "Dúvidas", open: "Jogar" },
  hero: {
    title: "Todo mundo sabe a palavra. Menos o *impostor*.",
    text: "Um jogo de festa para 3 a 15 pessoas com um celular só. Ele passa de mão em mão, cada um vê a palavra em segredo, e alguém vai ter que fingir.",
    cta: "Jogar agora",
    note: "Grátis e sem cadastro, no navegador do celular.",
  },
  try: {
    title: "Segure a carta. Não *entregue* nada.",
    text: "É assim que cada rodada começa. Veja a carta de cada pessoa: três têm a palavra, uma recebe só uma dica e precisa disfarçar.",
    people: ["Ana", "Bruno", "Caio", "Duda"],
    rounds: [
      { word: "Girafa", hint: "Altura", impostor: 2 },
      { word: "Elevador", hint: "Botão", impostor: 0 },
      { word: "Coxinha", hint: "Festa", impostor: 3 },
      { word: "Controle remoto", hint: "Briga", impostor: 1 },
    ],
    turn: "É a vez de *{name}*",
    only: "Só {name} pode olhar.",
    hold: "Segure para ver",
    theWord: "A palavra é",
    youAre: "Você é o",
    impostor: "Impostor",
    hint: "Dica",
    advice: "Dê uma dica sem entregar",
    look: "Veja a carta para continuar",
    pass: "Passar para {name}",
    again: "Outra palavra",
  },
  round: {
    title: "Uma rodada, quatro *momentos*",
    steps: [
      { title: "Vejam a palavra", text: "O celular roda pela mesa. A carta é igual para todos, então ninguém percebe quem ficou sem a palavra." },
      { title: "Conversem", text: "Cada um dá uma pista. Óbvia demais, ajuda o impostor. Vaga demais, você vira suspeito." },
      { title: "Votem", text: "Contem até três e apontem. Quem recebeu mais votos é revelado na frente de todo mundo." },
      { title: "A última chance", text: "Pego, o impostor ainda pode virar o jogo: se adivinhar a palavra, o ponto é dele." },
    ],
  },
  score: {
    title: "Enganar vale *mais*",
    text: "O app soma os pontos a cada rodada e avisa quando alguém chega à meta. Você escolhe se a partida vai até 5, 10, 15 ou não tem fim.",
    head: ["No fim da rodada", "Impostor", "Os outros"],
    rows: [
      { end: "O impostor escapou", impostor: 2, others: 0 },
      { end: "Foi pego, mas acertou a palavra", impostor: 1, others: 0 },
      { end: "Foi pego e errou", impostor: 0, others: 1 },
    ],
  },
  features: {
    title: "Feito para a mesa *cheia*",
    items: [
      { title: "319 palavras em 10 categorias", text: "De pão de queijo a paraquedismo. Escolha as categorias, e o jogo só repete uma palavra depois de usar todas." },
      { title: "Uma dica para cada palavra", text: "O impostor recebe uma associação, como “veneno” para cobra. Para deixar mais difícil, é só desligar." },
      { title: "Até 3 impostores", text: "Com 5 pessoas já dá para ter dois. A partir de 7, três. Eles não sabem quem são os outros." },
      { title: "Relógio na conversa", text: "Dois, três ou cinco minutos, com pausa e mais um minuto quando a discussão esquenta. Ou sem relógio." },
      { title: "Placar que continua depois", text: "Nomes e pontos ficam salvos no aparelho. Em outro dia, o jogo pergunta se vocês querem continuar ou começar do zero." },
      { title: "Nada sai do seu celular", text: "Não tem cadastro nem login. Os nomes e o placar ficam só no aparelho de quem está jogando." },
    ],
  },
  install: {
    title: "Na tela inicial, como *app*",
    text: "Dá para jogar direto no navegador. Se preferir, coloque o ícone na tela inicial e ele abre em tela cheia.",
    systems: [
      { name: "iPhone", steps: ["Abra o jogo no Safari.", "Toque em Compartilhar.", "Escolha “Adicionar à Tela de Início”."] },
      { name: "Android", steps: ["Abra o jogo no Chrome.", "Toque no menu de três pontos.", "Escolha “Instalar app” ou “Adicionar à tela inicial”."] },
    ],
  },
  faq: {
    title: "Dúvidas",
    items: [
      { q: "Todo mundo precisa ter o app?", a: "Não. Um celular só basta: ele passa de mão em mão, e cada pessoa segura a carta para ver a palavra." },
      { q: "Quantas pessoas jogam?", a: "De 3 a 15. Com 4 ou mais fica mais divertido, porque o impostor tem onde se esconder." },
      { q: "Quanto custa?", a: "Nada. O MyImpostor está em teste e é grátis." },
      { q: "Precisa de internet?", a: "Para abrir o jogo, sim. A versão para as lojas ainda está sendo feita." },
      { q: "Dá para descobrir o impostor olhando de longe?", a: "Não pela tela. A carta tem as mesmas cores e o mesmo desenho para todos, e fecha assim que a pessoa solta o dedo." },
      { q: "Funciona no iPhone e no Android?", a: "Sim, pelo navegador, e também no iPad. Os apps para a App Store e o Google Play vêm depois dos testes." },
    ],
  },
  final: { title: "Quem está *disfarçando* aí?" },
  footer: { works: "Funciona no iPhone, iPad e Android, pelo navegador." },
}
