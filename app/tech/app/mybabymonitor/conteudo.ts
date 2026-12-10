// Marcação da LP do MyBabyMonitor (baby-monitor, branch landing-page: landing/index.html), sem o <head> e o script.
// As estrelas do céu já vêm calculadas (mesmo gerador do original).
export const MBM_HTML = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <linearGradient id="cg" x1="0" y1="0" x2="200" y2="130" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#9EC2FF"/><stop offset=".55" stop-color="#C3B3F5"/><stop offset="1" stop-color="#F3BBD9"/>
    </linearGradient>
    <symbol id="cloud" viewBox="0 0 200 130">
      <g fill="url(#cg)">
        <circle cx="62" cy="76" r="40"/><circle cx="104" cy="54" r="48"/><circle cx="148" cy="78" r="36"/>
        <rect x="22" y="70" width="162" height="56" rx="28"/>
      </g>
      <path d="M40 40a48 48 0 0 1 30-26" stroke="#fff" stroke-opacity=".45" stroke-width="6" fill="none" stroke-linecap="round"/>
    </symbol>
    <symbol id="sleep" viewBox="0 0 200 130">
      <use href="#cloud"/>
      <g fill="none" stroke="#0B0D1E" stroke-width="5" stroke-linecap="round">
        <path d="M72 84q9 7 18 0"/><path d="M112 84q9 7 18 0"/><path d="M95 100q6 4 12 0"/>
      </g>
      <ellipse cx="66" cy="98" rx="9" ry="5" fill="#F59BC3" opacity=".7"/><ellipse cx="136" cy="98" rx="9" ry="5" fill="#F59BC3" opacity=".7"/>
    </symbol>
    <symbol id="smile" viewBox="0 0 200 130">
      <use href="#cloud"/>
      <circle cx="80" cy="84" r="7" fill="#0B0D1E"/><circle cx="122" cy="84" r="7" fill="#0B0D1E"/>
      <circle cx="82.5" cy="81.5" r="2.4" fill="#fff"/><circle cx="124.5" cy="81.5" r="2.4" fill="#fff"/>
      <path d="M92 100q9 8 18 0" fill="none" stroke="#0B0D1E" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="64" cy="98" rx="9" ry="5" fill="#F59BC3" opacity=".7"/><ellipse cx="138" cy="98" rx="9" ry="5" fill="#F59BC3" opacity=".7"/>
    </symbol>
  </defs>
</svg>

<nav>
  <div class="wrap">
    <a class="brand" href="#topo"><svg viewBox="0 0 200 130" aria-hidden="true"><use href="#smile"/></svg>MyBabyMonitor</a>
    <div class="links"><a href="#como">Como funciona</a><a href="#recursos">Recursos</a><a href="#privacidade">Privacidade</a><a href="#duvidas">Dúvidas</a></div>
    <a class="btn primary" href="https://baba-eletronica-nine.vercel.app">Abrir o app</a>
  </div>
</nav>

<header class="band hero" id="topo">
  <div class="wrap">
    <div class="hero-top">
      <h1>Seu celular parado vira babá eletrônica.</h1>
      <div>
        <p>Um celular fica no quarto do bebê e transmite som e imagem. O seu recebe na hora, direto pelo Wi-Fi de casa, e toca um alarme se ele chorar.</p>
        <div class="cta">
          <a class="btn primary" href="https://baba-eletronica-nine.vercel.app">Abrir o MyBabyMonitor</a>
          <a class="btn ghost" href="#como">Como funciona</a>
        </div>
      </div>
    </div>

    <div class="scene">
      <svg viewBox="0 0 1200 470" role="img" aria-label="À esquerda, o celular do quarto com a luz noturna acesa; à direita, o celular dos pais mostrando o bebê dormindo; os dois ligados por uma linha direta, com uma nuvem dormindo no céu.">
        <defs>
          <radialGradient id="halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFD2B3" stop-opacity=".42"/><stop offset="1" stop-color="#FFD2B3" stop-opacity="0"/></radialGradient>
          <radialGradient id="halo2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8DB8FF" stop-opacity=".22"/><stop offset="1" stop-color="#8DB8FF" stop-opacity="0"/></radialGradient>
          <linearGradient id="screenW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE2CC"/><stop offset="1" stop-color="#FFC9A3"/></linearGradient>
          <linearGradient id="video" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B3160"/><stop offset="1" stop-color="#1B1F42"/></linearGradient>
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E2347"/><stop offset="1" stop-color="#262B52"/></linearGradient>
          <clipPath id="vclip"><rect x="868" y="128" width="190" height="300" rx="22"/></clipPath>
        </defs>
        <g id="stars" fill="#E6E9FF"><circle cx="0.1" cy="303.9" r="1.32" opacity="0.42"/><circle cx="395.2" cy="248.2" r="2.16" opacity="0.70"/><circle cx="651.4" cy="225.9" r="1.94" opacity="0.63"/><circle cx="980.1" cy="79.9" r="1.47" opacity="0.47"/><circle cx="820.7" cy="154.4" r="2.46" opacity="0.80"/><circle cx="968.9" cy="40.5" r="1.72" opacity="0.56"/><circle cx="1107.8" cy="227.2" r="1.96" opacity="0.64"/><circle cx="692.9" cy="301.0" r="2.44" opacity="0.80"/><circle cx="446.7" cy="110.7" r="2.31" opacity="0.75"/><circle cx="398.7" cy="50.3" r="1.34" opacity="0.43"/><circle cx="514.2" cy="97.3" r="2.49" opacity="0.81"/><circle cx="668.8" cy="240.7" r="2.38" opacity="0.78"/><circle cx="70.3" cy="90.3" r="1.81" opacity="0.59"/><circle cx="610.6" cy="139.1" r="1.15" opacity="0.37"/><circle cx="1090.8" cy="18.1" r="1.46" opacity="0.47"/><circle cx="412.9" cy="219.3" r="2.46" opacity="0.80"/><circle cx="617.8" cy="54.6" r="1.53" opacity="0.49"/><circle cx="399.1" cy="175.4" r="1.91" opacity="0.62"/><circle cx="619.5" cy="166.6" r="2.04" opacity="0.66"/><circle cx="1127.5" cy="130.9" r="2.07" opacity="0.67"/><circle cx="396.7" cy="129.2" r="2.23" opacity="0.73"/><circle cx="1053.1" cy="36.7" r="2.27" opacity="0.74"/><circle cx="93.3" cy="134.2" r="1.08" opacity="0.34"/><circle cx="93.5" cy="328.7" r="1.20" opacity="0.38"/><circle cx="758.8" cy="47.6" r="1.62" opacity="0.52"/><circle cx="711.5" cy="45.5" r="2.46" opacity="0.80"/><circle cx="12.6" cy="81.9" r="0.94" opacity="0.30"/><circle cx="1.9" cy="203.6" r="1.22" opacity="0.39"/><circle cx="448.7" cy="295.1" r="1.01" opacity="0.32"/><circle cx="587.1" cy="1.0" r="2.44" opacity="0.80"/><circle cx="764.3" cy="304.3" r="0.84" opacity="0.26"/><circle cx="1080.1" cy="62.1" r="2.54" opacity="0.83"/><circle cx="678.3" cy="224.2" r="1.28" opacity="0.41"/><circle cx="62.8" cy="253.9" r="2.06" opacity="0.67"/><circle cx="132.4" cy="303.3" r="1.04" opacity="0.33"/><circle cx="825.4" cy="294.7" r="0.87" opacity="0.27"/><circle cx="1145.1" cy="252.4" r="1.56" opacity="0.50"/><circle cx="478.0" cy="77.5" r="1.53" opacity="0.49"/><circle cx="745.8" cy="242.5" r="1.40" opacity="0.45"/><circle cx="374.1" cy="325.2" r="2.59" opacity="0.85"/><circle cx="758.9" cy="287.8" r="2.45" opacity="0.80"/><circle cx="596.9" cy="183.9" r="2.19" opacity="0.71"/><circle cx="1134.9" cy="159.1" r="1.14" opacity="0.36"/><circle cx="536.0" cy="54.8" r="1.99" opacity="0.65"/><circle cx="626.1" cy="185.3" r="1.71" opacity="0.55"/><circle cx="31.2" cy="98.6" r="1.78" opacity="0.58"/><circle cx="90.4" cy="255.1" r="2.28" opacity="0.74"/><circle cx="1098.5" cy="300.3" r="2.03" opacity="0.66"/><circle cx="1150.7" cy="8.3" r="2.17" opacity="0.71"/><circle cx="721.3" cy="238.9" r="2.42" opacity="0.79"/></g>

        <!-- chão / mesa -->
        <ellipse cx="600" cy="470" rx="600" ry="72" fill="url(#floor)"/>

        <!-- ligação direta entre os dois -->
        <path d="M360 250 C520 120 700 120 850 250" fill="none" stroke="#8DB8FF" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 16" opacity=".85"/>
        <circle cx="605" cy="155" r="9" fill="#8DB8FF"/>
        <circle cx="605" cy="155" r="20" fill="none" stroke="#8DB8FF" stroke-opacity=".35" stroke-width="3"/>

        <!-- nuvem dormindo -->
        <g id="float"><use href="#sleep" x="500" y="10" width="210" height="137"/></g>
        <g fill="none" stroke="#B4A6FF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".9">
          <path d="M724 36h18l-18 20h18"/><path d="M752 14h12l-12 13h12"/>
        </g>

        <!-- celular do Quarto, no suporte, com a luz noturna -->
        <ellipse cx="250" cy="250" rx="230" ry="210" fill="url(#halo)"/>
        <path d="M170 412 l40-60 h80 l40 60z" fill="#141833"/>
        <path d="M170 412 l40-60 h12 l-30 60z" fill="#3A4072" opacity=".6"/>
        <rect x="168" y="80" width="164" height="300" rx="30" fill="#0E1128"/>
        <rect x="178" y="92" width="144" height="276" rx="22" fill="url(#screenW)"/>
        <use href="#sleep" x="200" y="190" width="100" height="65" opacity=".95"/>
        <rect x="226" y="98" width="48" height="10" rx="5" fill="#0E1128"/>
        <rect x="168" y="80" width="164" height="300" rx="30" fill="none" stroke="#3A4072" stroke-width="3"/>
        <ellipse cx="250" cy="420" rx="120" ry="9" fill="#0B0D1E" opacity=".5"/>

        <!-- celular dos Pais, com o bebê ao vivo -->
        <ellipse cx="963" cy="270" rx="220" ry="200" fill="url(#halo2)"/>
        <rect x="856" y="116" width="214" height="324" rx="34" fill="#0E1128"/>
        <g clip-path="url(#vclip)">
          <rect x="868" y="128" width="190" height="300" fill="url(#video)"/>
          <!-- berço -->
          <rect x="884" y="250" width="158" height="120" rx="12" fill="#3A4072"/>
          <g stroke="#4A5182" stroke-width="7" stroke-linecap="round">
            <line x1="900" y1="236" x2="900" y2="306"/><line x1="924" y1="236" x2="924" y2="306"/><line x1="948" y1="236" x2="948" y2="306"/><line x1="972" y1="236" x2="972" y2="306"/><line x1="996" y1="236" x2="996" y2="306"/><line x1="1020" y1="236" x2="1020" y2="306"/>
          </g>
          <rect x="884" y="228" width="158" height="12" rx="6" fill="#4A5182"/>
          <!-- bebê -->
          <path d="M918 330 q45-40 96 0 v30 h-96z" fill="#B4A6FF" opacity=".85"/>
          <circle cx="940" cy="316" r="20" fill="#E8C6B4"/>
          <path d="M932 316q4 3 8 0M944 316q4 3 8 0" stroke="#6A4A44" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <!-- status -->
          <rect x="880" y="142" width="104" height="30" rx="15" fill="#0B0D1E" opacity=".75"/>
          <circle cx="898" cy="157" r="6" fill="#7FDDB4"/>
          <rect x="912" y="153" width="60" height="8" rx="4" fill="#E6E9FF" opacity=".85"/>
          <!-- medidor de som -->
          <rect x="880" y="384" width="166" height="30" rx="15" fill="#0B0D1E" opacity=".75"/>
          <g fill="#8DB8FF"><rect x="898" y="396" width="6" height="8" rx="3"/><rect x="910" y="393" width="6" height="14" rx="3"/><rect x="922" y="395" width="6" height="10" rx="3"/><rect x="934" y="397" width="6" height="6" rx="3"/></g>
          <g fill="#3A4072"><rect x="946" y="397" width="6" height="6" rx="3"/><rect x="958" y="397" width="6" height="6" rx="3"/><rect x="970" y="397" width="6" height="6" rx="3"/><rect x="982" y="397" width="6" height="6" rx="3"/><rect x="994" y="397" width="6" height="6" rx="3"/><rect x="1006" y="397" width="6" height="6" rx="3"/></g>
        </g>
        <rect x="856" y="116" width="214" height="324" rx="34" fill="none" stroke="#3A4072" stroke-width="3"/>
      </svg>
    </div>
    <div class="captions">
      <div><span class="dot" style="background:var(--glow)"></span><span><b>No quarto</b>Um celular antigo, no carregador, com luz noturna quente.</span></div>
      <div><span><b>Com você</b>Som e imagem ao vivo, em qualquer cômodo da casa.</span><span class="dot" style="background:var(--mint)"></span></div>
    </div>
  </div>
</header>

<section class="band" id="como">
  <div class="wrap">
    <div class="head">
      <h2>Pronto em menos de um minuto.</h2>
      <p>Não precisa criar conta nem instalar nada: o app abre no navegador do iPhone, do iPad ou do Android, e dá para adicionar à tela inicial.</p>
    </div>
    <div class="steps">
      <div class="step">
        <svg class="art" viewBox="0 0 220 140" aria-hidden="true"><rect x="70" y="8" width="80" height="128" rx="16" fill="#0E1128" stroke="#3A4072" stroke-width="3"/><rect x="78" y="18" width="64" height="108" rx="10" fill="#1E2347"/><use href="#sleep" x="88" y="28" width="44" height="29"/><g fill="#8DB8FF"><rect x="84" y="76" width="14" height="20" rx="5"/><rect x="103" y="76" width="14" height="20" rx="5"/><rect x="122" y="76" width="14" height="20" rx="5"/></g><rect x="92" y="104" width="36" height="7" rx="3.5" fill="#A9AFD6" opacity=".6"/></svg>
        <h3>No celular do quarto, toque em Quarto</h3>
        <p>Ele mostra um código de 6 números. Deixe-o apontado para o berço e ligado na tomada.</p>
      </div>
      <div class="step">
        <svg class="art" viewBox="0 0 220 140" aria-hidden="true"><rect x="70" y="8" width="80" height="128" rx="16" fill="#0E1128" stroke="#3A4072" stroke-width="3"/><rect x="78" y="18" width="64" height="108" rx="10" fill="#1E2347"/><g fill="none" stroke="#B4A6FF" stroke-width="3"><rect x="84" y="30" width="15" height="20" rx="5"/><rect x="103" y="30" width="15" height="20" rx="5"/><rect x="122" y="30" width="15" height="20" rx="5"/></g><g fill="#3A4072"><circle cx="92" cy="72" r="8"/><circle cx="110" cy="72" r="8"/><circle cx="128" cy="72" r="8"/><circle cx="92" cy="92" r="8"/><circle cx="110" cy="92" r="8"/><circle cx="128" cy="92" r="8"/><circle cx="110" cy="112" r="8"/></g><circle cx="110" cy="92" r="8" fill="#B4A6FF"/></svg>
        <h3>No seu celular, toque em Pais</h3>
        <p>Digite o código. Os dois se encontram pela internet de casa uma única vez.</p>
      </div>
      <div class="step">
        <svg class="art" viewBox="0 0 220 140" aria-hidden="true"><rect x="70" y="8" width="80" height="128" rx="16" fill="#0E1128" stroke="#3A4072" stroke-width="3"/><rect x="78" y="18" width="64" height="108" rx="10" fill="url(#video)"/><rect x="86" y="70" width="48" height="36" rx="6" fill="#3A4072"/><path d="M92 98q18-16 36 0v8h-36z" fill="#B4A6FF" opacity=".85"/><circle cx="101" cy="90" r="8" fill="#E8C6B4"/><circle cx="90" cy="30" r="4" fill="#7FDDB4"/><rect x="98" y="27" width="30" height="6" rx="3" fill="#E6E9FF" opacity=".8"/></svg>
        <h3>Pronto: você vê e ouve o bebê</h3>
        <p>A imagem vai direto de um celular ao outro pelo Wi-Fi, com atraso de menos de meio segundo.</p>
      </div>
    </div>
  </div>
</section>

<section class="band" id="recursos" style="padding-top:0">
  <div class="wrap">
    <div class="head">
      <h2>Feito para ser usado no escuro, com sono.</h2>
      <p>Botões grandes, tela escura e nada que acenda o quarto sem você pedir.</p>
    </div>
    <div class="feats">
      <div class="feat"><span class="chip" style="background:color-mix(in srgb,var(--coral) 16%,transparent);color:var(--coral)"><svg class="ico" viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0 1 12 0v6"/><path d="M4 17h16"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg></span><div><h3>Alarme quando ele chora</h3><p>Se o som do quarto passa do limite, seu celular toca um alarme e mostra o alerta na tela inteira. Você escolhe a sensibilidade.</p></div></div>
      <div class="feat"><span class="chip" style="background:color-mix(in srgb,var(--glow) 16%,transparent);color:var(--glow)"><svg class="ico" viewBox="0 0 24 24"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/></svg></span><div><h3>Luz noturna quente</h3><p>A tela do quarto vira uma luz suave cor de pêssego, na intensidade que você quiser. Dá para mudar do seu celular, sem entrar no quarto.</p></div></div>
      <div class="feat"><span class="chip" style="background:color-mix(in srgb,var(--lav) 16%,transparent);color:var(--lav)"><svg class="ico" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg></span><div><h3>Câmera, luz ou tela apagada</h3><p>Escolha o que a tela do quarto mostra. O app lembra a escolha na noite seguinte.</p></div></div>
      <div class="feat"><span class="chip" style="background:color-mix(in srgb,var(--sky) 16%,transparent);color:var(--sky)"><svg class="ico" viewBox="0 0 24 24"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg></span><div><h3>Tela cheia com zoom</h3><p>Aproxime com dois dedos até 4 vezes. Deite o celular e a imagem gira sozinha.</p></div></div>
      <div class="feat"><span class="chip" style="background:color-mix(in srgb,var(--blush) 16%,transparent);color:var(--blush)"><svg class="ico" viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><path d="M9 13a3 3 0 0 1 5.2-2"/><path d="M15 13a3 3 0 0 1-5.2 2"/></svg></span><div><h3>Câmera da frente ou de trás</h3><p>Use a traseira para uma imagem melhor do berço. Funciona também no iPad.</p></div></div>
      <div class="feat"><span class="chip" style="background:color-mix(in srgb,var(--mint) 16%,transparent);color:var(--mint)"><svg class="ico" viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M4 20v-5h5"/></svg></span><div><h3>Reconecta sozinho</h3><p>Se a ligação cai, o app avisa com alarme e volta a conectar sem você mexer em nada.</p></div></div>
    </div>
  </div>
</section>

<section class="band private" id="privacidade">
  <div class="wrap grid">
    <div>
      <h2>A imagem do seu bebê não sai de casa.</h2>
      <ul>
        <li><svg class="ico" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>Som e imagem vão de um celular ao outro pela sua rede, criptografados.</span></li>
        <li><svg class="ico" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>Nada é gravado nem guardado na nuvem.</span></li>
        <li><svg class="ico" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>Sem conta, sem e-mail, sem senha. O código de pareamento vale uma vez só, por 10 minutos.</span></li>
      </ul>
    </div>
    <div class="route">
      <svg viewBox="0 0 600 230" role="img" aria-label="O celular do Quarto e o dos Pais ligados por uma linha direta; acima, um servidor só ajuda os dois a se encontrarem.">
        <path d="M120 150 Q300 40 480 150" fill="none" stroke="#3A4072" stroke-width="3" stroke-dasharray="6 10"/>
        <rect x="250" y="40" width="100" height="56" rx="20" fill="#1E2347" stroke="#3A4072" stroke-width="3"/>
        <g fill="#3A4072"><circle cx="280" cy="68" r="6"/><circle cx="300" cy="68" r="6"/><circle cx="320" cy="68" r="6"/></g>
        <path d="M150 170 H450" stroke="#8DB8FF" stroke-width="10" stroke-linecap="round"/>
        <path d="M440 156l18 14-18 14" fill="none" stroke="#8DB8FF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="70" y="110" width="80" height="120" rx="18" fill="#0E1128" stroke="#3A4072" stroke-width="3"/>
        <rect x="78" y="120" width="64" height="100" rx="12" fill="#FFD2B3"/>
        <use href="#sleep" x="86" y="150" width="48" height="31"/>
        <rect x="450" y="110" width="80" height="120" rx="18" fill="#0E1128" stroke="#3A4072" stroke-width="3"/>
        <rect x="458" y="120" width="64" height="100" rx="12" fill="url(#video)"/>
        <circle cx="490" cy="185" r="12" fill="#E8C6B4"/><path d="M470 210q20-18 40 0z" fill="#B4A6FF"/>
      </svg>
      <div class="lbl"><span><b>Quarto</b>envia</span><span><b>Aperto de mão</b>só apresenta os dois</span><span><b>Pais</b>recebem</span></div>
    </div>
  </div>
</section>

<section class="band" id="antes">
  <div class="wrap">
    <div class="head">
      <h2>Antes da primeira noite</h2>
      <p>Quatro cuidados que fazem a babá funcionar a noite inteira.</p>
    </div>
    <div class="tips">
      <div class="tip"><svg class="ico" viewBox="0 0 24 24" style="color:var(--sky)"><path d="M2 9a15 15 0 0 1 20 0"/><path d="M5.5 12.5a10 10 0 0 1 13 0"/><path d="M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19.5" r="1"/></svg><div><h3>Mesmo Wi-Fi</h3><p>Os dois celulares precisam estar na rede de casa. A internet só é usada no momento de conectar.</p></div></div>
      <div class="tip"><svg class="ico" viewBox="0 0 24 24" style="color:var(--mint)"><path d="M9 3v5M15 3v5"/><path d="M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v4"/></svg><div><h3>Quarto na tomada</h3><p>Transmitir vídeo a noite toda gasta bateria. Deixe o celular do quarto no carregador.</p></div></div>
      <div class="tip"><svg class="ico" viewBox="0 0 24 24" style="color:var(--lav)"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10 18h4"/></svg><div><h3>Seu celular com o app aberto</h3><p>No navegador, com a tela bloqueada, o som pode pausar. Deixe o app na frente durante a noite. Os apps para iPhone e Android vão resolver isso.</p></div></div>
      <div class="tip"><svg class="ico" viewBox="0 0 24 24" style="color:var(--glow)"><path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2"/><circle cx="12" cy="12" r="4"/></svg><div><h3>Um pouco de luz</h3><p>Câmera de celular não enxerga no escuro total. A luz noturna do próprio app, bem fraca, já ajuda.</p></div></div>
    </div>
  </div>
</section>

<section class="band" id="duvidas" style="padding-top:0">
  <div class="wrap faq">
    <h2>Dúvidas</h2>
    <div>
      <details><summary>Funciona fora de casa, pelo 4G?</summary><p>Ainda não. Os dois celulares precisam estar no mesmo Wi-Fi. Assim a imagem nunca passa pela internet.</p></details>
      <details><summary>Preciso instalar alguma coisa?</summary><p>Não. Abra o endereço no navegador dos dois celulares. Para ter o ícone na tela inicial: no iPhone, toque em Compartilhar e depois em Adicionar à Tela de Início; no Android, abra o menu do Chrome e toque em Instalar app.</p></details>
      <details><summary>Serve qualquer celular?</summary><p>Serve qualquer celular ou tablet com navegador atual e câmera: iPhone, iPad ou Android. Um aparelho antigo que estava na gaveta é ótimo para ficar no quarto.</p></details>
      <details><summary>Vejo a bateria do celular do quarto?</summary><p>Sim, quando o navegador do quarto informa a bateria (no Android, por exemplo). O Safari do iPhone não informa, e aí o indicador não aparece.</p></details>
      <details><summary>O app grava o bebê?</summary><p>Não. Nada é gravado nem guardado. A imagem existe só enquanto você está olhando.</p></details>
    </div>
  </div>
</section>

<section class="band final">
  <div class="wrap">
    <svg viewBox="0 0 200 130" aria-hidden="true"><use href="#sleep"/></svg>
    <h2>Boa noite para os dois.</h2>
    <p>Pegue o celular que está parado na gaveta e abra o MyBabyMonitor nos dois aparelhos.</p>
    <a class="btn primary" href="https://baba-eletronica-nine.vercel.app">Abrir o MyBabyMonitor</a>
  </div>
</section>

<footer>
  <div class="wrap"><span>© 2026 MyBabyMonitor</span><span>Funciona no iPhone, iPad e Android, pelo navegador.</span><a href="/tech/app" class="dama">Um app da DAMA Digital</a></div>
</footer>

`;
