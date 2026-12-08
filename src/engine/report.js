/* Megalodon · informe DFIR y reglas sugeridas desde los indicadores de una captura.
   Sin DOM y sin red: todo se genera en el navegador. Los datos de la captura se tratan
   como hostiles y se sanean para Markdown, YAML y Suricata. Las reglas son sugerencias
   para revisar, no veredictos ni mapeos MITRE. */
const REPORT_MAX_INDICATORS = 25;

function reportClean(value, max = 180) {
  const s = String(value ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim();
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}
function reportMd(value, max = 180) {
  return reportClean(value, max).replace(/([\\`*_[\]<>|])/g, '\\$1');
}
function reportHost(value) {
  let host = String(value ?? '').trim().toLowerCase().replace(/\.$/, '');
  if (host.startsWith('[')) return '';
  host = host.split(':')[0].replace(/\.$/, '');
  if (!host || host.length > 253 || !/^[a-z0-9.-]+$/.test(host)) return '';
  const labels = host.split('.');
  if (labels.some(label => !label || label.length > 63 || label.startsWith('-') || label.endsWith('-'))) return '';
  if (/^\d+$/.test(labels[labels.length - 1])) return '';
  return host;
}
function reportFieldValues(pkts, field) {
  const out = [];
  for (const p of pkts) for (const value of (p.f && p.f[field]) || []) out.push({ value, no: p.no });
  return out;
}
function captureIndicators(pkts, limit = REPORT_MAX_INDICATORS) {
  const collect = field => {
    const byHost = new Map();
    for (const item of reportFieldValues(pkts, field)) {
      const host = reportHost(item.value);
      if (!host) continue;
      const found = byHost.get(host) || byHost.set(host, { value: host, count: 0, packets: [] }).get(host);
      found.count++;
      if (found.packets.length < 5 && !found.packets.includes(item.no)) found.packets.push(item.no);
    }
    return [...byHost.values()]
      .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value))
      .slice(0, Math.max(0, limit));
  };
  return {
    dns: collect('dns.qry.name'),
    tls: collect('tls.handshake.extensions_server_name'),
    http: collect('http.host'),
  };
}
function reportCount(pkts, predicate) {
  const packets = [];
  for (const p of pkts) if (predicate(p)) packets.push(p.no);
  return { count: packets.length, packets: packets.slice(0, 8) };
}
function reportTop(pkts, keyOf, limit = 10) {
  const byKey = new Map();
  for (const p of pkts) {
    const key = keyOf(p);
    if (!key) continue;
    const found = byKey.get(key) || byKey.set(key, { value: key, count: 0, bytes: 0 }).get(key);
    found.count++; found.bytes += p.len || 0;
  }
  return [...byKey.values()].sort((a, b) => b.count - a.count || b.bytes - a.bytes || String(a.value).localeCompare(String(b.value))).slice(0, limit);
}
function reportIso(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0 || seconds > 4102444800) return '';
  return new Date(seconds * 1000).toISOString().replace('.000Z', 'Z');
}
function reportTable(headers, rows, empty) {
  if (!rows.length) return empty;
  return [`| ${headers.join(' | ')} |`, `| ${headers.map(() => '---').join(' | ')} |`, ...rows].join('\n');
}
function captureReport(pkts, opts = {}) {
  const en = opts.lang === 'en';
  const L = (es, english) => en ? english : es;
  const name = reportMd(opts.name || L('captura', 'capture'), 180) || L('captura', 'capture');
  const indicators = captureIndicators(pkts);
  const bytes = pkts.reduce((sum, p) => sum + (p.len || 0), 0);
  const times = pkts.map(p => p.t).filter(Number.isFinite);
  const start = times.length ? Math.min(...times) : 0, end = times.length ? Math.max(...times) : 0;
  const duration = Math.max(0, end - start);
  const scope = opts.scope === 'filtered'
    ? L(`solo los paquetes mostrados${opts.filter ? ` con el filtro \`${reportClean(opts.filter, 160).replace(/`/g, "'")}\`` : ''}`,
        `displayed packets only${opts.filter ? ` with filter \`${reportClean(opts.filter, 160).replace(/`/g, "'")}\`` : ''}`)
    : L('captura completa', 'full capture');
  const protocols = reportTop(pkts, p => p.proto || 'Ethernet');
  const ends = typeof endpoints === 'function' ? endpoints(pkts).slice(0, 10) : [];
  const conv = typeof conversations === 'function' ? conversations(pkts) : { tcp: [], udp: [] };
  const conversationsTop = [...(conv.tcp || []), ...(conv.udp || [])]
    .sort((a, b) => b.bytes - a.bytes || b.pkts - a.pkts).slice(0, 10);
  const requests = reportTop(pkts.filter(p => p.f && p.f['http.request']), p => {
    const method = reportClean((p.f['http.request.method'] || [''])[0], 16).toUpperCase();
    const host = reportHost((p.f['http.host'] || [''])[0]) || reportClean(p.dst || '', 80);
    const uri = reportClean((p.f['http.request.uri'] || ['/'])[0], 180).split(/[?#]/)[0] || '/';
    return method ? `${method} ${host}${uri.startsWith('/') ? uri : `/${uri}`}` : '';
  }, 20);
  const expert = typeof expertInfo === 'function' ? expertInfo(pkts) : { items: [], count: {} };
  const sevLabel = sev => en ? sev : ({ error: 'error', warn: 'aviso', note: 'nota', chat: 'chat' }[sev] || sev);
  const expertRows = expert.items.filter(item => item.sev !== 'chat').slice(0, 12)
    .map(item => `| ${reportMd(sevLabel(item.sev))} | ${reportMd(item.proto)} | ${reportMd(item.summary)} | ${item.nos.length} | ${item.nos.slice(0, 8).join(', ')} |`);
  const creds = typeof credentials === 'function' ? credentials(pkts) : [];
  const credByProto = reportTop(creds.map(c => ({ proto: c.proto, len: 0 })), c => c.proto, 10);
  const signals = [];
  const addSignal = (label, found, advice) => {
    if (found.count) signals.push(`- **${label}:** ${found.count} ${found.count === 1 ? L('paquete', 'packet') : L('paquetes', 'packets')}${found.packets.length ? ` (${L('ej.', 'e.g.')} ${found.packets.join(', ')})` : ''}. ${advice}`);
  };
  if (creds.length) {
    const detail = credByProto.map(item => `${reportMd(item.value)} ×${item.count}`).join(', ');
    const packets = [...new Set(creds.map(c => c.no))].slice(0, 8).join(', ');
    signals.push(`- **${L('Credenciales en claro para revisar', 'Cleartext credentials to review')}:** ${detail}; ${creds.length === 1 ? L('paquete', 'packet') : L('paquetes', 'packets')} ${packets}. ${L('No se incluyen usuarios ni contraseñas en este informe.', 'Usernames and passwords are not included in this report.')}`);
  }
  addSignal(L('HTTP en claro', 'Cleartext HTTP'), reportCount(pkts, p => p.f && p.f['http.request']),
    L('Comprueba si el contenido y el destino eran esperados.', 'Check whether the content and destination were expected.'));
  addSignal(L('Consultas DNS TXT', 'DNS TXT queries'), reportCount(pkts, p => p.f && (p.f['dns.qry.type'] || []).includes(16)),
    L('Pueden ser legítimas; contrástalas con el servicio que las originó.', 'They can be legitimate; compare them with the service that generated them.'));
  addSignal(L('Nombres DNS largos', 'Long DNS names'), reportCount(pkts, p => p.f && (p.f['dns.qry.name'] || []).some(name => String(name).length > 50)),
    L('Revisa si encajan con CDN, telemetría o servicios conocidos antes de concluir nada.', 'Check whether they fit a CDN, telemetry or known services before drawing conclusions.'));
  addSignal('NXDOMAIN', reportCount(pkts, p => p.f && (p.f['dns.flags.rcode'] || []).includes(3)),
    L('Puede indicar dominios caducados, errores de configuración u otra causa.', 'It may indicate expired domains, configuration errors or another cause.'));
  addSignal(L('RST TCP', 'TCP RST'), reportCount(pkts, p => p.f && p.f['tcp.flags.reset'] && p.f['tcp.flags.reset'][0]),
    L('Contrástalos con cierres, rechazos y escaneos esperados en el contexto.', 'Compare them with expected closes, refusals and scans in context.'));
  addSignal(L('Retransmisiones TCP sospechadas', 'Suspected TCP retransmissions'), reportCount(pkts, p => p.f && p.f['tcp.analysis.retransmission']),
    L('Suelen apuntar a pérdida o desorden; no prueban actividad maliciosa.', 'They usually point to loss or reordering; they do not prove malicious activity.'));
  const indicatorRows = (items) => items.map(item => `| ${reportMd(item.value)} | ${item.count} | ${item.packets.join(', ')} |`);
  const allIndicators = [...indicators.dns, ...indicators.tls, ...indicators.http];
  const lines = [
    `# ${L('Informe DFIR de captura', 'Capture DFIR report')} — ${name}`,
    '',
    `> ${L('Generado localmente por Megalodon. Puede contener IP, dominios y rutas de la captura: trátalo como material sensible. Las señales son pistas para revisar, no veredictos.', 'Generated locally by Megalodon. It may contain IP addresses, domains and paths from the capture: treat it as sensitive material. Signals are leads to review, not verdicts.')}`,
    '',
    `## ${L('Resumen', 'Summary')}`,
    '',
    `| ${L('Campo', 'Field')} | ${L('Valor', 'Value')} |`,
    '| --- | --- |',
    `| ${L('Captura', 'Capture')} | ${name} |`,
    `| ${L('Alcance', 'Scope')} | ${reportMd(scope, 220)} |`,
    `| ${L('Paquetes', 'Packets')} | ${pkts.length} |`,
    `| Bytes | ${bytes} |`,
    `| ${L('Duración (s)', 'Duration (s)')} | ${duration.toFixed(3)} |`,
  ];
  if (reportIso(start)) lines.push(`| ${L('Inicio UTC', 'Start UTC')} | ${reportIso(start)} |`);
  if (reportIso(end)) lines.push(`| ${L('Fin UTC', 'End UTC')} | ${reportIso(end)} |`);
  lines.push('', `## ${L('Protocolos principales', 'Top protocols')}`, '',
    reportTable([L('Protocolo', 'Protocol'), L('Paquetes', 'Packets'), 'Bytes'],
      protocols.map(item => `| ${reportMd(item.value)} | ${item.count} | ${item.bytes} |`),
      L('Sin protocolos que resumir.', 'No protocols to summarise.')));
  lines.push('', `## ${L('Endpoints principales', 'Top endpoints')}`, '',
    reportTable(['IP', L('Paquetes', 'Packets'), 'Bytes', 'TX', 'RX'],
      ends.map(item => `| ${reportMd(item.addr)} | ${item.pkts} | ${item.bytes} | ${item.tx} | ${item.rx} |`),
      L('Sin endpoints IPv4 que resumir.', 'No IPv4 endpoints to summarise.')));
  lines.push('', `## ${L('Conversaciones principales', 'Top conversations')}`, '',
    reportTable([L('Conversación', 'Conversation'), L('Paquetes', 'Packets'), 'Bytes'],
      conversationsTop.map(item => `| ${reportMd(`${item.a}:${item.pa} <-> ${item.b}:${item.pb}`)} | ${item.pkts} | ${item.bytes} |`),
      L('Sin conversaciones TCP/UDP que resumir.', 'No TCP/UDP conversations to summarise.')));
  for (const [title, items] of [
    [L('Consultas DNS', 'DNS queries'), indicators.dns],
    ['TLS SNI', indicators.tls],
    [L('Hosts HTTP', 'HTTP hosts'), indicators.http],
  ]) {
    lines.push('', `## ${title}`, '',
      reportTable([L('Indicador', 'Indicator'), L('Veces', 'Count'), L('Paquetes (ej.)', 'Packets (e.g.)')],
        indicatorRows(items), L('Sin indicadores válidos.', 'No valid indicators.')));
  }
  lines.push('', `## ${L('Peticiones HTTP relevantes', 'Relevant HTTP requests')}`, '',
    `_${L('Se omite la cadena de consulta para no filtrar tokens por accidente.', 'Query strings are omitted to avoid leaking tokens by accident.')}_`, '',
    reportTable([L('Petición', 'Request'), L('Veces', 'Count')],
      requests.map(item => `| ${reportMd(item.value, 220)} | ${item.count} |`),
      L('Sin peticiones HTTP.', 'No HTTP requests.')));
  lines.push('', `## ${L('Información experta resumida', 'Expert information summary')}`, '',
    `- ${L('Error', 'Error')}: ${expert.count.error || 0} · ${L('Aviso', 'Warning')}: ${expert.count.warn || 0} · ${L('Nota', 'Note')}: ${expert.count.note || 0} · Chat: ${expert.count.chat || 0}`, '',
    reportTable([L('Severidad', 'Severity'), L('Protocolo', 'Protocol'), L('Mensaje', 'Message'), L('Veces', 'Count'), L('Paquetes (ej.)', 'Packets (e.g.)')],
      expertRows, L('Sin avisos, notas ni errores que listar.', 'No warnings, notes or errors to list.')));
  lines.push('', `## ${L('Señales para revisar', 'Signals to review')}`, '',
    ...(signals.length ? signals : [`- ${L('Sin señales destacadas con las comprobaciones de este informe.', 'No standout signals from the checks in this report.')}`]));
  lines.push('', `## ${L('Indicadores', 'Indicators')}`, '',
    ...(allIndicators.length
      ? [...new Set(allIndicators.map(item => item.value))].sort().map(value => `- ${reportMd(value)}`)
      : [`- ${L('Sin indicadores DNS, SNI u HTTP válidos para reglas.', 'No valid DNS, SNI or HTTP indicators for rules.')}`]));
  lines.push('', `_${L('Las reglas Suricata/Sigma que genera Megalodon son sugerencias derivadas de estos indicadores y requieren revisión y ajuste antes de producción.', 'Suricata/Sigma rules generated by Megalodon are suggestions derived from these indicators and require review and tuning before production.')}_`, '');
  return lines.join('\n');
}
function reportHash(text) {
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b) >>> 0;
  }
  const hex = (h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0')).repeat(2);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}
function detectionRules(pkts, opts = {}) {
  const en = opts.lang === 'en';
  const L = (es, english) => en ? english : es;
  const indicators = captureIndicators(pkts);
  const groups = [
    { key: 'dns', label: 'DNS', items: indicators.dns },
    { key: 'tls', label: 'TLS SNI', items: indicators.tls },
    { key: 'http', label: 'HTTP host', items: indicators.http },
  ];
  const flat = groups.flatMap(group => group.items.map(item => ({ ...item, kind: group.key, label: group.label })));
  const captureName = reportClean(opts.name || '', 120).replace(/[#;]/g, ' ');
  if (!flat.length) {
    const note = L('Sin indicadores DNS, SNI u HTTP válidos: no se generan reglas.', 'No valid DNS, SNI or HTTP indicators: no rules generated.');
    return { count: 0, indicators, suricata: `# Megalodon\n# ${note}\n`, sigma: `# Megalodon\n# ${note}\n` };
  }
  const suricata = [
    '# Megalodon - suggested rules; review and tune before production.',
    ...(captureName ? [`# Capture: ${captureName}`] : []),
    '',
  ];
  flat.forEach((item, index) => {
    const sid = 9100001 + index;
    const msg = `Megalodon suggested ${item.label} ${item.value}`;
    if (item.kind === 'dns') suricata.push(`alert dns $HOME_NET any -> $EXTERNAL_NET any (msg:"${msg}"; dns.query; content:"${item.value}"; nocase; sid:${sid}; rev:1;)`);
    else if (item.kind === 'tls') suricata.push(`alert tls $HOME_NET any -> $EXTERNAL_NET any (msg:"${msg}"; tls.sni; content:"${item.value}"; nocase; sid:${sid}; rev:1;)`);
    else suricata.push(`alert http $HOME_NET any -> $EXTERNAL_NET any (msg:"${msg}"; http.host; content:"${item.value}"; nocase; sid:${sid}; rev:1;)`);
  });
  const times = pkts.map(p => p.t).filter(Number.isFinite);
  const fallbackDate = times.length && reportIso(Math.max(...times)) ? reportIso(Math.max(...times)).slice(0, 10).replace(/-/g, '/') : '1970/01/01';
  const date = /^\d{4}\/\d{2}\/\d{2}$/.test(opts.date || '') ? opts.date : fallbackDate;
  const sigmaDocs = flat.map(item => {
    const field = item.kind === 'dns' ? 'QueryName' : item.kind === 'tls' ? 'DestinationHostname' : 'cs-host';
    const logsource = item.kind === 'dns'
      ? '  category: dns'
      : item.kind === 'tls'
        ? '  category: network_connection'
        : '  category: webserver';
    return [
      `title: 'Megalodon suggested ${item.label} - ${item.value}'`,
      `id: ${reportHash(`${item.kind}:${item.value}`)}`,
      'status: experimental',
      `description: 'Suggested from a Megalodon capture indicator. Review field mapping and tune before production.'`,
      'author: Megalodon',
      `date: ${date}`,
      'logsource:',
      logsource,
      'detection:',
      '  selection_exact:',
      `    ${field}: '${item.value}'`,
      '  selection_subdomain:',
      `    ${field}|endswith: '.${item.value}'`,
      '  condition: 1 of selection_*',
      'level: low',
    ].join('\n');
  });
  return {
    count: flat.length,
    indicators,
    suricata: `${suricata.join('\n')}\n`,
    sigma: `${sigmaDocs.join('\n---\n')}\n`,
  };
}
