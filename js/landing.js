const GRUPPI = [
  ['Basic Latin', "!\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~"],
  ['Latin-1 Supplement', "¡¢£¤¥¦§¨©ª«¬®¯°±²³´µ¶·¸¹º»¼½¾¿ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖ×ØÙÚÛÜÝÞßàáâãäåæçèéêëìíîïðñòóôõö÷øùúûüýþÿ"],
  ['Latin Extended-A', "ĀāĂăĄąĆćĈĉĊċČčĎďĐđĒēĔĕĖėĘęĚěĜĝĞğĠġĢģĤĥĦħĨĩĪīĬĭĮįİıĲĳĴĵĶķĸĹĺĻļĽľĿŀŁłŃńŅņŇňŉŊŋŌōŎŏŐőŒœŔŕŖŗŘřŚśŜŝŞşŠšŢţŤťŦŧŨũŪūŬŭŮůŰűŲųŴŵŶŷŸŹźŻżŽžſ"],
  ['Latin Extended-B', "ƏƐƒƔƗƝƵƶǍǎǏǐǑǒǓǔǦǧǨǩǪǫǸǹǺǻǼǽǾǿȘșȚțȞȟȮȯȲȳȷɄ"],
  ['IPA and Modifiers', "əɛɣɨɲʉʼˆˇˉ˘˙˚˛˜˝"],
  ['Greek', "ΔΣΩμπ"],
  ['Latin Extended Additional', "ḂḃḊḋḌḍḎḏḐḑḞḟḠḡḢḣḤḥḪḫḶḷḸḹḺḻḾḿṀṁṂṃṄṅṆṇṈṉṖṗṚṛṜṝṞṟṠṡṢṣṪṫṬṭṮṯṼṽẀẁẂẃẄẅẊẋẒẓẗẞẠạẸẹẼẽỊịỌọỤụỲỳỸỹ"],
  ['General Punctuation', "‒–—―‘’‚‛“”„‟†‡•…‰′″‹›⁂⁄⁑"],
  ['Superscripts and Subscripts', "⁰⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉"],
  ['Currency', "₡₦₩₪₫€₱₲₴₵₸₹₺₽₿"],
  ['Letterlike Symbols', "№℗™Ω℮"],
  ['Number Forms', "⅐⅑⅒⅓⅔⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞⅟ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩⅪⅫⅬⅭⅮⅯⅰⅱⅲⅳⅴⅵⅶⅷⅸⅹⅺⅻⅼⅽⅾⅿ↉"],
  ['Arrows', "←↑→↓↖↗↘↙↥↩↪↰↱↲↳↺↻⇄⇇⇈⇉⇊⇤⇥⇱⇲⤓⬎⬏⬐⬑"],
  ['Math Operators', "∂∆∏∑−∕∙√∞∫≈≠≡≤≥"],
  ['Enclosed Alphanumerics', "①②③④⑤⑥⑦⑧⑨⓿🄋🄌"],
  ['Dingbats', "❶❷❸❹❺❻❼❽❾➀➁➂➃➄➅➆➇➈➊➋➌➍➎➏➐➑➒"],
  ['Ligatures', "ﬀﬁﬂﬃﬄ"],
];

const CARTE_NASTRO = ['2 giallo', '/ magenta', '2 magenta', '0 blu', '2 blu', '7 giallo', '3 magenta', '9 blu'];

const radice = document.documentElement;

const pallini = document.querySelectorAll('.pallini button');

function cambiaTinta(tinta) {
  radice.dataset.tinta = tinta;
  pallini.forEach((pallino) => pallino.classList.toggle('selected', pallino.dataset.tinta === tinta));
  localStorage.setItem('tinta', tinta);
}

pallini.forEach((pallino) => {
  pallino.style.background = `var(--${pallino.dataset.tinta})`;
  pallino.addEventListener('click', () => cambiaTinta(pallino.dataset.tinta));
});

cambiaTinta(localStorage.getItem('tinta') || 'blu');

const sezioneAssi = document.querySelector('.assi');
const glifoAssi = document.getElementById('glifo-assi');
const vociPesi = document.querySelectorAll('.pesi li');

function aggiornaAssi() {
  const riquadro = sezioneAssi.getBoundingClientRect();
  let avanzamento = -riquadro.top / (riquadro.height - innerHeight);
  avanzamento = Math.min(1, Math.max(0, avanzamento));

  let peso;
  let corsivo = false;
  if (avanzamento < 0.6) {
    peso = 300 + (avanzamento / 0.6) * 600;
  } else {
    corsivo = true;
    peso = 900 - ((avanzamento - 0.6) / 0.4) * 600;
  }

  glifoAssi.style.fontWeight = Math.round(peso);
  glifoAssi.style.fontStyle = corsivo ? 'italic' : 'normal';

  let pesoVicino = 300;
  vociPesi.forEach((voce) => {
    const pesoVoce = Number(voce.dataset.peso);
    if (pesoVoce && Math.abs(pesoVoce - peso) < Math.abs(pesoVicino - peso)) pesoVicino = pesoVoce;
  });
  vociPesi.forEach((voce) => {
    if (voce.classList.contains('corsivo')) voce.classList.toggle('attivo', corsivo);
    else voce.classList.toggle('attivo', !corsivo && Number(voce.dataset.peso) === pesoVicino);
  });
}

addEventListener('scroll', aggiornaAssi);
aggiornaAssi();

const elenco = document.getElementById('elenco-glifi');
const glifoGrande = document.getElementById('glifo-grande');
const bottoneCopia = document.getElementById('copia');
let glifoScelto = 'A';
let totale = 0;

GRUPPI.forEach(([nome, caratteri]) => {
  const lista = Array.from(caratteri);
  totale += lista.length;

  const titolo = document.createElement('h4');
  titolo.innerHTML = `${nome} <span>${lista.length}</span>`;
  const celle = document.createElement('div');
  celle.className = 'celle';

  lista.forEach((carattere) => {
    const cella = document.createElement('button');
    cella.textContent = carattere;
    cella.addEventListener('click', () => mostraGlifo(carattere, cella));
    cella.addEventListener('mouseenter', () => mostraGlifo(carattere, cella));
    celle.append(cella);
  });

  elenco.append(titolo, celle);
});

document.getElementById('conta-glifi').textContent = `${totale} glyphs`;

function mostraGlifo(carattere, cella) {
  glifoScelto = carattere;
  const codice = carattere.codePointAt(0);
  const esadecimale = codice.toString(16).toUpperCase().padStart(4, '0');

  glifoGrande.textContent = carattere;
  bottoneCopia.textContent = carattere;
  document.getElementById('info-carattere').textContent = carattere;
  document.getElementById('info-unicode').textContent = `U+${esadecimale}`;
  document.getElementById('info-decimale').textContent = codice;
  document.getElementById('info-entita').textContent = `&#x${esadecimale};`;

  elenco.querySelector('.selected')?.classList.remove('selected');
  cella.classList.add('selected');
}

bottoneCopia.addEventListener('click', () => {
  navigator.clipboard.writeText(glifoScelto);
  bottoneCopia.textContent = `${glifoScelto} copied`;
  setTimeout(() => (bottoneCopia.textContent = glifoScelto), 1400);
});

const cursoreCorpo = document.getElementById('corpo');
const cursorePeso = document.getElementById('peso');
const casellaCorsivo = document.getElementById('corsivo');

function aggiornaProva() {
  radice.style.setProperty('--corpo-prova', `${cursoreCorpo.value}px`);
  radice.style.setProperty('--peso-prova', cursorePeso.value);
  radice.style.setProperty('--stile-prova', casellaCorsivo.checked ? 'italic' : 'normal');
  document.getElementById('valore-corpo').textContent = cursoreCorpo.value;
  document.getElementById('valore-peso').textContent = cursorePeso.value;
}

cursoreCorpo.addEventListener('input', aggiornaProva);
cursorePeso.addEventListener('input', aggiornaProva);
casellaCorsivo.addEventListener('change', aggiornaProva);
aggiornaProva();

const pista = document.getElementById('pista');

for (let giro = 0; giro < 2; giro++) {
  CARTE_NASTRO.forEach((carta) => {
    const [segno, colore] = carta.split(' ');
    const elemento = document.createElement('div');
    elemento.className = 'carta';
    elemento.dataset.segno = segno;
    elemento.style.background = `var(--${colore})`;
    elemento.textContent = segno;
    pista.append(elemento);
  });
}
