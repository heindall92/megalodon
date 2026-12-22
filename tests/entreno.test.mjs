// Megalodon · asistente de filtros y Entreno: cada ejercicio con su solución comprobada contra la captura.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadEngine } from './load.mjs';
const E = loadEngine();
const cache = {}, cap = k => (cache[k] ??= E.dissectAll(E.SCENARIOS[k]()).pkts);
const nos = (k, f) => E.applyFilter(cap(k), f).map(p => p.no);
const ids = (f, k) => E.coachNotes(f, cap(k)).map(n => n.id);
const fix = (f, k, id) => E.coachNotes(f, cap(k)).find(n => n.id === id)?.fix;

test('Entreno: 64 ejercicios, 8 por nivel, con textos en los dos idiomas', () => {
  assert.equal(E.DRILLS.length, 64);
  assert.equal(new Set(E.DRILLS.map(d => d.id)).size, 64);
  for (const l of E.DRILL_LEVELS) assert.equal(E.DRILLS.filter(d => d.id[0] === l.id).length, 8, l.id);
  for (const d of E.DRILLS) for (const k of ['q', 'why']) { assert.equal(d[k].length, 2, `${d.id}.${k}`); assert.notEqual(d[k][0], d[k][1], `${d.id}.${k} sin traducir`); }
});
test('Entreno: cada solución acierta y enseña algo, pero no todo', () => {
  for (const d of E.DRILLS) {
    const n = nos(d.cap, d.sol).length;
    assert.ok(n > 0 && n < cap(d.cap).length, `${d.id}: ${n} paquetes`);
    assert.equal(E.checkDrill(d, d.sol, cap(d.cap)).state, 'ok', d.id);
    assert.ok(!E.coachNotes(d.sol, cap(d.cap)).some(x => x.k === 'warn'), `${d.id}: el asistente avisa contra la solución`);
    assert.equal(E.drillElsewhere(d, d.sol, cap), null, d.id);
  }
});
test('Entreno: los filtros rotos lo están de verdad y se explica por qué', () => {
  const broken = E.DRILLS.filter(d => d.bad);
  assert.equal(broken.length, 16);
  for (const d of broken) {
    const r = E.checkDrill(d, d.bad, cap(d.cap));
    assert.ok(['bad', 'no'].includes(r.state), `${d.id}: ${r.state}`);
    assert.ok(r.error || r.diff.missingText || r.diff.extraText, `${d.id} sin explicación`);
  }
});
test('Entreno: las pistas no regalan los valores y existen en los dos idiomas', () => {
  for (const d of E.DRILLS) for (const lang of ['es', 'en']) {
    const h = E.drillHints(d, lang);
    assert.ok(h.length >= 1 && h.length <= 2, d.id);
    assert.ok(!h.some(x => /undefined/.test(x)), d.id);
    for (const [, v] of d.sol.matchAll(/"([^"]+)"/g)) assert.ok(!h.join().includes(v), `${d.id} enseña «${v}»`);
  }
});
test('Entreno: vale cualquier filtro equivalente, no los atajos por número de paquete', () => {
  const by = id => E.DRILLS.find(d => d.id === id), run = (id, f) => E.checkDrill(by(id), f, cap(by(id).cap));
  assert.equal(run('c3', 'tcp.flags == 0x002').state, 'ok');
  assert.equal(run('d4', 'http.response.code in {300..399}').state, 'ok');
  assert.equal(run('c1', 'frame.number in {18, 19}').state, 'cheat');
  assert.equal(run('c1', '').state, 'empty');
  assert.equal(run('c1', 'tcp.port ==').state, 'bad');
  assert.equal(E.drillElsewhere(by('h3'), 'http.request && tcp.port == 8080 && ip.dst == 203.0.113.66', cap), null);
  assert.ok(E.drillElsewhere(by('c1'), 'tcp.stream == 1', cap), 'acertar por casualidad se avisa');
});

test('asistente: explica el filtro en los dos idiomas', () => {
  const ex = (f, l) => E.explainFilter(E.parseFilter(f).ast, l);
  assert.equal(ex('http.request && ip.src == 192.168.56.10', 'es'), 'es una petición HTTP y además la IP de origen es 192.168.56.10.');
  assert.equal(ex('http.request && ip.src == 192.168.56.10', 'en'), 'is an HTTP request and the source IP is 192.168.56.10.');
  assert.equal(ex('tcp.flags.syn == 1 && tcp.flags.ack == 0', 'es'), 'lleva SYN y además no lleva ACK.');
  assert.equal(ex('dns.flags.rcode == 3', 'es'), 'el código de respuesta DNS es 3 (NXDOMAIN, no existe).');
  assert.equal(ex('ip.dst == 192.168.56.0/24', 'es'), 'la IP de destino es 192.168.56.0/24.');
  assert.equal(ex('eth.src == 08:00:27:66:6e:6e', 'es'), 'la MAC de origen es 08:00:27:66:6e:6e.');
  assert.match(ex('http && (dns || arp)', 'es'), /HTTP y además \(lleva DNS o bien lleva ARP\)/);
  for (const [f, ty] of E.FIELD_DEFS) for (const l of ['es', 'en']) {
    const s = ex(ty === 'b' ? `${f} == 1` : f, l);
    assert.ok(s.length > 5 && !/undefined|null/.test(s), `${f}: ${s}`);
    if (ty !== 'p') assert.ok(E.F_NAMES[f] || E.F_BOOLS[f], `${f} no tiene nombre`);
    else if (!['frame', 'urlencoded-form'].includes(f)) assert.ok(E.PROTO_NAMES[f], `${f} no tiene nombre`);
  }
});
test('asistente: avisa de los errores clásicos y propone un filtro que funciona', () => {
  assert.equal(fix('host 192.168.56.20 and port 80', 'm1', 'bpf'), 'ip.addr == 192.168.56.20 && tcp.port == 80');
  assert.equal(E.bpfToDisplay('udp dst port 53'), 'udp.dstport == 53');
  assert.equal(E.bpfToDisplay('src net 192.168.56.0/24'), 'ip.src == 192.168.56.0/24');
  assert.equal(E.bpfToDisplay('tcp.port == 80'), null);
  assert.equal(fix('192.168.56.20', 'm1', 'bpf'), 'ip.addr == 192.168.56.20');
  assert.equal(fix("http.request.method == 'GET'", 'm2', 'quotes'), 'http.request.method == "GET"');
  assert.equal(fix('POST', 'm2', 'method'), 'http.request.method == "POST"');
  assert.equal(fix('tcp.flags.syn', 'm1', 'bool'), 'tcp.flags.syn == 1');
  assert.deepEqual([...ids('http.request', 'm2')], []);
  assert.deepEqual([...ids('http || dns && arp', 'm1')], ['mix']);
  assert.deepEqual([...ids('http || (dns && arp)', 'm1')], []);
  assert.equal(fix('tcp.port == 21 && tcp.port == 80', 'm6', 'contra'), 'tcp.port in {21, 80}');
  assert.deepEqual([...ids('tcp.port == 80 && tcp.port == 40112', 'm2')], [], 'cliente y servidor: es correcto');
  assert.equal(fix('ip.addr != 192.168.56.1', 'm1', 'ne'), '!(ip.addr == 192.168.56.1)');
  assert.equal(fix('eth.src != 08:00:27:00:00:01 ', 'm1', 'ne'), undefined);
  assert.equal(fix('http.user_agent == "Firefox"', 'm2', 'partial'), 'http.user_agent contains "Firefox"');
  assert.equal(fix('http.request.uri contains "admin|login"', 'm6', 'regex'), 'http.request.uri matches "admin|login"');
  assert.equal(fix('ip.src == 192.168.56.10 || ip.dst == 192.168.56.10', 'm1', 'both'), 'ip.addr == 192.168.56.10');
  assert.equal(fix('tcp.port == 80 || tcp.port == 443', 'm5', 'set'), 'tcp.port in {80, 443}');
  assert.deepEqual([...ids('tcp && http', 'm2')], ['extra']);
  assert.equal(fix('http.request.uri contains "admin"', 'm6', 'uri'), 'http.request && http.request.uri contains "admin"');
  assert.deepEqual([...ids('kerberos', 'm1')], ['absent']);
  assert.deepEqual([...ids('eth', 'm1')], ['all']);
  assert.deepEqual([...ids('http && dns', 'm1')], ['zero']);
  // toda propuesta es válida y da algo distinto de lo que había
  for (const d of E.DRILLS.filter(x => x.bad)) for (const n of E.coachNotes(d.bad, cap(d.cap))) if (n.fix) assert.ok(E.parseFilter(n.fix).ok, `${d.id}: ${n.fix}`);
});
test('asistente: dice qué tienen en común los paquetes que sobran o faltan', () => {
  const diff = (k, a, b, l) => E.coachDiff(cap(k), nos(k, a), nos(k, b), l);
  assert.match(diff('m6', 'http.request.uri contains "admin"', 'http.request && http.request.uri contains "admin"').extraText, /Te sobran 2 \(todos son respuestas HTTP/);
  assert.match(diff('m1', 'ip', 'ip || arp').missingText, /Te faltan 4 \(todos son paquetes ARP/);
  assert.match(diff('m1', 'ip', 'ip || arp', 'en').missingText, /4 are missing \(all of them ARP packets/);
  assert.equal(diff('m1', 'arp', 'arp').ok, true);
});

test('filtros: rechaza lo que Wireshark rechaza (comprobado con tshark 4.2)', () => {
  for (const f of ['tcp.port == http', 'ip.addr == "192.168.56.20"', 'tcp.port EQ 80', 'tcp AND http', 'tcp & http', 'http.response.code == 200.0', 'tcp.port == 65536', 'ip.ttl == 256']) assert.equal(E.parseFilter(f).ok, false, f);
  assert.ok(nos('m2', 'tcp contains "GET"').length > 5);
  assert.deepEqual([...nos('m2', 'tcp contains 47:45:54')], [...nos('m2', 'tcp contains "GET"')], 'bytes en hexadecimal');
});
test('disección: suites del Client Hello, estado NT solo en respuestas y avisos de análisis TCP', () => {
  assert.equal(nos('m5', 'tls.handshake.type == 1 && tls.handshake.ciphersuite').length, 2);
  assert.ok(cap('m7').filter(p => p.f['smb2.nt_status']).every(p => p.f['ip.src'][0] === '192.168.56.30'));
  assert.deepEqual([...nos('m2', 'tcp.analysis.flags')], [11]);
});

test('acentos: texto ≥ 7:1 en claro y oscuro, y la tinta sobre el acento también', () => {
  const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8'), app = readFileSync(new URL('../src/app/10-state.js', import.meta.url), 'utf8');
  const names = app.match(/const ACCENTS = \[([^\]]+)\]/)[1].match(/[a-z]+/g);
  const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const val = sel => { const b = css.slice(css.indexOf(`\n${sel} {`)); const g = n => b.match(new RegExp(`--${n}: (#[0-9a-f]{6})`))[1]; return { a: g('accent'), ink: g('accent-ink') }; };
  for (const n of names) for (const [th, sfs] of [['dark', ['#0b0d11', '#12151b', '#1a1e26']], ['light', ['#ffffff', '#f3f5f8', '#eef1f5']]]) {
    const v = val(n === 'azul' ? (th === 'dark' ? ':root' : "[data-theme='light']") : `${th === 'light' ? "[data-theme='light']" : ''}[data-accent='${n}']`);
    for (const s of sfs) assert.ok(cr(v.a, s) >= 7, `${n} ${th} sobre ${s}: ${cr(v.a, s).toFixed(2)}`);
    assert.ok(cr(v.ink, v.a) >= 7, `${n} ${th}, tinta: ${cr(v.ink, v.a).toFixed(2)}`);
  }
});
test('iconos: todos los que pide la interfaz existen', () => {
  const rd = f => readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8');
  const have = new Set([...rd('app/00-iconos.js').matchAll(/"([a-zA-Z]+)":"</g)].map(m => m[1]));
  const files = ['05-i18n', '10-state', '20-ui', '25-pinui', '30-workspace', '40-dialogs', '45-ladder', '50-views', '55-entreno', '60-perfil', '80-fx', '85-search', '90-shell'].map(f => rd(`app/${f}.js`)).join('\n');
  const used = new Set([...files.matchAll(/\bic\('([a-zA-Z]+)'/g)].map(m => m[1]));
  for (const m of [...E.MODULES.map(x => x.icon), ...E.DRILL_LEVELS.map(x => x.i), 'list', 'filter', 'target', 'terminal']) used.add(m);
  assert.deepEqual([...used].filter(n => !have.has(n)), []);
});
