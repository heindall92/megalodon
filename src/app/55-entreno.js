/* Megalodon · Entreno de filtros: el plan con sus 8 niveles y la pantalla de cada ejercicio.
   Se teclea en la misma barra de filtros del laboratorio y Enter comprueba. No da XP: es para practicar, no para subir de nivel. */
const nextDrill = () => DRILLS.find(d => !S.train(d.id)) || DRILLS.find(d => S.train(d.id) === 1) || DRILLS[0];
const TRAIN_TXT = { 0: ['sin hacer', 'not done'], 1: ['hecho con ayuda, para repasar', 'done with help, to review'], 2: ['hecho sin ayuda', 'done without help'] };

/* Tarjeta de nivel. Adaptada de «Task Card» de Pin UI (MIT, © Rachit Thakur): cabecera, píldora de progreso y
   subtareas colgadas de un árbol, con el anillo que se rellena al completarlas. */
function levelCard(l) {
  const ds = DRILLS.filter(d => d.id[0] === l.id), p = trainProgress(l.id), all = p.clean === p.total;
  return `<section class="tk card" data-lv="${l.id}" aria-labelledby="tk-${l.id}">
    <div class="tk-h"><span class="mic">${ic(l.i)}</span><div><p class="eyebrow">${L('Nivel', 'Level')} ${DRILL_LEVELS.indexOf(l) + 1}</p><h2 id="tk-${l.id}">${tx(l.t)}</h2></div></div>
    <p class="muted sm">${tx(l.d)}</p>
    <div class="tk-p ${all ? 'full' : ''}"><span aria-hidden="true">${ic(all ? 'ok' : 'target', 'sm')}</span><span class="num">${p.done}/${p.total}</span><div class="meter ${all ? 'full' : ''}" role="progressbar" aria-label="${L('Ejercicios de', 'Exercises in')} ${tx(l.t)}" aria-valuemin="0" aria-valuemax="${p.total}" aria-valuenow="${p.done}"><i></i></div><span class="num">${Math.round(100 * p.done / p.total)} %</span></div>
    <ol class="tk-l">${ds.map(d => { const s = S.train(d.id); return `<li data-s="${s}"><a href="#/entreno/${d.id}"><span class="tk-c" aria-hidden="true">${ic(s === 2 ? 'check' : s === 1 ? 'reset' : d.bad ? 'wrench' : 'terminal', 'sm')}</span><span class="tk-q">${plain(tx(d.q)).replace(/[&<>]/g, c => esc(c))}</span><span class="vh">, ${tx(TRAIN_TXT[s])}</span></a></li>`; }).join('')}</ol>
  </section>`;
}
function viewTrain(main) {
  const p = trainProgress(), nx = nextDrill(), fixes = DRILLS.filter(d => d.bad).length;
  main.innerHTML = `<div class="wrap page tr">
    <div class="sec-h"><p class="eyebrow">${t('train')}</p><h1>${L('Entreno de filtros', 'Filter training')}</h1><p class="muted">${L(`${DRILLS.length} ejercicios cortos para que los filtros te salgan solos. Tecleas el filtro, pulsas Enter y se comprueba contra la captura. En ${fixes} de ellos el filtro ya está escrito, pero roto: hay que encontrar qué falta o qué sobra.`, `${DRILLS.length} short exercises until filters come naturally. Type the filter, press Enter and it is checked against the capture. In ${fixes} of them the filter is already written, but broken: find what is missing or what should not be there.`)}</p></div>
    <div class="tr-sum card">
      <div class="tr-n"><p class="stat-v"><span class="num">${p.done}</span> / ${p.total}</p><p class="stat-l">${L('ejercicios hechos', 'exercises done')}</p></div>
      <div class="tr-m"><div class="meter ${p.clean === p.total ? 'full' : ''}" role="progressbar" aria-label="${L('Progreso del Entreno', 'Training progress')}" aria-valuemin="0" aria-valuemax="${p.total}" aria-valuenow="${p.done}"><i></i></div>
        <p class="sm muted">${L(`${p.clean} sin ayuda · ${p.review} para repasar`, `${p.clean} without help · ${p.review} to review`)}</p></div>
      <a class="btn primary" href="#/entreno/${nx.id}">${ic('play')}${p.done === 0 ? L('Empezar', 'Start') : p.clean === p.total ? L('Repetir desde el principio', 'Repeat from the start') : p.done === p.total ? L('Repasar', 'Review') : L('Continuar', 'Continue')}</a>
    </div>
    <div class="tr-f">
      <div class="seg" role="tablist" aria-label="${L('Qué ejercicios ver', 'Which exercises to show')}">
        <button type="button" role="tab" id="trt-all" aria-controls="tr-list" aria-selected="true" data-v="all">${ic('list', 'sm')}${L('Todos', 'All')}</button>
        <button type="button" role="tab" id="trt-todo" aria-controls="tr-list" aria-selected="false" tabindex="-1" data-v="0">${ic('target', 'sm')}${L('Sin hacer', 'Not done')} <span class="num">${p.total - p.done}</span></button>
        <button type="button" role="tab" id="trt-rev" aria-controls="tr-list" aria-selected="false" tabindex="-1" data-v="1">${ic('reset', 'sm')}${L('Repasar', 'Review')} <span class="num">${p.review}</span></button>
      </div>
    </div>
    <div id="tr-list" role="tabpanel" aria-labelledby="trt-all"><div class="tkgrid">${DRILL_LEVELS.map(levelCard).join('')}</div><p class="tr-none card muted" hidden></p></div>
  </div>${siteFooter()}`;
  const seg = $('.seg', main), lq = liquidTabs(seg), tabs = $$('[role=tab]', seg), none = $('.tr-none', main);
  const pick = b => {
    tabs.forEach(x => { x.setAttribute('aria-selected', String(x === b)); x.tabIndex = x === b ? 0 : -1; }); lq.move();
    $('#tr-list', main).setAttribute('aria-labelledby', b.id);
    let n = 0;
    $$('.tk', main).forEach(c => { let k = 0; $$('li', c).forEach(li => { const show = b.dataset.v === 'all' || li.dataset.s === b.dataset.v; li.hidden = !show; k += show; }); c.hidden = !k; n += k; });
    none.hidden = n > 0;
    none.textContent = b.dataset.v === '1' ? L('Nada que repasar. Aquí aparecen los ejercicios que resuelvas con pistas o viendo la solución.', 'Nothing to review. Exercises you solve with hints or after seeing the solution show up here.') : L('No te queda ninguno sin hacer.', 'None left to do.');
  };
  seg.addEventListener('click', e => { const b = e.target.closest('[role=tab]'); if (b) pick(b); });
  seg.addEventListener('keydown', e => { if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return; const i = tabs.indexOf(document.activeElement), b = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; pick(b); b.focus(); });
  lq.move();
  return () => lq.destroy();
}

function viewDrill(main, { id }) {
  const d = drillById(id), lv = drillLevel(d), li = DRILL_LEVELS.indexOf(lv), ds = DRILLS.filter(x => x.id[0] === lv.id), i = DRILLS.indexOf(d);
  const next = DRILLS[i + 1], hints = drillHints(d, LANG), goNext = () => { location.hash = next ? `#/entreno/${next.id}` : '#/entreno'; };
  main.innerHTML = `<div class="dr">
    <header class="dr-h wrap-wide">
      <a class="back sm" href="#/entreno">${ic('chevL', 'sm')}${L('Entreno de filtros', 'Filter training')}</a>
      <div class="dr-t"><h1>${L('Nivel', 'Level')} ${li + 1}. ${tx(lv.t)}</h1>
        <nav class="dr-nav" aria-label="${L('Ejercicios del nivel', 'Exercises in this level')}">${ds.map((x, j) => `<a href="#/entreno/${x.id}" data-s="${S.train(x.id)}" ${x === d ? 'aria-current="step"' : ''} aria-label="${L('Ejercicio', 'Exercise')} ${j + 1}, ${tx(TRAIN_TXT[S.train(x.id)])}">${j + 1}</a>`).join('')}</nav></div>
    </header>
    <div class="dr-grid wrap-wide">
      <article class="task card dr-card" data-state="todo" aria-labelledby="dr-q">
        <div class="task-h"><span class="ttype">${ic(d.bad ? 'wrench' : 'terminal', 'sm')}${d.bad ? L('Arregla el filtro', 'Fix the filter') : L('Escribe el filtro', 'Write the filter')}</span><span class="txp dr-st" data-st></span></div>
        <p class="tq" id="dr-q">${md(tx(d.q))}</p>
        ${d.bad ? `<p class="dr-bad"><span class="sm muted">${L('Está escrito así:', 'It is written like this:')}</span> <code>${esc(d.bad)}</code></p>` : ''}
        <p class="sm muted dr-how">${L('Escríbelo en la barra de filtros y pulsa', 'Type it in the filter bar and press')} <kbd>Enter</kbd>.</p>
        <div class="task-fb" aria-live="polite"></div>
        <div class="task-hints"></div>
        <div class="dr-foot">
          <button class="btn sm ghost" type="button" data-hint>${ic('hint', 'sm')}<span></span></button>
          <button class="btn sm ghost" type="button" data-sol>${ic('eye', 'sm')}${L('Ver la solución', 'See the solution')}</button>
          <span class="grow"></span>
          <button class="btn sm" type="button" data-next>${next ? L('Siguiente', 'Next') : L('Volver al plan', 'Back to the plan')}${ic('chevR', 'sm')}</button>
        </div>
      </article>
      <div class="dr-ws"></div>
    </div>
  </div>`;
  const card = $('.dr-card', main), fb = $('.task-fb', card), hintBtn = $('[data-hint]', card), solBtn = $('[data-sol]', card), nextBtn = $('[data-next]', card);
  let used = 0, sol = false, solved = '';
  const paintHints = isNew => {
    $('.task-hints', card).innerHTML = hints.slice(0, used).map((h, k) => `<p class="hint">${ic('hint', 'sm')}<span><strong>${t('hint')} ${k + 1}:</strong> ${md(h)}</span></p>`).join('') + (sol ? `<p class="hint sol">${ic('eye', 'sm')}<span><strong>${L('Una solución:', 'One solution:')}</strong> <code>${esc(d.sol)}</code><br>${L('Tecléala tú: así se queda. Este ejercicio irá a «Repasar».', 'Type it yourself: that is how it sticks. This exercise will go to “Review”.')}</span></p>` : '');
    if (isNew) { const l = $$('.hint', card).pop(); if (l) l.classList.add('new'); }
    hintBtn.hidden = used >= hints.length || sol || !!solved; $('span', hintBtn).textContent = `${t('hint')} ${used + 1}/${hints.length}`; solBtn.hidden = sol || !!solved;
  };
  const paintState = () => { const s = S.train(d.id); $('[data-st]', card).innerHTML = s ? `${ic(s === 2 ? 'check' : 'reset', 'sm')}${s === 2 ? L('Hecho', 'Done') : L('Para repasar', 'To review')}` : ''; card.dataset.state = s === 2 ? 'done' : 'todo'; const a = $('.dr-nav [aria-current]', main); a.dataset.s = s; a.setAttribute('aria-label', `${L('Ejercicio', 'Exercise')} ${ds.indexOf(d) + 1}, ${tx(TRAIN_TXT[s])}`); };
  const say = (kind, icon, html) => {
    fb.className = `task-fb ${kind}`; fb.innerHTML = `${ic(icon)}<span>${html}</span>`;
    if (kind === 'bad') { card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope'); }
    if (isNarrow()) card.scrollIntoView({ block: 'start', behavior: REDUCED.matches ? 'auto' : 'smooth' });
  };
  const check = (v) => {
    if (solved && v === solved) return goNext();            // Enter otra vez, sin tocar nada: al siguiente
    const r = checkDrill(d, v, ws.pkts, LANG);
    if (r.state === 'empty') { fb.className = 'task-fb'; fb.innerHTML = ''; return; }
    if (r.state === 'cheat') return say('bad', 'info', L('Ese filtro señala los paquetes por su número o su hora: solo sirve en esta captura. Busca qué tienen en común.', 'That filter points at packets by number or time: it only works in this capture. Look for what they have in common.'));
    if (r.state === 'no') return say('bad', 'ko', [r.shown ? L(`Muestra ${r.shown} ${r.shown === 1 ? 'paquete' : 'paquetes'}, pero no son los que se piden.`, `It shows ${r.shown} ${r.shown === 1 ? 'packet' : 'packets'}, but not the right ones.`) : L('No muestra ningún paquete.', 'It shows no packets.'), r.diff.missingText, r.diff.extraText].filter(Boolean).map(esc).join(' '));
    const help = used > 0 || sol, other = drillElsewhere(d, v, capPkts), first = !solved; solved = v;
    S.setTrain(d.id, help ? 1 : 2); paintState(); paintHints();
    if (first) { card.classList.add('just'); }
    say('ok', 'ok', `<strong>${L('Correcto.', 'Correct.')}</strong> ${md(tx(d.why))}${other ? `<br><span class="dr-else">${L(`Ojo: aquí acierta, pero en la captura «${esc(capName(other))}» tu filtro no daría lo mismo que <code>${esc(d.sol)}</code>.`, `Careful: it works here, but in the capture “${esc(capName(other))}” your filter would not give the same as <code>${esc(d.sol)}</code>.`)}</span>` : ''}`);
    nextBtn.classList.add('primary'); nextBtn.title = L('Enter otra vez también vale', 'Pressing Enter again also works');
    $('.dr-how', card).innerHTML = `${L('Pulsa', 'Press')} <kbd>Enter</kbd> ${next ? L('otra vez para ir al siguiente.', 'again to go to the next one.') : L('otra vez para volver al plan.', 'again to go back to the plan.')}`;
  };
  hintBtn.onclick = () => { used++; paintHints(true); };
  solBtn.onclick = () => { sol = true; paintHints(true); ws.$.input.focus(); };
  nextBtn.onclick = goNext;
  const ws = new Workspace($('.dr-ws', main), { raw: SCENARIOS[d.cap](), name: capName(d.cap), filter: d.bad || '', coach: 'nofix', onFilter: v => check(v) });
  CUR_WS = ws;
  ws.$.input.setAttribute('aria-describedby', `dr-q ${ws.$.input.getAttribute('aria-describedby')}`);
  paintHints(); paintState();
  if (!isNarrow()) setTimeout(() => { if (ws.host.isConnected) ws.focusQuiet(); }, 0);
  return () => { ws.destroy(); CUR_WS = null; };
}
