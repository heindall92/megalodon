# Cambios

Formato [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y versionado semántico.

## [Sin publicar]

## [1.6.1] - 2026-12-22

### Añadido
- **Megalodon se puede citar.** `CITATION.cff` da la cita en «Cite this repository» de GitHub y `.zenodo.json` es la ficha que usa Zenodo al archivar cada release y darle un DOI. Las dos llevan el autor con su ORCID.
- La ficha de Zenodo declara la licencia como no abierta. Sin ese dato, Zenodo pondría CC BY 4.0, que permite copiar lo que [LICENSE](LICENSE) prohíbe copiar.

### Cambiado
- El código fuente que acompaña a cada release ya no lleva las instrucciones para asistentes de código ni las skills de diseño de terceros. No hacen falta para compilar ni para usar Megalodon.

### Pruebas
- 69 pruebas (36 de `node:test` y 33 e2e). La nueva comprueba que la versión, la fecha, el autor y la licencia de las fichas son los del proyecto.

La aplicación no cambia respecto a la 1.6.0.

## [1.6.0] - 2026-12-22

### Añadido
- **Entreno de filtros** (`#/entreno`): 64 ejercicios en 8 niveles (protocolos, direcciones IP, puertos y banderas TCP, HTTP, buscar texto, DNS y TLS, ataques web, Directorio Activo y SOC), en español e inglés. En 16 hay que arreglar un filtro roto. `Enter` comprueba y `Enter` otra vez pasa al siguiente. Lo resuelto con ayuda queda en «Repasar». No da XP.
- **Asistente de filtros** (`src/engine/coach.js`): explica en palabras lo que pide el filtro, detecta errores típicos y propone un arreglo cuando lo hay. La barra tiene un tercer estado, amarillo: válido, pero seguramente no es lo que quieres. Se apaga en Ajustes.
- **Al fallar un reto de filtro** se dice qué tienen en común los paquetes que faltan o que sobran.
- **Zona para soltar capturas** en el laboratorio, **pestañas líquidas** y **tarjetas de nivel**, adaptadas de Pin UI (MIT).
- **Siete colores de acento** en Ajustes, con contraste de 7:1 o más en claro y oscuro.
- Campo `tcp.analysis.flags` (137 en total) y descripciones de los campos en inglés.
- `npm run test:tshark`: ejecuta 425 filtros en tshark y en Megalodon y compara los paquetes.

### Corregido
- **La barra daba por buenos filtros que Wireshark rechaza:** operadores en mayúsculas (`tcp AND http`), valores fuera de rango (`tcp.port == 65536`), IP entre comillas, comparar un campo con un protocolo, `&` entre protocolos y rebanadas de bytes (`tcp[13] == 2`), entre otros. Ahora salen en rojo y con el motivo.
- **`tcp contains` y otros protocolos no encontraban nada.** Ahora buscan en los bytes desde el inicio de la capa hasta el final del paquete, como Wireshark, y admiten hexadecimal (`tcp contains 47:45:54`).
- **Disección:** faltaban las suites de cifrado del Client Hello, y `smb2.nt_status` aparecía en las peticiones, donde ese hueco es otro campo.
- **Las IP se cortaban en la lista de paquetes** con poco ancho, y dos equipos distintos parecían el mismo. Ahora se leen enteras, y en el móvil la lista se desplaza a lo ancho.
- El botón «Aplicar» se salía de su caja a 1100 px, y los retos de tipo test mostraban un hueco en lugar del icono.

### Cambiado
- En el móvil, «Entreno» ocupa el sitio de «Chuleta» en la barra de pestañas; la chuleta pasa a «Más».
- `run_tests.sh` reparte las e2e en tres procesos. `E2E_ONLY` repite solo las que casen y `PW_CHROMIUM` usa un Chrome ya instalado.

### Pruebas
- 68 pruebas (35 de `node:test` y 33 e2e), frente a 49. Son nuevas 12 del Entreno y el asistente y 7 e2e. axe cubre además el Entreno y los Ajustes.

## [1.5.0] - 2026-12-08

### Añadido
- **Informe DFIR de tu captura.** Desde «Exportar» se genera localmente un Markdown en español o inglés sobre los paquetes mostrados: resumen, protocolos, endpoints, conversaciones, DNS, TLS SNI, hosts y peticiones HTTP, información experta e indicadores. Las señales se presentan como pistas para revisar, no como veredictos. No incluye contraseñas, usuarios de credenciales ni query strings, y avisa de que puede contener IP y dominios de la captura.
- **Reglas Suricata y Sigma sugeridas.** Se derivan solo de indicadores DNS, TLS SNI y hosts HTTP con formato de hostname válido, con límites por tipo, SID e identificadores deterministas y escape/saneado para que datos hostiles no inyecten reglas. Sin indicadores válidos, la interfaz deshabilita la descarga y el motor devuelve un aviso claro. Requieren revisión y ajuste antes de producción.
- **Releases con descarga directa.** El workflow `release` publica la Release al empujar una etiqueta `vX.Y.Z`, con `megalodon.html` y su suma SHA-256 adjuntos y las notas tomadas de este archivo. Antes comprueba que la etiqueta, `package.json`, la aplicación, la insignia del README y este archivo dicen la misma versión.

### Cambiado
- **Importación de capturas endurecida.** Además del límite de 64 MB, se aceptan como máximo 100.000 paquetes y 1 MB por paquete. Las longitudes truncadas o imposibles de pcap/pcapng se rechazan en vez de leerse a medias, y se admiten enlaces raw IP (101) y Linux cooked v1 (113) convirtiéndolos a Ethernet sintético; Ethernet (1) sigue siendo el formato interno.
- **README:** el botón «O DESCARGA» y el arranque rápido apuntan a `releases/latest/download/megalodon.html`, que descarga el archivo en vez de abrir la vista de código. Bloque «Si te gusta Megalodon» con Blue-Jr y WhiteFox tras la primera captura.

### Corregido
- **README:** la insignia de versión decía 1.4.1 y la tabla `megalodon.yaml` 1.3.2 con 38 pruebas; la 1.4.2 las dejó en 43 y esta versión las actualiza a las 49 que pasan hoy (23 de motor e idioma y 26 e2e).

### Pruebas
- Motor: cinco pruebas nuevas de informe ES/EN, redacción de secretos, reglas deterministas y saneadas, límite de paquetes, capturas truncadas/hostiles y enlaces raw IP/Linux cooked.
- E2E: descarga real del informe y de Suricata desde la vista filtrada, diálogo en inglés, móvil a 390 px sin desbordar y axe en el diálogo de exportación en claro y oscuro.

## [1.4.2] - 2026-11-28

### Cambiado
- **Licencia:** el proyecto pasa de MIT a **licencia propietaria, todos los derechos reservados**. Se permite usar la aplicación publicada para aprender (uso personal y no comercial) y consultar el código. Copiar, redistribuir, modificar, crear obras derivadas o presentarlo como propio requiere autorización por escrito. Los componentes de terceros (Lucide, Pin UI y Simple Icons) conservan su licencia. Las versiones hasta la 1.4.1 se publicaron con licencia MIT.
- **Contribuciones:** `CONTRIBUTING.md` deja claro que no se aceptan contribuciones externas. Las pull requests de terceros se cierran sin revisarlas ni ejecutar sus workflows.
- «Acerca de», README (insignia y sección de licencia) y `package.json` reflejan la licencia nueva.

## [1.4.1] - 2026-11-25

### Corregido
- **Prueba e2e de los efectos de tema intermitente en la CI.** La capa de la gota se crea antes de `startViewTransition` para que entre en la captura, pero el tema se aplica en la actualización de la transición, uno o dos fotogramas después. La prueba leía el tema en ese hueco y a veces fallaba. Ahora espera el cambio (1,5 s como máximo) y comprueba además que el efecto sigue en marcha cuando el tema ya ha cambiado. La aplicación no cambia.

## [1.4.0] - 2026-11-25

### Añadido
- **Perfil configurable** (`#/perfil`), con guardado al instante y solo en el navegador:
  - nombre (hasta 60 caracteres; sus iniciales forman el avatar);
  - tipo de perfil: estudiante, profesional, docente, autodidacta o cambio de carrera;
  - rol: pentester, analista SOC, sistemas, redes, desarrollo, auditoría, GRC, estudiante u otro escrito por ti (hasta 40 caracteres);
  - color del avatar, entre seis.

  La tarjeta muestra XP, nivel, retos e insignias, un mapa de actividad de 15 semanas con la racha y las ocho insignias. «Vaciar perfil» no toca el progreso.
- **Tarjeta de cuenta en la barra lateral**, encima del nivel: avatar, nombre o «Configura tu perfil», y rol y tipo. También aparece en la hoja «Más» del móvil.
- **«Acerca de»** (`#/acerca`), como en Rosetta:
  - autor con LinkedIn, GitHub, portafolio, HackTheBox y correo;
  - laboratorios: Megalodon («Estás aquí»), Blue-Jr, WhiteFox, Atlas GRC y Astrolabio;
  - herramientas GRC y de seguridad: ARGOS, Rosetta, ENS Compliance Studio, KAIROS, CTEM-Nexus, ENS AD Auditor, MCP-Shield y Norvik;
  - privacidad, licencias, avisos de independencia y la versión, que se toma del `package.json` al compilar.
- **Efecto al cambiar de tema**, adaptado del Theme Switch de Pin UI (MIT) y elegible en Ajustes:
  - **Gota:** cae sobre el botón con física real, se aplasta, el botón cede con un muelle, salen dos ondas y el tema nuevo se abre en círculo sobre la página con View Transitions.
  - **Lluvia:** charcos que crecen y se unen hasta cubrir la pantalla, con cobertura garantizada.
  - **Fundido:** el de antes.

  Con movimiento reducido o sin View Transitions, el cambio es directo. Una pulsación a mitad lo interrumpe y aplica al momento el último tema pedido.
- **Buscador nuevo**, adaptado de la Search Card de Pin UI (MIT):
  - la píldora crece hasta ser una tarjeta;
  - **recientes** (los seis últimos, guardados), cada uno con su baldosa de color, papelera en la fila activa y `Supr` para quitarlo;
  - «Borrar todo» y «Restaurar»;
  - una lámina que se desliza bajo la fila activa;
  - **fichas de categoría** (módulos, lecciones, retos, glosario, filtros, campos, páginas y acciones), con un contador que rueda;
  - `Esc` primero borra y luego cierra.
- **Hoja «Más» del móvil** con perfil y «Acerca de». Sale desde abajo y se cierra arrastrándola: sigue al dedo 1:1 y se cierra por distancia (40 %) o por velocidad.
- **Skills de diseño en el repositorio** (`.claude/skills/`): impeccable, ui-ux-pro-max y las de Emil Kowalski (emil-design-eng, apple-design, gestures, animation-performance, improve-animations, review-animations, find-animation-opportunities, break-ui, pick-ui-library y prototype). Su origen queda fijado en `skills-lock.json`.
- Doce iconos de Lucide más: papelera, restaurar, llama, calendario, paleta, brújula, mapa, balanza, monitor, código, sirena y chincheta.

### Cambiado
- **Portada sin barra superior**, como en Blue-Jr: el botón del lateral y el buscador, arriba a la izquierda; idioma, tema, ayuda, atajos y ajustes, arriba a la derecha. Todo flota sobre la ilustración con fondos de cristal oscuro legibles en los dos temas. El resto de páginas conserva la barra.
- El buscador pasa a la izquierda de la barra, junto al botón del lateral, en todas las páginas.
- El interruptor de tema pasa de pomo deslizante a botón cuadrado con luna y sol que giran. Sigue siendo un `role="switch"` con `aria-checked`.

### Corregido
- Pulsar el tema a mitad del efecto dejaba una capa con el mismo `view-transition-name` y el navegador rechazaba la transición. Ahora la capa anterior se retira al momento. Lo detectó la e2e del tema con `Mayús T`.

### Pruebas
- e2e: de 20 a **25**. Nuevas o ampliadas:
  - buscador (recientes, papelera, `Supr`, «Borrar todo» y «Restaurar», categorías y foco);
  - efectos de tema e interrupción;
  - portada sin barra;
  - perfil, con XSS en el nombre y su peor caso;
  - «Acerca de»;
  - cierre de la hoja arrastrando.
- axe-core: 0 infracciones también en perfil, «Acerca de» y el buscador abierto, a 1280 y 390 px, en claro y oscuro.

## [1.3.2] - 2026-11-25

### Cambiado
- **Logo nuevo:** el megalodón de plano técnico con su aro de radar, sobre una baldosa azul marino, en la barra lateral, en la cabecera del móvil y como **icono de la pestaña** (PNG de 64 px; el tiburón se amplía para que se distinga a 16 px). Sustituye al pez de Lucide. El fondo blanco del original se retiró sin dejar halo.
- **Más aire en la portada:** 32 px entre la ilustración y las tarjetas de progreso (antes 8), 80 px antes de cada sección (antes 56) y 48 px en las subsecciones; en el móvil, 24 y 56 px.
- **README:** la captura principal es ahora la portada en modo claro; la oscura pasa a la galería.

### Pruebas
- La e2e de inicio comprueba el logo (imagen incrustada de 128 px a 38 px, sin texto alternativo porque el enlace ya se llama «Megalodon · Inicio»), el favicon PNG y que ya no queda el pez.

## [1.3.1] - 2026-11-25

### Cambiado
- **La portada vuelve a la ilustración** del megalodón como plano técnico azul, ahora en mejor calidad: AVIF y WebP de 1983 × 793 px, de unos 70 KB cada uno, codificados desde el original (PSNR de 40 y 38 dB).
- **Encuadre con la barra lateral:** la ilustración se alinea al 62 % (antes al 78 %) para que el tiburón empiece a la derecha del título y del texto de entrada a 1280, 1440 y 1920 px, también con la barra plegada y con fuentes del sistema anchas como DejaVu Sans.

### Eliminado
- **El megalodón 3D en WebGL2** (`src/app/48-shark.js`), con su vista «Plano técnico», el botón de pausa y sus notas (`docs/megalodon-3d.md`). No convencía visualmente. La página pesa unos 100 KB menos (de 655 a 550 KB) y ya no necesita WebGL.

### Pruebas
- Sustituyen a las del 3D:
  - la ilustración carga con su tamaño y su texto alternativo, y no queda ningún lienzo;
  - el tiburón no queda bajo el texto en seis encuadres, dos de ellos con una fuente ancha (así lo detectó la CI de GitHub, que no tiene Inter);
  - con «reducir movimiento», la ilustración queda quieta.

## [1.3.0] - 2026-11-25

### Añadido
- **Armazón nuevo** al estilo de BlueJr y RiskManager-Jr: barra lateral a la izquierda con los ocho módulos y su progreso (punto de estado y retos x/y), nivel y XP abajo, e indicador que se desliza hasta la sección activa.
- **Barra lateral plegable**: botón en la barra superior o tecla `[`. Plegada queda un carril de iconos que se despliega por encima al pasar el ratón o al llegar con el teclado. El estado se recuerda.
- **Móvil**: la barra lateral desaparece y aparece una barra de pestañas abajo (Inicio, Módulos, Laboratorio, Chuleta y Más). «Más» abre una hoja con Glosario, Ajustes, Ayuda y Atajos.
- **Interruptores** en la barra superior: idioma ES|EN segmentado y tema claro|oscuro (`role="switch"`, el pomo se estira al pulsar). Muelles sin rebote (`cubic-bezier(0.32, 0.72, 0, 1)`) y todo desactivado con «reducir movimiento».
- **Interfaz completa en inglés**: vistas, retos (mensajes de corrección), diálogos de Wireshark, **árbol de detalle con las etiquetas que muestra Wireshark** (`Frame 1: 77 bytes on wire`, `Sequence Number`, `Request Method`…), exportar, buscar, ayuda, atajos, ajustes, búsqueda `Ctrl K`, niveles, títulos, subtítulos e insignias de los ocho módulos, diagrama de escalera y etiquetas del megalodón 3D. Los errores del motor de filtros se traducen en la interfaz sin tocar el motor.
- Pruebas: `tests/i18n.test.mjs` (paridad de claves ES/EN, módulos con versión inglesa, traducción de cada error del filtro y de cada etiqueta del árbol en los 578 paquetes) y cinco e2e nuevas (lateral plegable, idioma, tema, móvil con la hoja «Más» y axe del lateral plegado, el inglés y la hoja).

### Cambiado
- La barra superior pasa a ser una píldora flotante con buscador. El menú hamburguesa desaparece: en móvil lo sustituye la barra de pestañas.

### Sin traducir
- Las lecciones, los enunciados y las pistas de los retos, el glosario y las descripciones de los campos siguen en español. La interfaz lo avisa en inglés.

## [1.2.0] - 2026-11-25

### Añadido
- **Información experta** (botón Experto, atajo `E`) con los mensajes y severidades de Wireshark, comprobados en `packet-tcp.c`: SYN y SYN+ACK son Chat, FIN es Chat, RST es Warning, retransmisión sospechada es Note y las líneas HTTP son Chat.
- **Exportar objetos HTTP**: tabla con paquete, host, tipo, tamaño y nombre seguro; vista previa como texto y descarga.
- **Credenciales** (HTTP Basic, FTP y NTLMSSP) con salto al campo exacto del árbol.
- **Buscar paquete** (`Ctrl F`) por filtro, cadena o hex, e **Ir al paquete** (`Ctrl G`).
- **Formato de tiempo** en la barra de estado: desde el inicio, desde el anterior capturado, desde el anterior mostrado y hora UTC.
- **Seguir flujo UDP** (el atajo `F` elige TCP o UDP según el paquete) y pestaña **Endpoints** en Estadísticas.
- Cinco retos nuevos que obligan a usar las herramientas (módulos 6 y 8) y una lección sobre información experta y objetos HTTP.
- Pruebas: motor de análisis, respuestas derivadas recalculadas desde los paquetes, recorrido e2e del curso completo y axe en los diálogos nuevos.

### Corregido
- Un diálogo abierto menos de 150 ms después de cerrar otro se cerraba solo (temporizador de cierre pendiente).
- La celebración de la insignia aparecía sobre el módulo siguiente si cambiabas de módulo justo al terminar.
- El laboratorio libre se salía de la pantalla en móvil por el nombre largo de la captura.

## [1.1.0] - 2026-11-25

### Añadido
- Megalodón 3D en tiempo real (WebGL2 puro) en el hero de inicio, sobre el póster original, que queda de respaldo sin WebGL2.
- Boca modelada según la anatomía documentada: arcos en herradura con encía, protrusión del palatocuadrado, 26 + 24 dientes aserrados con fila de reemplazo, y mordisco con la secuencia de Tricas (1985). Fuentes en `docs/megalodon-3d.md`.
- Vista «Plano técnico» con escaneo y cotas anatómicas, y botón de pausa accesible. Con «reducir movimiento», fotograma fijo y animación solo bajo demanda.
- Pruebas del motor (`node --test`): capturas deterministas, ida y vuelta pcap/pcapng, los 53 retos con solución comprobable, los 57 «Pruébalo», sintaxis de filtros de Wireshark 4.x y checksums.
- Pruebas e2e en Chromium y axe-core (WCAG 2.2 AA) en 6 vistas, 2 anchos y 2 temas.
- CI, publicación en GitHub Pages, `run_tests.sh`, `--check` de compilación, capturas reales y documentación.

### Cambiado
- El icono de pausa de Lucide se añade al juego de iconos.

## [1.0.0] - 2026-11-25

### Añadido
- Laboratorio tal como se entregó, separado en `src/` con una compilación que lo reproduce byte a byte.
