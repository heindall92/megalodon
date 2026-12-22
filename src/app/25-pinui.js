/* Megalodon · pestañas líquidas y zona para soltar capturas.
   Adaptado de «Liquid Tabs» y «Dynamic Drop Zone» de Pin UI (MIT, © Rachit Thakur): github.com/shadcn-labs/Pin-UI.
   Reescritos sin React ni Motion: transiciones CSS, colores del tema y movimiento reducido respetado. */

/* Una gota marca la pestaña activa. Son dos manchas que viajan a distinta velocidad bajo un filtro que las funde:
   la que llega antes tira de la otra y el conjunto se estira como un líquido. Solo se anima transform. */
function liquidTabs(seg) {
  if (!$('#lq-goo')) {
    const h = document.createElement('div'); h.className = 'lq-defs'; h.setAttribute('aria-hidden', 'true');
    h.innerHTML = '<svg width="0" height="0" focusable="false"><filter id="lq-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b"/><feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"/></filter></svg>';
    document.body.append(h);
  }
  seg.classList.add('lq');
  const layer = document.createElement('span'); layer.className = 'lq-l'; layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = '<i></i><i></i>'; seg.prepend(layer);
  const blobs = [...layer.children];
  let ready = false;
  const move = () => {
    const on = $('[aria-selected="true"]', seg);
    if (!on || !on.offsetParent) return;
    if (!ready) layer.classList.add('still');
    blobs.forEach(b => { b.style.width = `${on.offsetWidth}px`; b.style.height = `${on.offsetHeight}px`; b.style.transform = `translate(${on.offsetLeft}px, ${on.offsetTop}px)`; });
    if (!ready) { void layer.offsetWidth; layer.classList.remove('still'); ready = true; }
  };
  const ro = new ResizeObserver(() => { ready = false; move(); });
  ro.observe(seg);
  return { move, destroy: () => ro.disconnect() };
}

/* Zona para soltar capturas. En reposo es una tarjeta con anillos discontinuos; al arrastrar un fichero sobre la página
   los anillos se abren en túnel; al soltarlo la tarjeta deja paso a una píldora que dice qué está pasando y cómo acabó.
   onFile(file) devuelve una promesa con { ok, text }. */
const DROP_RINGS = 7;
function dropZone(host, { onFile, over = document }) {
  const id = nextId('dz');
  host.innerHTML = `<div class="dz" data-phase="idle">
      <button class="dz-card" type="button" aria-describedby="${id}-h"><span class="dz-rings" aria-hidden="true">${'<i></i>'.repeat(DROP_RINGS)}</span>
        <span class="dz-ic" aria-hidden="true">${ic('upload')}</span>
        <span class="dz-txt"><b data-t></b><small id="${id}-h">${L('.pcap o .pcapng · hasta 64 MB · no sale de tu equipo', '.pcap or .pcapng · up to 64 MB · never leaves your device')}</small></span></button>
      <p class="dz-pill" role="status" aria-live="polite"><span class="dz-st" aria-hidden="true"></span><span data-p></span></p>
      <input type="file" class="vh" data-file accept=".pcap,.pcapng,.cap,application/vnd.tcpdump.pcap" tabindex="-1" aria-hidden="true">
    </div>`;
  const z = $('.dz', host), file = $('input', z), label = $('[data-t]', z), pill = $('[data-p]', z), st = $('.dz-st', z), btn = $('.dz-card', z);
  const texts = { idle: L('Suelta o elige tu captura', 'Drop or choose your capture'), over: L('Suéltala: se abre aquí mismo', 'Let go: it opens right here') };
  $$('.dz-rings i', z).forEach((r, i) => r.style.setProperty('--k', i));   // la CSP prohíbe style en línea
  let tm = 0, depth = 0, busy = false;
  const phase = p => { z.dataset.phase = p; if (texts[p]) label.textContent = texts[p]; };
  phase('idle');
  const run = async f => {
    if (busy || !f) return;
    busy = true; clearTimeout(tm);
    pill.textContent = L(`Leyendo ${f.name}`, `Reading ${f.name}`); st.innerHTML = ''; phase('busy');
    const t0 = performance.now(), res = await onFile(f);
    const wait = REDUCED.matches ? 0 : Math.max(0, 380 - (performance.now() - t0));   // que la tarjeta termine de cerrarse
    tm = setTimeout(() => {
      st.innerHTML = ic(res.ok ? 'check' : 'x', 'sm'); pill.textContent = res.text; phase(res.ok ? 'done' : 'fail');
      tm = setTimeout(() => { busy = false; pill.textContent = ''; phase('idle'); }, res.ok ? 2200 : 3600);
    }, wait);
  };
  btn.onclick = () => { if (!busy) file.click(); };
  file.onchange = () => { const f = file.files[0]; run(f); file.value = ''; };
  const has = e => e.dataTransfer && [...e.dataTransfer.types].includes('Files');
  const on = {
    dragenter: e => { if (!has(e)) return; e.preventDefault(); depth++; if (!busy) phase('over'); },
    dragover: e => { if (has(e)) e.preventDefault(); },
    dragleave: e => { if (!has(e)) return; if (--depth <= 0) { depth = 0; if (!busy) phase('idle'); } },
    drop: e => { if (!has(e)) return; e.preventDefault(); depth = 0; const f = e.dataTransfer.files[0]; if (f) run(f); else if (!busy) phase('idle'); },
  };
  Object.entries(on).forEach(([k, f]) => over.addEventListener(k, f));
  return { pick: () => btn.click(), destroy: () => { clearTimeout(tm); Object.entries(on).forEach(([k, f]) => over.removeEventListener(k, f)); } };
}
