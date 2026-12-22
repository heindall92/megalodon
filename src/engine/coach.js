/* Megalodon · asistente de filtros: explica con palabras lo que has escrito, avisa de los errores típicos
   (lo que falta y lo que sobra) y describe en qué se parecen los paquetes que te sobran o te faltan.
   Todo sale del árbol del filtro y de la captura abierta. Sin DOM: se prueba en tests/engine.test.mjs. */

/* Nombre de cada campo dentro de una frase: [español, inglés]. Sirve también de descripción en inglés. */
const F_NAMES = {
  'frame.number': ['el número de paquete', 'the packet number'], 'frame.len': ['el tamaño de la trama', 'the frame length'], 'frame.time_relative': ['el segundo desde el inicio', 'the time since the first packet'], 'frame.time_delta': ['el tiempo desde el paquete anterior', 'the time since the previous packet'], 'frame.protocols': ['la pila de protocolos', 'the protocol stack'],
  'eth.addr': ['la MAC de origen o la de destino', 'the source or destination MAC'], 'eth.src': ['la MAC de origen', 'the source MAC'], 'eth.dst': ['la MAC de destino', 'the destination MAC'], 'eth.type': ['el tipo Ethernet', 'the Ethernet type'],
  'arp.opcode': ['la operación ARP', 'the ARP operation'], 'arp.src.hw_mac': ['la MAC del emisor ARP', 'the ARP sender MAC'], 'arp.src.proto_ipv4': ['la IP que dice tener el emisor ARP', 'the IP the ARP sender claims'], 'arp.dst.hw_mac': ['la MAC del destinatario ARP', 'the ARP target MAC'], 'arp.dst.proto_ipv4': ['la IP por la que pregunta ARP', 'the IP ARP asks for'],
  'ip.addr': ['la IP de origen o la de destino', 'the source or destination IP'], 'ip.src': ['la IP de origen', 'the source IP'], 'ip.dst': ['la IP de destino', 'the destination IP'], 'ip.ttl': ['el TTL', 'the TTL'], 'ip.id': ['el identificador IP', 'the IP identification'], 'ip.len': ['la longitud IP', 'the IP length'], 'ip.proto': ['el protocolo que va dentro de IP', 'the protocol inside IP'],
  'icmp.type': ['el tipo ICMP', 'the ICMP type'],
  'udp.port': ['el puerto UDP de origen o el de destino', 'the source or destination UDP port'], 'udp.srcport': ['el puerto UDP de origen', 'the UDP source port'], 'udp.dstport': ['el puerto UDP de destino', 'the UDP destination port'], 'udp.length': ['la longitud UDP', 'the UDP length'], 'udp.stream': ['la conversación UDP', 'the UDP conversation'],
  'tcp.port': ['el puerto TCP de origen o el de destino', 'the source or destination TCP port'], 'tcp.srcport': ['el puerto TCP de origen', 'the TCP source port'], 'tcp.dstport': ['el puerto TCP de destino', 'the TCP destination port'], 'tcp.stream': ['la conversación TCP', 'the TCP conversation'],
  'tcp.seq': ['el número de secuencia', 'the sequence number'], 'tcp.seq_raw': ['el número de secuencia real', 'the raw sequence number'], 'tcp.ack': ['el número de acuse', 'the acknowledgment number'], 'tcp.ack_raw': ['el número de acuse real', 'the raw acknowledgment number'], 'tcp.nxtseq': ['la siguiente secuencia esperada', 'the next expected sequence number'], 'tcp.len': ['la cantidad de datos TCP', 'the TCP data length'], 'tcp.hdr_len': ['la cabecera TCP', 'the TCP header length'],
  'tcp.flags': ['el conjunto de flags TCP', 'the set of TCP flags'], 'tcp.window_size_value': ['la ventana TCP', 'the TCP window'], 'tcp.options.mss_val': ['el MSS', 'the MSS'], 'tcp.payload': ['el contenido del segmento TCP', 'the TCP payload'],
  'dns.id': ['el identificador DNS', 'the DNS transaction ID'], 'dns.flags.rcode': ['el código de respuesta DNS', 'the DNS reply code'], 'dns.qry.name': ['el nombre consultado', 'the queried name'], 'dns.qry.name.len': ['la longitud del nombre consultado', 'the length of the queried name'], 'dns.qry.type': ['el tipo de registro DNS', 'the DNS record type'], 'dns.count.answers': ['el número de respuestas DNS', 'the number of DNS answers'], 'dns.resp.name': ['el nombre de la respuesta DNS', 'the DNS answer name'], 'dns.resp.ttl': ['el tiempo en caché de la respuesta DNS', 'the DNS answer TTL'], 'dns.a': ['la IP de la respuesta DNS', 'the IP in the DNS answer'], 'dns.cname': ['el alias CNAME', 'the CNAME alias'], 'dns.txt': ['el texto TXT', 'the TXT text'],
  'dhcp.option.dhcp': ['el mensaje DHCP', 'the DHCP message type'], 'dhcp.option.hostname': ['el nombre del equipo que pide IP', 'the host name asking for an IP'],
  'http.request.method': ['el método HTTP', 'the HTTP method'], 'http.request.uri': ['la ruta HTTP', 'the HTTP path'], 'http.request.uri.query': ['los parámetros de la URL', 'the URL parameters'], 'http.request.version': ['la versión HTTP', 'the HTTP version'], 'http.request_in': ['el paquete de su petición', 'the packet with its request'], 'http.response_in': ['el paquete de su respuesta', 'the packet with its response'], 'http.time': ['lo que tardó la respuesta', 'the response time'], 'http.request.full_uri': ['la URL completa', 'the full URL'], 'http.response.code': ['el código de estado HTTP', 'the HTTP status code'], 'http.response.phrase': ['el texto del código de estado', 'the HTTP status text'],
  'http.host': ['la cabecera Host', 'the Host header'], 'http.user_agent': ['el User-Agent', 'the User-Agent'], 'http.referer': ['la cabecera Referer', 'the Referer header'], 'http.cookie': ['la cabecera Cookie', 'the Cookie header'], 'http.cookie_pair': ['alguna cookie', 'a cookie pair'], 'http.set_cookie': ['la cabecera Set-Cookie', 'the Set-Cookie header'], 'http.authorization': ['la cabecera Authorization', 'the Authorization header'], 'http.authbasic': ['el usuario y la clave de Basic', 'the Basic user and password'], 'http.www_authenticate': ['la petición de autenticación del servidor', 'the server’s authentication challenge'], 'http.location': ['la cabecera Location', 'the Location header'], 'http.server': ['la cabecera Server', 'the Server header'], 'http.content_type': ['el tipo del cuerpo', 'the content type'], 'http.content_length': ['los bytes del cuerpo', 'the content length'], 'http.file_data': ['el cuerpo HTTP', 'the HTTP body'],
  'urlencoded-form.key': ['el nombre de un campo del formulario', 'a form field name'], 'urlencoded-form.value': ['el valor de un campo del formulario', 'a form field value'],
  'ftp.request.command': ['la orden FTP', 'the FTP command'], 'ftp.request.arg': ['el argumento FTP', 'the FTP argument'], 'ftp.response.code': ['el código de respuesta FTP', 'the FTP response code'],
  'tls.record.opaque_type': ['el tipo opaco TLS', 'the TLS opaque type'], 'tls.record.content_type': ['el tipo de registro TLS', 'the TLS record type'], 'tls.record.version': ['la versión del registro TLS', 'the TLS record version'], 'tls.handshake.type': ['el mensaje del saludo TLS', 'the TLS handshake message'], 'tls.handshake.extensions_server_name': ['el dominio del SNI', 'the SNI domain'], 'tls.handshake.extensions_alpn_str': ['el ALPN', 'the ALPN'], 'tls.handshake.ciphersuite': ['la suite de cifrado', 'the cipher suite'], 'tls.handshake.extensions.supported_version': ['la versión TLS negociada', 'the negotiated TLS version'], 'tls.app_data': ['los datos cifrados', 'the encrypted data'],
  'smb2.cmd': ['la orden SMB2', 'the SMB2 command'], 'smb2.nt_status': ['el estado NT', 'the NT status'], 'smb2.tree': ['el recurso compartido', 'the share'],
  'ntlmssp.messagetype': ['el mensaje NTLM', 'the NTLM message'], 'ntlmssp.auth.username': ['el usuario NTLM', 'the NTLM user'], 'ntlmssp.auth.domain': ['el dominio NTLM', 'the NTLM domain'], 'ntlmssp.auth.hostname': ['el equipo NTLM', 'the NTLM host'], 'ntlmssp.ntlmserverchallenge': ['el reto NTLM del servidor', 'the NTLM server challenge'],
  'kerberos.msg_type': ['el mensaje Kerberos', 'the Kerberos message'], 'kerberos.CNameString': ['el usuario Kerberos', 'the Kerberos client name'], 'kerberos.SNameString': ['el servicio Kerberos', 'the Kerberos service name'], 'kerberos.realm': ['el dominio Kerberos', 'the Kerberos realm'], 'kerberos.etype': ['el cifrado Kerberos', 'the Kerberos encryption type'], 'kerberos.ENCTYPE': ['los cifrados que acepta el cliente Kerberos', 'the encryption types the Kerberos client accepts'],
};
/* Booleanos: [sí ES, no ES, sí EN, no EN]. En los de F_PRESENCE basta el nombre, porque solo existen cuando se cumplen. */
const F_BOOLS = {
  'ip.flags.df': ['no se puede fragmentar', 'se puede fragmentar', 'cannot be fragmented', 'can be fragmented'],
  'tcp.flags.syn': ['lleva SYN', 'no lleva SYN', 'has SYN', 'does not have SYN'], 'tcp.flags.ack': ['lleva ACK', 'no lleva ACK', 'has ACK', 'does not have ACK'], 'tcp.flags.fin': ['lleva FIN', 'no lleva FIN', 'has FIN', 'does not have FIN'], 'tcp.flags.reset': ['lleva RST', 'no lleva RST', 'has RST', 'does not have RST'], 'tcp.flags.push': ['lleva PSH', 'no lleva PSH', 'has PSH', 'does not have PSH'], 'tcp.flags.urg': ['lleva URG', 'no lleva URG', 'has URG', 'does not have URG'],
  'tcp.analysis.flags': ['tiene un aviso de análisis TCP', 'no tiene avisos de análisis TCP', 'has a TCP analysis warning', 'has no TCP analysis warning'], 'tcp.analysis.retransmission': ['es una retransmisión', 'no es una retransmisión', 'is a retransmission', 'is not a retransmission'],
  'dns.flags.response': ['es una respuesta DNS', 'es una consulta DNS', 'is a DNS response', 'is a DNS query'],
  'http.request': ['es una petición HTTP', 'no es una petición HTTP', 'is an HTTP request', 'is not an HTTP request'], 'http.response': ['es una respuesta HTTP', 'no es una respuesta HTTP', 'is an HTTP response', 'is not an HTTP response'],
};
const F_PRESENCE = new Set(['tcp.analysis.flags', 'tcp.analysis.retransmission', 'http.request', 'http.response']);
/* Qué significa cada número: se añade entre paréntesis en la explicación */
const F_VALUES = {
  'arp.opcode': { 1: ['petición', 'request'], 2: ['respuesta', 'reply'] }, 'icmp.type': { 0: ['respuesta de ping', 'echo reply'], 8: ['ping', 'echo request'] }, 'ip.proto': { 1: 'ICMP', 6: 'TCP', 17: 'UDP' }, 'eth.type': { 2048: 'IPv4', 2054: 'ARP' },
  'dns.qry.type': { 1: 'A', 5: 'CNAME', 15: 'MX', 16: 'TXT', 28: 'AAAA' }, 'dns.flags.rcode': { 0: ['sin error', 'no error'], 3: ['NXDOMAIN, no existe', 'NXDOMAIN, no such name'] },
  'tcp.flags': { 2: 'SYN', 4: 'RST', 16: 'ACK', 17: 'FIN+ACK', 18: 'SYN+ACK', 20: 'RST+ACK', 24: 'PSH+ACK' },
  'tls.handshake.type': { 1: 'Client Hello', 2: 'Server Hello' }, 'tls.record.content_type': { 20: 'Change Cipher Spec', 21: ['alerta', 'alert'], 22: 'handshake', 23: ['datos', 'data'] }, 'tls.handshake.extensions.supported_version': { 771: 'TLS 1.2', 772: 'TLS 1.3' },
  'smb2.cmd': { 0: 'Negotiate', 1: 'Session Setup', 3: 'Tree Connect' }, 'smb2.nt_status': { 0: ['éxito', 'success'] }, 'ntlmssp.messagetype': { 1: 'Negotiate', 2: 'Challenge', 3: 'Auth' },
  'kerberos.msg_type': { 10: 'AS-REQ', 11: 'AS-REP', 12: 'TGS-REQ', 13: 'TGS-REP' }, 'kerberos.etype': { 17: 'AES128', 18: 'AES256', 23: ['RC4, débil', 'RC4, weak'] }, 'dhcp.option.dhcp': { 1: 'Discover', 2: 'Offer', 3: 'Request', 5: 'ACK' },
};
const PROTO_NAMES = { eth: 'Ethernet', arp: 'ARP', ip: 'IP', icmp: 'ICMP', udp: 'UDP', tcp: 'TCP', dns: 'DNS', dhcp: 'DHCP', http: 'HTTP', ftp: 'FTP', tls: 'TLS', smb2: 'SMB2', ntlmssp: 'NTLM', json: 'JSON', nbss: 'NetBIOS', kerberos: 'Kerberos' };
const cL = lang => (es, en) => (lang === 'en' ? en : es);
const cPair = (v, lang) => (Array.isArray(v) ? v[lang === 'en' ? 1 : 0] : v);
const fieldText = (name, lang) => { const v = F_NAMES[name]; if (v) return cPair(v, lang); const b = F_BOOLS[name]; if (b) return b[lang === 'en' ? 2 : 0]; return PROTO_NAMES[name] || name; };
const ipText = v => { const s = [24, 16, 8, 0].map(k => (v.ip >>> k) & 255).join('.'); let bits = 0; for (let m = v.mask; m; m = (m << 1) >>> 0) bits++; return bits === 32 ? s : `${s}/${bits}`; };

function valueText(v, field, lang) {
  if (v.field) return fieldText(v.field, lang);
  if (v.ip !== undefined) return ipText(v);
  if (v.n !== undefined) { const nm = F_VALUES[field] && F_VALUES[field][v.n]; const n = field === 'tcp.flags' ? `0x${v.n.toString(16).padStart(3, '0')}` : String(v.n); return nm ? `${n} (${cPair(nm, lang)})` : n; }
  if (v.hex || (FIELDS[field] && FIELDS[field].t === 'mac')) return v.hex || v.s;
  return (lang === 'en' ? `“${v.s}”` : `«${v.s}»`);
}
/* El filtro, en una frase: lo que cumple cada paquete que se muestra. Es texto plano: quien lo pinte tiene que escaparlo. */
function explainFilter(ast, lang = 'es') {
  const T = cL(lang);
  const subj = x => {
    if (x.k !== 'fn') return x.t === 'p' ? T(`el contenido de ${PROTO_NAMES[x.field] || x.field}`, `the ${PROTO_NAMES[x.field] || x.field} content`) : fieldText(x.field, lang);
    const n = fieldText(x.field, lang);
    return { len: T(`la longitud de ${n}`, `the length of ${n}`), count: T(`las veces que aparece ${n}`, `how many times ${n} appears`), lower: T(`${n} en minúsculas`, `${n} in lowercase`), upper: T(`${n} en mayúsculas`, `${n} in uppercase`) }[x.fn].replace(/\bde el\b/g, 'del');
  };
  const go = (n, top) => {
    switch (n.k) {
      case 'and': case 'or': case 'xor': {
        const j = n.k === 'and' ? T(' y además ', ' and ') : n.k === 'or' ? T(' o bien ', ' or ') : T(' o bien (pero no las dos) ', ' or (but not both) ');
        const side = m => { const s = go(m); return (m.k === 'and' || m.k === 'or' || m.k === 'xor') && m.k !== n.k ? `(${s})` : s; };
        return side(n.l) + j + side(n.r);
      }
      case 'not': {
        const x = n.x;
        if (x.k === 'exists' && x.x.t === 'p') return T(`no lleva ${fieldText(x.x.field, lang)}`, `has no ${fieldText(x.x.field, lang)}`);
        if (x.k === 'exists' && F_BOOLS[x.x.field] && F_PRESENCE.has(x.x.field)) return F_BOOLS[x.x.field][lang === 'en' ? 3 : 1];
        return T(`no se cumple esto: (${go(x)})`, `this does not hold: (${go(x)})`);
      }
      case 'exists': {
        if (n.x.k === 'fn') return T(`existe ${subj(n.x)}`, `${subj(n.x)} exists`);
        if (n.x.t === 'p') return T(`lleva ${fieldText(n.x.field, lang)}`, `carries ${fieldText(n.x.field, lang)}`);
        if (F_PRESENCE.has(n.x.field)) return F_BOOLS[n.x.field][lang === 'en' ? 2 : 0];
        if (F_BOOLS[n.x.field]) return T(`existe el campo ${n.x.field}, valga 0 o 1`, `the field ${n.x.field} exists, be it 0 or 1`);
        return T(`existe ${fieldText(n.x.field, lang)}`, `${fieldText(n.x.field, lang)} is present`);
      }
      case 'in': {
        const f = n.x.field, vs = n.set.map(s => (s.lo ? T(`de ${valueText(s.lo, f, lang)} a ${valueText(s.hi, f, lang)}`, `${valueText(s.lo, f, lang)} to ${valueText(s.hi, f, lang)}`) : valueText(s, f, lang)));
        return T(`${subj(n.x)} es uno de estos valores: ${vs.join(', ')}`, `${subj(n.x)} is one of: ${vs.join(', ')}`);
      }
      case 'cmp': {
        const f = n.x.field, s = subj(n.x);
        if (n.op === 'matches') { const re = n.v.source; return T(`${s} encaja con la expresión /${re}/, sin mirar mayúsculas`, `${s} matches /${re}/, ignoring case`); }
        const b = F_BOOLS[f];
        if (b && n.x.k !== 'fn' && n.v.n !== undefined && ['eq', 'ne'].includes(n.op)) return b[((n.op === 'eq') === (n.v.n !== 0) ? 0 : 1) + (lang === 'en' ? 2 : 0)];
        const v = valueText(n.v, f, lang), both = ['ip.addr', 'tcp.port', 'udp.port', 'eth.addr'].includes(f) && n.x.k !== 'fn';
        if (n.op === 'ne' && both) return T(`ni ${s.replace(' o ', ' ni ')} es ${v}`, `neither ${s.replace(' or ', ' nor ')} is ${v}`);
        if (n.op === 'eq' && f === 'tcp.stream') return T(`es de la conversación TCP ${v}`, `belongs to TCP conversation ${v}`);
        const w = { eq: ['es', 'is'], ne: ['no es', 'is not'], all_eq: ['es siempre', 'is always'], any_ne: ['no es siempre', 'is not always'], gt: ['es mayor que', 'is greater than'], lt: ['es menor que', 'is less than'], ge: ['es al menos', 'is at least'], le: ['es como mucho', 'is at most'], contains: ['contiene', 'contains'], bitand: ['tiene encendido algún bit de', 'has some bit set from'] }[n.op];
        return `${s} ${cPair(w, lang)} ${v}`;
      }
    }
    return '';
  };
  const s = go(ast);
  return `${s}.`;
}

/* De la sintaxis de filtro de captura (BPF, la de tcpdump) a la de visualización. Error clásico: son dos idiomas distintos. */
function bpfToDisplay(src) {
  const s = String(src).trim(), ip = '\\d{1,3}(?:\\.\\d{1,3}){3}(?:\\/\\d{1,2})?';
  const lone = s.match(new RegExp(`^${ip}$`)); if (lone) return `ip.addr == ${s}`;
  if (!/\b(host|port|net|portrange)\b/.test(s) || /[=<>"]/.test(s)) return null;
  const side = d => (d ? d.trim() : ''), names = { src: 'src', dst: 'dst' };
  const out = s
    .replace(new RegExp(`\\b(src |dst )?(?:host|net) (${ip})`, 'g'), (_, d, v) => `ip.${names[side(d)] || 'addr'} == ${v}`)
    .replace(/\b(tcp |udp )?(src |dst )?portrange (\d+)-(\d+)/g, (_, p, d, a, b) => `${side(p) || 'tcp'}.${side(d) ? side(d) + 'port' : 'port'} in {${a}..${b}}`)
    .replace(/\b(tcp |udp )?(src |dst )?port (\d+)/g, (_, p, d, v) => `${side(p) || 'tcp'}.${side(d) ? side(d) + 'port' : 'port'} == ${v}`)
    .replace(/\band\b/g, '&&').replace(/\bor\b/g, '||').replace(/\bnot\b/g, '!');
  const r = parseFilter(out); return r.ok ? out : null;
}

const cSame = (a, b) => a.length === b.length && a.every((p, i) => p.no === b[i].no);
const cVal = (v, f) => (f && FIELDS[f].t === 'mac' && v.s ? v.s : v.ip !== undefined ? ipText(v) : v.n !== undefined ? String(v.n) : v.s !== undefined ? `"${v.s}"` : v.field);
const cParts = (n, k) => (n.k === k ? [...cParts(n.l, k), ...cParts(n.r, k)] : [n]);
/* Avisos sobre un filtro: [{ k: 'warn' | 'tip', id, text, fix? }]. «fix» es un filtro que ya se ha comprobado que es válido. */
function coachNotes(src, pkts, lang = 'es') {
  const T = cL(lang), out = [], text = String(src || '').trim();
  if (!text) return out;
  const add = (k, id, es, en, fix) => { if (!out.some(n => n.id === id) && (!fix || parseFilter(fix).ok)) out.push({ k, id, text: T(es, en), fix }); };
  const r = parseFilter(text);
  if (!r.ok) {
    const bpf = bpfToDisplay(text);
    if (bpf) add('warn', 'bpf', 'Eso es sintaxis de filtro de captura (la de tcpdump). En la barra de visualización se escribe así:', 'That is capture filter syntax (tcpdump’s). In the display filter bar it is written like this:', bpf);
    else if (/'[^']*'/.test(text)) add('warn', 'quotes', 'Los textos van entre comillas dobles, no simples:', 'Text goes in double quotes, not single ones:', text.replace(/'([^']*)'/g, '"$1"'));
    else if (/^https\b/.test(text)) add('warn', 'https', 'No hay ningún protocolo «https»: es HTTP dentro de TLS, y lo que se ve en la red es TLS.', 'There is no “https” protocol: it is HTTP inside TLS, and what you see on the wire is TLS.', 'tls');
    else if (/^(GET|POST|PUT|DELETE|HEAD|OPTIONS|PATCH)$/.test(text)) add('warn', 'method', 'El método es el valor de un campo, así que hay que decir de cuál:', 'The method is the value of a field, so you have to say which one:', `http.request.method == "${text}"`);
    else if (/[^=!<>]=[^=]/.test(text)) add('warn', 'eq', 'Para comparar se usan dos iguales:', 'Comparisons use two equals signs:', text.replace(/([^=!<>])=(?!=)/g, '$1=='));
    return out;
  }
  const run = f => { const q = typeof f === 'string' ? parseFilter(f) : { ok: true, test: p => evalNode(f, p) }; return q.ok ? pkts.filter(q.test) : []; };
  const view = pkts.filter(r.test), ast = r.ast;
  const each = (n, fn, neg = false) => { fn(n, neg); if (n.l) { each(n.l, fn, neg); each(n.r, fn, neg); } if (n.k === 'not') each(n.x, fn, !neg); };
  each(ast, (n, neg) => {
    if (n.k === 'exists' && F_BOOLS[n.x.field] && !F_PRESENCE.has(n.x.field)) add('warn', 'bool', `«${n.x.field}» a secas solo pregunta si el campo existe, y existe en todos los paquetes de su protocolo. Para pedir que esté activado:`, `“${n.x.field}” alone only asks whether the field exists, and it exists in every packet of its protocol. To ask for it to be set:`, `${n.x.field} == 1`);
    if (n.k === 'or' && [n.l, n.r].some(c => c.k === 'and' && !c.paren) || n.k === 'and' && [n.l, n.r].some(c => c.k === 'or' && !c.paren)) add('warn', 'mix', 'Mezclas «&&» y «||» sin paréntesis. «&&» se resuelve primero, y puede que no sea lo que quieres. Agrupa con ( ).', 'You mix “&&” and “||” without parentheses. “&&” is resolved first, which may not be what you want. Group with ( ).');
    if (n.k === 'cmp' && n.op === 'contains' && n.v.s && /\||\.\*|^\^|\$$/.test(n.v.s) && n.x.t === 's' && !run(n).length) add('tip', 'regex', '«contains» busca el texto tal cual, símbolos incluidos. Para alternativas o comodines usa «matches»:', '“contains” looks for the literal text, symbols included. For alternatives or wildcards use “matches”:', `${n.x.field} matches "${n.v.s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`);
    if (n.k === 'cmp' && ['eq', 'contains'].includes(n.op) && n.x.k === 'field' && n.x.t === 's' && n.v.s && !run(n).length) {
      const low = n.v.s.toLowerCase(), hit = pkts.flatMap(p => p.f[n.x.field] || []).map(String).find(v => (n.op === 'eq' ? v.toLowerCase() === low : v.toLowerCase().includes(low)));
      if (hit !== undefined) add('tip', 'case', `«${n.op === 'eq' ? '==' : 'contains'}» distingue mayúsculas y minúsculas, y en la captura está escrito de otra forma. Para que dé igual:`, `“${n.op === 'eq' ? '==' : 'contains'}” is case-sensitive, and the capture spells it differently. To ignore case:`, `lower(${n.x.field}) ${n.op === 'eq' ? '==' : 'contains'} "${low}"`);
      else if (n.op === 'eq' && pkts.some(p => (p.f[n.x.field] || []).some(v => String(v).includes(n.v.s)))) add('tip', 'partial', '«==» exige el valor completo, y aquí solo coincide una parte. Para buscar un trozo:', '“==” needs the whole value, and here only part of it matches. To look for a piece:', `${n.x.field} contains "${n.v.s}"`);
    }
    if (n.k === 'and' && !neg) {
      const eqs = cParts(n, 'and').filter(c => c.k === 'cmp' && c.op === 'eq' && c.x.k === 'field'), a = eqs.find(c => eqs.some(d => d !== c && d.x.field === c.x.field && !run({ k: 'and', l: c, r: d }).length && run(c).length && run(d).length));
      if (a) { const vs = eqs.filter(c => c.x.field === a.x.field).map(c => cVal(c.v, c.x.field)); add('warn', 'contra', 'Pides que el mismo campo valga dos cosas a la vez, y ningún paquete lo cumple. Si te sirve cualquiera de ellas:', 'You ask the same field to have two values at once, and no packet does. If either one is fine:', `${a.x.field} in {${vs.join(', ')}}`); }
      cParts(n, 'and').forEach((c, i, all) => {
        if (c.k !== 'exists' || c.x.t !== 'p' || all.length < 2) return;
        const rest = all.filter((_, j) => j !== i).reduce((l, x) => ({ k: 'and', l, r: x })), whole = run(n);
        if (whole.length && cSame(whole, run(rest))) add('tip', 'extra', `«${c.x.field}» sobra: el resto del filtro ya da el mismo resultado sin él.`, `“${c.x.field}” is not needed: the rest of the filter gives the same result without it.`);
      });
    }
    if (n.k === 'or') {
      const ps = cParts(n, 'or'), eq = ps.filter(c => c.k === 'cmp' && c.op === 'eq' && c.x.k === 'field' && !c.v.field);
      if (eq.length === ps.length && ps.length > 1) {
        const fs = new Set(eq.map(c => c.x.field)), vs = new Set(eq.map(c => cVal(c.v, c.x.field))), [f] = fs;
        const pair = { 'ip.src,ip.dst': 'ip.addr', 'tcp.srcport,tcp.dstport': 'tcp.port', 'udp.srcport,udp.dstport': 'udp.port', 'eth.src,eth.dst': 'eth.addr' }[[...fs].sort((a, b) => (/src/.test(b) ? 1 : 0) - (/src/.test(a) ? 1 : 0)).join()];
        if (fs.size === 1 && vs.size > 1 && !(eq[0].v.ip !== undefined && eq.some(c => c.v.mask !== 0xffffffff))) add('tip', 'set', 'Se puede escribir más corto con un conjunto:', 'A set makes it shorter:', `${f} in {${[...vs].join(', ')}}`);
        else if (pair && vs.size === 1 && eq.length === 2) add('tip', 'both', `«${pair}» ya mira el origen y el destino:`, `“${pair}” already checks both source and destination:`, `${pair} == ${[...vs][0]}`);
      }
    }
  });
  if (ast.k === 'cmp' && ast.op === 'ne' && !ast.v.field && ast.x.k === 'field') {
    const alt = `!(${ast.x.field} == ${cVal(ast.v, ast.x.field)})`, hidden = run(alt).length - view.length;
    if (hidden > 0) add('tip', 'ne', `«!=» también esconde ${hidden} paquete${hidden === 1 ? '' : 's'} que ni siquiera tiene${hidden === 1 ? '' : 'n'} ese campo. Si los quieres ver:`, `“!=” also hides ${hidden} packet${hidden === 1 ? '' : 's'} without that field at all. If you want to see them:`, alt);
  }
  if (r.fields.some(f => f === 'http.request.uri' || f === 'http.request.full_uri' || f === 'http.request.uri.query') && !r.fields.includes('http.request') && !r.fields.includes('http.request.method') && !r.fields.includes('http.response') && !r.fields.includes('http.response.code')) {
    const n = view.filter(p => p.f['http.response']).length;
    if (n) add('tip', 'uri', `${n} de esos paquetes ${n === 1 ? 'es una respuesta' : 'son respuestas'}: desde Wireshark 4.4 también llevan la ruta que se pidió. Para quedarte con las peticiones:`, `${n} of those packets ${n === 1 ? 'is a response' : 'are responses'}: since Wireshark 4.4 they also carry the requested path. To keep only requests:`, `http.request && ${ast.k === 'or' || ast.k === 'xor' ? `(${text})` : text}`);
  }
  if (!view.length && pkts.length && !out.length) {
    const miss = r.fields.find(f => !pkts.some(p => p.f[f]));
    if (miss) add('tip', 'absent', `En esta captura no aparece «${miss}» en ningún paquete.`, `No packet in this capture has “${miss}”.`);
    else if (ast.k === 'and') { const c = cParts(ast, 'and').map(x => run(x).length); if (c.every(Boolean)) add('tip', 'zero', `Por separado, tus condiciones muestran ${c.join(', ')} paquetes. Juntas, ninguno: no se cumplen en el mismo paquete.`, `Separately, your conditions show ${c.join(', ')} packets. Together, none: they never hold in the same packet.`); }
  }
  if (view.length === pkts.length && pkts.length > 1 && !out.length) add('tip', 'all', 'Lo cumplen todos los paquetes: tal como está, no filtra nada.', 'Every packet matches: as it stands, it filters nothing.');
  return out;
}

/* Rasgos con los que se describe un grupo de paquetes, del más concreto al más general */
const TRAITS = [
  ['tcp.analysis.retransmission', 'retransmisiones', 'retransmissions'], ['http.response.code >= 400', 'respuestas HTTP de error', 'HTTP error responses'], ['http.response', 'respuestas HTTP', 'HTTP responses'], ['http.request.method == "GET"', 'peticiones GET', 'GET requests'], ['http.request.method == "POST"', 'peticiones POST', 'POST requests'], ['http.request', 'peticiones HTTP', 'HTTP requests'],
  ['dns.flags.response == 1', 'respuestas DNS', 'DNS responses'], ['dns.flags.response == 0', 'consultas DNS', 'DNS queries'], ['arp.opcode == 1', 'peticiones ARP', 'ARP requests'], ['arp.opcode == 2', 'respuestas ARP', 'ARP replies'], ['arp', 'paquetes ARP', 'ARP packets'], ['ftp', 'paquetes FTP', 'FTP packets'], ['tls.handshake.type == 1', 'Client Hello', 'Client Hellos'], ['tls', 'paquetes TLS', 'TLS packets'], ['kerberos', 'paquetes Kerberos', 'Kerberos packets'], ['smb2', 'paquetes SMB2', 'SMB2 packets'],
  ['tcp.flags == 0x012', 'SYN+ACK', 'SYN+ACK segments'], ['tcp.flags == 0x002', 'SYN iniciales', 'initial SYNs'], ['tcp.flags.reset == 1', 'RST', 'RST segments'], ['tcp.flags.fin == 1', 'FIN', 'FIN segments'], ['tcp.len == 0', 'segmentos TCP sin datos', 'TCP segments with no data'], ['udp', 'paquetes UDP', 'UDP packets'], ['tcp', 'paquetes TCP', 'TCP packets'],
];
/* Qué tienen en común los paquetes «group» que no tengan los de «others»: { text, all } o null */
function commonTrait(group, others, lang = 'es') {
  if (!group.length) return null;
  const T = cL(lang), p0 = group[0], v = f => p0.f[f] && p0.f[f][0];
  const dyn = [];
  if (v('ip.src')) { dyn.push([`ip.src == ${v('ip.src')}`, `paquetes que envía ${v('ip.src')}`, `packets sent by ${v('ip.src')}`]); dyn.push([`ip.dst == ${v('ip.dst')}`, `paquetes que recibe ${v('ip.dst')}`, `packets received by ${v('ip.dst')}`]); }
  if (v('tcp.stream') !== undefined) dyn.push([`tcp.stream == ${v('tcp.stream')}`, `paquetes de la conversación TCP ${v('tcp.stream')}`, `packets from TCP conversation ${v('tcp.stream')}`]);
  const cand = [...TRAITS, ...dyn].map(([f, es, en]) => { const q = parseFilter(f); return { text: T(es, en), n: group.filter(q.test).length, o: others.filter(q.test).length }; });
  const all = cand.filter(c => c.n === group.length);
  const best = all.find(c => !c.o) || (others.length ? null : all[0]);
  if (best) return { text: best.text, all: true };
  const most = cand.filter(c => !c.o && c.n >= group.length * 0.6 && c.n > 1).sort((a, b) => b.n - a.n)[0];
  return most ? { text: most.text, all: false, n: most.n } : all[0] ? { text: all[0].text, all: true } : null;
}
/* Compara lo que muestra un filtro con lo que se pide: cuántos faltan, cuántos sobran y en qué se parecen */
function coachDiff(pkts, mine, ref, lang = 'es', allow = ref) {
  const T = cL(lang), M = new Set(mine), R = new Set(ref), A = new Set(allow);
  const missing = pkts.filter(p => R.has(p.no) && !M.has(p.no)), extra = pkts.filter(p => M.has(p.no) && !A.has(p.no)), good = pkts.filter(p => R.has(p.no));
  const say = (g, others, one, many) => {
    if (!g.length) return '';
    const c = commonTrait(g, others, lang), ex = T(`por ejemplo, el n.º ${g[0].no}`, `for example, No. ${g[0].no}`);
    const what = !c ? ex : g.length === 1 ? ex : c.all ? T(`todos son ${c.text}; ${ex}`, `all of them ${c.text}; ${ex}`) : T(`${c.n} son ${c.text}; ${ex}`, `${c.n} are ${c.text}; ${ex}`);
    return `${g.length === 1 ? one : many.replace('#', g.length)} (${what}).`;
  };
  return { missing, extra, ok: !missing.length && !extra.length,
    missingText: say(missing, pkts.filter(p => M.has(p.no)), T('Te falta 1', '1 is missing'), T('Te faltan #', '# are missing')),
    extraText: say(extra, good, T('Te sobra 1', '1 should not be there'), T('Te sobran #', '# should not be there')) };
}
