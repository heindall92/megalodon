// Megalodon · contraste con el tshark de verdad: mismos paquetes para cada filtro del curso, la chuleta y el Entreno.
// Uso: node tests/tshark.mjs   (necesita tshark; si no está instalado, avisa y sale sin fallar)
import { execFile } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir, cpus } from 'node:os';
import { join } from 'node:path';
import { loadEngine } from './load.mjs';
const E = loadEngine();
const run = a => new Promise(r => execFile('tshark', a, { maxBuffer: 1e8 }, (e, out, err) => r({ out, err, code: e ? e.code ?? 1 : 0 })));
const ver = await run(['-v']);
if (ver.code === 'ENOENT') { console.log('tshark no está instalado: contraste omitido'); process.exit(0); }
const [, M, m] = ver.out.match(/(\d+)\.(\d+)/).map(Number), dir = mkdtempSync(join(tmpdir(), 'megalodon-')), caps = {};
for (const k of Object.keys(E.SCENARIOS)) { const raw = E.SCENARIOS[k](), file = join(dir, `${k}.pcapng`); writeFileSync(file, E.writePcapng(raw)); caps[k] = { file, pkts: E.dissectAll(raw).pkts }; }
const jobs = new Map(), add = (k, f) => jobs.set(`${k}\t${f}`, [k, f]);
for (const x of E.MODULES) { x.lessons.forEach(l => (l.try || []).forEach(([f]) => add(x.cap, f))); x.tasks.forEach(q => ['ref', 'match', 'proof', 'allow'].forEach(p => q[p] && add(x.cap, q[p]))); }
for (const d of E.DRILLS) { add(d.cap, d.sol); if (d.bad) add(d.cap, d.bad); }
const cheats = E.CHEATS.flatMap(g => g.items.map(i => i[0])).filter(f => E.parseFilter(f).ok);
for (const k of Object.keys(caps)) cheats.forEach(f => add(k, f));
// Hasta Wireshark 4.2 la ruta en las respuestas era http.response_for.uri; desde 4.4 es http.request.uri, y Megalodon sigue a la 4.4
const old = M < 4 || (M === 4 && m < 4), byVersion = f => old && /http\.request\.(uri|full_uri)/.test(f);
const queue = [...jobs.values()], total = queue.length, bad = [];
let known = 0;
await Promise.all(Array.from({ length: Math.max(2, cpus().length) }, async () => {
  for (let j; (j = queue.shift());) {
    const [k, f] = j, mine = E.applyFilter(caps[k].pkts, f), r = await run(['-r', caps[k].file, '-Y', f, '-T', 'fields', '-e', 'frame.number']);
    const ts = r.code ? 'error' : r.out.trim().split('\n').filter(Boolean).join(), mg = mine ? mine.map(p => p.no).join() : 'error';
    if (ts === mg) continue;
    if (byVersion(f) && mine && mine.filter(p => !p.f['http.response']).map(p => p.no).join() === ts) { known++; continue; }
    bad.push(`${k}  ${f}\n    tshark: ${ts.slice(0, 100) || 'nada'}\n    Megalodon: ${mg.slice(0, 100) || 'nada'}`);
  }
}));
console.log(`tshark ${M}.${m}: ${total} filtros, ${total - bad.length} iguales${known ? ` (${known} solo cambian por la versión de Wireshark)` : ''}, ${bad.length} distintos`);
if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
