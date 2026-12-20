(() => {
  'use strict';

  const TASTO = 'k';
  const TIPI = [
    { tipo: 'uni', nome: 'Carte UNI', dettaglio: 'numero bianco sul colore' },
    { tipo: 'ovale', nome: 'Carte UNO nuove', dettaglio: 'numero colorato nell’ovale bianco' },
  ];

  const pannello = document.createElement('section');
  pannello.className = 'pannello-carte';
  pannello.hidden = true;
  pannello.setAttribute('aria-label', 'Tipo di carte');

  const titolo = document.createElement('h2');
  titolo.innerHTML = 'Tipo di carte <span>K per chiudere</span>';
  pannello.append(titolo);

  const pulsanti = TIPI.map(({ tipo, nome, dettaglio }) => {
    const pulsante = document.createElement('button');
    pulsante.type = 'button';
    pulsante.dataset.tipo = tipo;
    const scritta = document.createElement('span');
    const nota = document.createElement('small');
    scritta.textContent = nome;
    nota.textContent = dettaglio;
    pulsante.append(scritta, nota);
    pulsante.addEventListener('click', () => {
      window.UniWebcam?.impostaTipoCarte(tipo);
      aggiorna();
    });
    pannello.append(pulsante);
    return pulsante;
  });

  function aggiorna() {
    const attuale = window.UniWebcam?.tipoCarte?.() ?? 'uni';
    pulsanti.forEach((pulsante) => pulsante.setAttribute('aria-pressed', String(pulsante.dataset.tipo === attuale)));
  }

  document.body.append(pannello);

  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.key.toLowerCase() !== TASTO) return;
    pannello.hidden = !pannello.hidden;
    if (!pannello.hidden) aggiorna();
  });
})();
