# Hoja de ruta

## 1.1.0 · Megalodón 3D y base de pruebas ✅
- [x] Fuentes en `src/` y compilación reproducible con CSP por hashes
- [x] Megalodón 3D en el hero con boca documentada, pausa, movimiento reducido y respaldo sin WebGL2
- [x] Pruebas del motor, e2e y axe con 0 infracciones; CI y GitHub Pages

## 1.2.0 · Herramientas de analista ✅
- [x] Información experta, Exportar objetos HTTP, Credenciales, Buscar (`Ctrl F`), Ir al paquete (`Ctrl G`), formato de tiempo, Seguir flujo UDP y Endpoints
- [x] Retos que obligan a usarlas, con respuestas recalculadas desde los paquetes en las pruebas
- [x] Recorrido e2e del curso completo y axe en los diálogos nuevos

## 1.3.0 · Armazón nuevo e interfaz en inglés ✅
- [x] Barra lateral plegable (carril que se despliega al pasar el ratón), barra de pestañas en móvil y hoja «Más»
- [x] Interruptores ES|EN y claro|oscuro al estilo de BlueJr y RiskManager-Jr
- [x] Toda la interfaz en inglés, con prueba de paridad de claves y traducción de cada error del filtro
- [x] e2e del lateral, idioma, tema y móvil, y axe en el lateral plegado, el inglés y la hoja «Más»

## 1.3.1 · Portada con la ilustración ✅
- [x] Se retira el megalodón 3D y vuelve la ilustración, en AVIF y WebP de mejor calidad
- [x] El tiburón queda a la derecha del título con la barra lateral, comprobado en e2e

## 1.3.2 · Logo y espaciado ✅
- [x] Logo del megalodón en la barra lateral, el móvil y el favicon
- [x] Ritmo vertical de la portada (32 / 80 / 48 px) y captura principal del README en claro

## 1.4.0 · Perfil, «Acerca de», tema con gota y buscador ✅
- [x] Perfil configurable (nombre, tipo de perfil, rol propio y color) con actividad e insignias, y tarjeta de cuenta en el lateral
- [x] «Acerca de» con el autor y el ecosistema de laboratorios y herramientas, como en Rosetta
- [x] Interruptor de tema y buscador adaptados de Pin UI (MIT), sin React; portada sin barra como en Blue-Jr
- [x] Hoja «Más» que se cierra arrastrando; skills de diseño en `.claude/skills/`
- [x] e2e y axe del perfil (con su peor caso), «Acerca de», buscador y efectos

## 1.4.1 · Prueba estable ✅
- [x] La e2e de los efectos de tema espera al cambio que aplica la View Transition

## Sin versión · Contenido en inglés
- [x] Descripciones de campos en inglés (1.6.0)
- [ ] Lecciones, enunciados, pistas y glosario en inglés (revisados a mano, no traducción automática)

## 1.5.0 · Informe DFIR de tu captura ✅
- [x] Importar tu propia captura en el laboratorio libre con límites probados de 64 MB y 100.000 paquetes, longitudes hostiles rechazadas y enlaces Ethernet, raw IP y Linux cooked
- [x] Informe DFIR en Markdown (ES/EN) desde los paquetes mostrados, sin contraseñas ni query strings
- [x] Reglas Suricata y Sigma sugeridas desde indicadores DNS, TLS SNI y hosts HTTP validados y saneados
- [x] Pruebas de motor y e2e de descarga, idioma, móvil y axe para la superficie nueva

## 1.6.0 · Entreno, asistente y filtros contrastados ✅
- [x] Entreno de 64 ejercicios con solución comprobada, 16 de ellos filtros rotos, y «Repasar»
- [x] Asistente en vivo: explica el filtro, detecta errores y dice qué falta o sobra
- [x] La barra rechaza lo que Wireshark rechaza; 425 filtros contrastados con tshark 4.2
- [x] Zona para soltar capturas y pestañas líquidas (Pin UI), siete colores de acento e IP legibles en cualquier ancho

## 1.7.0 · Más capturas
- [ ] Módulo de SMB y movimiento lateral (PsExec visto en el tráfico)
- [ ] Módulo de VoIP/SIP y de DHCP spoofing
- [ ] Cada reto nuevo con su solución comprobada en `tests/engine.test.mjs`
