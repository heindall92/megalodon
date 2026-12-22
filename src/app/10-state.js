/* Megalodon · estado y progreso guardados en localStorage («megalodon.v1»). */
const STORE_KEY = 'megalodon.v1';
const LEVELS = [[0, 'Alevín'], [80, 'Tintorera'], [200, 'Tiburón martillo'], [380, 'Gran blanco'], [600, 'Megalodón']];
const LEVELS_EN = ['Shark pup', 'Blue shark', 'Hammerhead', 'Great white', 'Megalodon'];
const lvName = lv => (LANG === 'en' ? LEVELS_EN[lv.i] : lv.name);
const XP_BY_HINTS = [10, 8, 6, 5];
const BONUS_MODULE = 20;
/* Perfil: lo pone quien usa el laboratorio y solo vive en su navegador. Tipos y roles se guardan como claves
   (no como texto) para que cambien de idioma; el texto libre se recorta y se escapa siempre al pintarse. */
const PROFILE_KINDS = ['student', 'pro', 'teacher', 'self', 'switch'];
const PROFILE_ROLES = ['pentester', 'soc', 'sysadmin', 'network', 'dev', 'auditor', 'grc', 'student', 'other'];
const PROFILE_COLORS = ['azul', 'turquesa', 'verde', 'ambar', 'coral', 'violeta'];
/* Color de acento de la interfaz (Ajustes). Los valores están en styles.css; las pruebas comprueban su contraste */
const ACCENTS = ['azul', 'cian', 'turquesa', 'violeta', 'rosa', 'ambar', 'carmesi'];
const PROFILE_MAX = { name: 60, roleOther: 40 };
const cleanText = (v, n) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
const cleanProfile = o => {
  o = o && typeof o === 'object' ? o : {};
  return {
    name: cleanText(o.name, PROFILE_MAX.name),
    kind: PROFILE_KINDS.includes(o.kind) ? o.kind : '',
    role: PROFILE_ROLES.includes(o.role) ? o.role : '',
    roleOther: cleanText(o.roleOther, PROFILE_MAX.roleOther),
    color: PROFILE_COLORS.includes(o.color) ? o.color : 'azul',
  };
};
const RECENT_MAX = 6;
const cleanRecent = a => (Array.isArray(a) ? [...new Set(a.filter(x => typeof x === 'string' && x.length < 300))].slice(0, RECENT_MAX) : []);
/* Entreno: 1 = resuelto con ayuda (queda para repasar), 2 = resuelto sin ayuda */
const cleanTrain = o => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, v]) => drillById(k) && (v === 1 || v === 2)));
const S = (() => {
  const base = () => ({ v: 1, done: {}, hints: {}, badges: {}, profile: cleanProfile(), recent: [], train: {}, settings: { theme: 'system', lang: 'es', accent: 'azul', coach: true, relative: true, colorize: true, themeFx: 'drop' } });
  let st = base();
  try { const raw = localStorage.getItem(STORE_KEY); if (raw) { const o = JSON.parse(raw); if (o && o.v === 1) st = { ...base(), ...o, profile: cleanProfile(o.profile), recent: cleanRecent(o.recent), train: cleanTrain(o.train), settings: { ...base().settings, ...(o.settings || {}) } }; } } catch { /* almacenamiento no disponible: se trabaja en memoria */ }
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch { /* sin persistencia */ } };
  const listeners = new Set();
  const emit = () => listeners.forEach(f => f());
  return {
    get: () => st,
    on: f => { listeners.add(f); return () => listeners.delete(f); },
    set(k, v) { st.settings[k] = v; save(); emit(); },
    clearProfile() { st.profile = cleanProfile(); save(); emit(); },
    /* Búsquedas recientes: identificadores estables del índice, la última primero, como mucho RECENT_MAX */
    recent: () => st.recent.slice(),
    addRecent(id) { st.recent = cleanRecent([id, ...st.recent.filter(x => x !== id)]); save(); },
    removeRecent(id) { st.recent = st.recent.filter(x => x !== id); save(); },
    setRecent(list) { st.recent = cleanRecent(list); save(); },
    setProfile(k, v) { st.profile = cleanProfile({ ...st.profile, [k]: v }); save(); emit(); return st.profile; },
    train: id => st.train[id] || 0,
    setTrain(id, v) { if (v > (st.train[id] || 0)) { st.train[id] = v; save(); emit(); } },
    hintsUsed: id => st.hints[id] || 0,
    useHint(id) { st.hints[id] = (st.hints[id] || 0) + 1; save(); },
    isDone: id => !!st.done[id],
    solve(id) {
      if (st.done[id]) return 0;
      const xp = XP_BY_HINTS[Math.min(XP_BY_HINTS.length - 1, st.hints[id] || 0)];
      st.done[id] = { xp, at: Date.now() }; save(); emit(); return xp;
    },
    earnBadge(mid) { if (st.badges[mid]) return false; st.badges[mid] = Date.now(); save(); emit(); return true; },
    xp() { return Object.values(st.done).reduce((s, d) => s + d.xp, 0) + Object.keys(st.badges).length * BONUS_MODULE; },
    level() { const x = this.xp(); let i = 0; LEVELS.forEach(([min], j) => { if (x >= min) i = j; }); return { i, name: LEVELS[i][1], next: LEVELS[i + 1] ? LEVELS[i + 1][0] : null, min: LEVELS[i][0] }; },
    reset() { const keep = st.settings, me = st.profile; st = base(); st.settings = keep; st.profile = me; save(); emit(); },
  };
})();
/* Resumen del Entreno, entero o de un nivel: hechos, sin ayuda y para repasar */
const trainProgress = lv => { const ds = DRILLS.filter(d => !lv || d.id[0] === lv), done = ds.filter(d => S.train(d.id)).length, clean = ds.filter(d => S.train(d.id) === 2).length; return { total: ds.length, done, clean, review: done - clean }; };
const modProgress = m => { const done = m.tasks.filter(x => S.isDone(x.id)).length; return { done, total: m.tasks.length, pct: Math.round(100 * done / m.tasks.length) }; };
