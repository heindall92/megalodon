<p align="center"><img src="docs/assets/header.svg" alt="Megalodon · Laboratorio de Wireshark · eWPT · SOC · Directorio Activo" width="100%"/></p>

<p align="center">
  <b>Laboratorio de Wireshark en el navegador: aprende a leer la red como un pentester con capturas de un ataque real en miniatura, filtros que se validan mientras escribes y retos guiados desde el saludo TCP hasta la inyección SQL, Kerberos y la caza en el SOC.</b>
</p>

<p align="center">
  <a href="https://heindall92.github.io/megalodon/"><img alt="Abrir Megalodon" src="https://img.shields.io/badge/ABRIR-heindall92.github.io%2Fmegalodon-3B8BFF?style=for-the-badge"/></a>
  <a href="https://github.com/heindall92/megalodon/releases/latest/download/megalodon.html"><img alt="Descargar megalodon.html y abrirlo sin instalar nada" src="https://img.shields.io/badge/O%20DESCARGA-megalodon.html%20%C2%B7%20sin%20instalar%20nada-1A4FE0?style=for-the-badge"/></a>
</p>

<p align="center">
  <a href="LICENSE"><img alt="Licencia: todos los derechos reservados" src="https://img.shields.io/badge/LICENCIA-todos%20los%20derechos%20reservados-4169A1?style=flat"/></a>
  <a href="https://github.com/heindall92/megalodon/releases/latest"><img alt="Versión 1.6.1" src="https://img.shields.io/badge/versi%C3%B3n-1.6.1-3B8BFF?style=flat"/></a>
  <img alt="Filtros de Wireshark 4.x" src="https://img.shields.io/badge/filtros-Wireshark%204.x-1679A7?style=flat"/>
  <img alt="Ruta eWPT" src="https://img.shields.io/badge/ruta-eWPT-E07B39?style=flat"/>
  <img alt="8 módulos y 58 retos" src="https://img.shields.io/badge/8%20m%C3%B3dulos-58%20retos-7B4FD1?style=flat"/>
  <img alt="Entreno: 64 ejercicios de filtros" src="https://img.shields.io/badge/entreno-64%20ejercicios-7B4FD1?style=flat"/>
  <img alt="425 filtros contrastados con tshark 4.2" src="https://img.shields.io/badge/tshark%204.2-425%20filtros%20contrastados-1679A7?style=flat"/>
  <a href="https://github.com/heindall92/megalodon/actions/workflows/tests.yml"><img alt="Pruebas" src="https://github.com/heindall92/megalodon/actions/workflows/tests.yml/badge.svg"/></a>
  <img alt="axe-core: 0 violaciones" src="https://img.shields.io/badge/axe--core-0%20violaciones-2E8B57?style=flat"/>
  <img alt="Interfaz ES/EN" src="https://img.shields.io/badge/UI-ES%20%2F%20EN-2E8B57?style=flat"/>
  <img alt="Peticiones a terceros: 0" src="https://img.shields.io/badge/peticiones%20a%20terceros-0-2E8B57?style=flat"/>
  <img alt="Iconos Lucide" src="https://img.shields.io/badge/iconos-Lucide-F56565?style=flat&logo=lucide&logoColor=white"/>
</p>

<p align="center">
  <img src="docs/capturas/inicio-claro.webp" alt="Portada de Megalodon en modo claro: el megalodón dibujado como un plano técnico azul a la derecha del título; encima de la ilustración flotan el botón del lateral y el buscador a la izquierda y los interruptores de idioma y tema a la derecha; a la izquierda, la barra lateral con el logo, los ocho módulos, la tarjeta del perfil y el nivel" width="880"/>
</p>

<p align="center">
  Más laboratorios: <a href="https://heindall92.github.io/Blue-Jr/">Blue-Jr</a> (SOC de nivel 1) · <a href="https://github.com/heindall92/WhiteFox">WhiteFox</a> (Nessus, 32 ejercicios)
</p>

Para leer tráfico con soltura hay que haber mirado muchas capturas, y las de verdad no explican nada ni dicen si lo has entendido. Megalodon reúne **8 capturas sintéticas (578 paquetes)** de un pentest de laboratorio sobre **tienda.ewpt.local** y la red de **MEGACORP** (inventadas) y te sienta delante de un espacio que se comporta como Wireshark. Con él practicas:

- filtros de visualización con la semántica de Wireshark 4.x, que se ponen verdes, amarillos o rojos mientras escribes, con un asistente que explica qué pides y qué falla;
- el saludo TCP, HTTP, cookies y credenciales en claro, DNS y lo que TLS deja ver;
- ataques web en el tráfico: escaneo SYN, fuerza bruta, SQLi y XSS;
- Directorio Activo (Kerberos, SMB2 y NTLM) y caza en el SOC (ARP spoofing, beacon de C2 y exfiltración por DNS);
- las herramientas de analista: información experta, objetos HTTP, credenciales, seguir flujo, estadísticas, buscar e ir al paquete.

Son **32 lecciones, 58 retos y 64 ejercicios de filtros** que se comprueban contra los paquetes al instante. Funciona en el navegador, sin servidor, sin cuenta y sin conexión: es **un solo archivo HTML**, y tu progreso no sale del equipo. Cada captura se exporta en `.pcapng` para repetir el reto en tu Wireshark de verdad, y desde los paquetes mostrados puedes generar localmente un informe DFIR y reglas Suricata/Sigma sugeridas.

<div align="center">

## `$ cat megalodon.yaml`

<table>
  <thead>
    <tr>
      <th colspan="2" align="left"><code>megalodon:~$ cat megalodon.yaml</code></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td width="50%" valign="top"><code>├─ ◈ curso:</code><br><br>
        <img src="docs/assets/stack/modulos.svg" height="48" alt="Módulos">
        <img src="docs/assets/stack/retos.svg" height="48" alt="Retos">
        <img src="docs/assets/stack/capturas.svg" height="48" alt="Capturas">
        <img src="docs/assets/stack/filtros.svg" height="48" alt="Filtros"><br>
        <sub><code>8 módulos · 32 lecciones · 58 retos · 64 ejercicios · 60 «Pruébalo» · 578 paquetes · 137 campos · 41 términos</code></sub>
      </td>
      <td width="50%" valign="top"><code>├─ ⌕ analista:</code><br><br>
        <img src="docs/assets/stack/experto.svg" height="48" alt="Información experta">
        <img src="docs/assets/stack/flujos.svg" height="48" alt="Seguir flujo">
        <img src="docs/assets/stack/estadisticas.svg" height="48" alt="Estadísticas"><br>
        <sub><code>información experta · objetos HTTP · credenciales · seguir flujo TCP/UDP · conversaciones · endpoints · E/S · informe DFIR · Suricata/Sigma</code></sub>
      </td>
    </tr>
    <tr>
      <td valign="top"><code>├─ ✦ aplicacion:</code><br><br>
        <img src="docs/assets/stack/javascript.svg" height="48" alt="JavaScript">
        <img src="docs/assets/stack/html.svg" height="48" alt="HTML">
        <img src="docs/assets/stack/css.svg" height="48" alt="CSS">
        <img src="docs/assets/stack/idiomas.svg" height="48" alt="ES / EN">
        <img src="docs/assets/stack/lucide.svg" height="48" alt="Lucide"><br>
        <sub><code>JavaScript · HTML · CSS · ES/EN · Lucide</code></sub>
      </td>
      <td valign="top"><code>├─ ⚙ build_ci_cd:</code><br><br>
        <img src="docs/assets/stack/nodejs.svg" height="48" alt="Node.js">
        <img src="docs/assets/stack/git.svg" height="48" alt="Git">
        <img src="docs/assets/stack/githubactions.svg" height="48" alt="GitHub Actions">
        <img src="docs/assets/stack/githubpages.svg" height="48" alt="GitHub Pages"><br>
        <sub><code>Node.js · Git · GitHub Actions · GitHub Pages</code></sub>
      </td>
    </tr>
    <tr>
      <td valign="top"><code>├─ ◉ pruebas:</code><br><br>
        <img src="docs/assets/stack/pruebas.svg" height="48" alt="node:test">
        <img src="docs/assets/stack/navegador.svg" height="48" alt="Playwright">
        <img src="docs/assets/stack/accesibilidad.svg" height="48" alt="axe-core"><br>
        <sub><code>node:test 36 · Playwright 33 · axe-core 0 violaciones · 425 filtros contra tshark</code></sub>
      </td>
      <td valign="top"><code>╰─ ⌁ seguridad:</code><br><br>
        <img src="docs/assets/stack/csp.svg" height="48" alt="CSP">
        <img src="docs/assets/stack/sin-terceros.svg" height="48" alt="Sin terceros"><br>
        <sub><code>CSP con hashes · connect-src 'none' · cero peticiones de red</code></sub>
      </td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colspan="2"><code>version: 1.6.1&nbsp;&nbsp;·&nbsp;&nbsp;filtros: Wireshark 4.x&nbsp;&nbsp;·&nbsp;&nbsp;pruebas: 69 ok&nbsp;&nbsp;·&nbsp;&nbsp;licencia: propietaria</code></td>
    </tr>
  </tfoot>
</table>

</div>

---

## <img src="docs/assets/icons/sparkles.svg" width="20" height="20" valign="middle"/> Novedades

### 1.6.0 · diciembre de 2026 · Entreno, asistente y filtros contrastados

- **Entreno de filtros.** 64 ejercicios cortos en 8 niveles, de ARP a Kerberos, para teclear hasta que salgan solos. `Enter` comprueba y `Enter` otra vez pasa al siguiente. En 16 de ellos el filtro ya está escrito, pero roto: hay que encontrar qué falta o qué sobra. Si pides una pista o la solución, el ejercicio queda en **Repasar** hasta que te salga solo.
- **Asistente en vivo.** Debajo de la barra lees en palabras lo que pide tu filtro. Si algo no cuadra (sintaxis de tcpdump, un campo sin `== 1`, `&&` y `||` mezclados, `"get"` en minúsculas, condiciones imposibles…), dice qué pasa y propone el arreglo. Al fallar un reto te dice qué tienen en común los paquetes que faltan o que sobran. No ejecuta nada ni sale del navegador, y se apaga en Ajustes.
- **Filtros que ya no mienten.** La barra daba por buenos filtros que el Wireshark real rechaza, como `tcp.port == 65536`, `tcp AND http` o `ip.addr == "10.0.0.1"`, y `tcp contains` no encontraba nada. Está corregido, y un contraste nuevo ejecuta 425 filtros en tshark y en Megalodon y compara paquete a paquete.
- **Zona para soltar capturas**, **pestañas líquidas** y **tarjetas de nivel** adaptadas de [Pin UI](https://www.pinui.xyz), y **siete colores de acento** en Ajustes.
- **Las IP se leen enteras.** En pantallas estrechas se cortaban y `.10` y `.20` parecían iguales. En el móvil la lista se desplaza a lo ancho.

### 1.5.0 · diciembre de 2026 · Informe DFIR de tu captura

- **Informe DFIR local.** En el Laboratorio libre —y en cualquier captura— «Exportar» genera un Markdown en español o inglés desde los paquetes mostrados: resumen, protocolos, endpoints, conversaciones, DNS, TLS SNI, hosts y peticiones HTTP, información experta, señales para revisar e indicadores. No incluye contraseñas, usuarios de credenciales ni query strings. Puede contener IP y dominios de la captura, así que trátalo como material sensible.
- **Reglas Suricata y Sigma sugeridas.** Salen solo de indicadores DNS, SNI y hosts HTTP válidos y saneados, con identificadores deterministas. Son un punto de partida para revisar y ajustar, no reglas listas para producción ni veredictos sobre la captura.
- **Importación más dura.** Tus `.pcap`/`.pcapng` se siguen leyendo solo en el navegador, ahora con límite de 100.000 paquetes además de 64 MB, rechazo de longitudes truncadas u hostiles y soporte de enlaces raw IP y Linux cooked además de Ethernet.

### 1.4.0 · noviembre de 2026 · Perfil, «Acerca de», tema con gota y buscador nuevo

- **Tu perfil, configurable.** Pon tu nombre, tu tipo de perfil (estudiante, profesional, docente, autodidacta o cambio de carrera), tu rol (pentester, SOC, sistemas, redes, desarrollo, auditoría, GRC… u otro escrito por ti) y el color de tu avatar. Se guarda al momento y solo en tu navegador. La tarjeta muestra XP, nivel, retos, insignias y un **mapa de actividad** de las últimas 15 semanas con tu racha. Tu avatar y tu rol aparecen abajo en la barra lateral.
- **«Acerca de»**, como en Rosetta: el autor con sus enlaces, los **laboratorios** (Megalodon, Blue-Jr, WhiteFox, Atlas GRC y Astrolabio) y las **herramientas GRC y de seguridad** del ecosistema (ARGOS, Rosetta, ENS Compliance Studio, KAIROS, CTEM-Nexus, ENS AD Auditor, MCP-Shield y Norvik), con «Estás aquí» en Megalodon, privacidad, licencias y avisos.
- **Interruptor de tema con gota**, adaptado del Theme Switch de [Pin UI](https://www.pinui.xyz/components/theme-switch): un botón cuadrado con la luna en claro y el sol en oscuro. Al pulsarlo cae una gota del color del tema nuevo, se aplasta, el botón cede, salen dos ondas y el tema nuevo se abre en círculo sobre la página real. En Ajustes puedes elegir **Lluvia** (charcos que crecen hasta cubrirlo todo) o **Fundido**.
- **Buscador nuevo**, adaptado de la Search Card de [Pin UI](https://www.pinui.xyz/components/search-card): la píldora crece hasta ser una tarjeta con tus **búsquedas recientes**. Cada una lleva su baldosa de color y una papelera, y bajo la fila activa se desliza una lámina. Tiene «Borrar todo» y «Restaurar», y **fichas de categoría** para acotar la búsqueda, con un contador que rueda.
- **Portada sin barra**, como en Blue-Jr: el botón del lateral y el buscador quedan arriba a la izquierda y los interruptores a la derecha, flotando sobre la ilustración. El resto de páginas conserva la barra.
- **Hoja «Más» del móvil** con perfil y «Acerca de»; se cierra arrastrándola hacia abajo.

### 1.3.2 · noviembre de 2026 · Logo y más aire

- **Logo nuevo** del megalodón de plano técnico con su aro de radar, en la barra lateral, en el móvil y en el icono de la pestaña.
- **Más espacio** entre la portada, las tarjetas de progreso y las secciones.

### 1.3.1 · noviembre de 2026 · Portada con la ilustración

- **Fuera el megalodón 3D.** La portada vuelve a la ilustración del megalodón como plano técnico azul, en mejor calidad (AVIF y WebP de 1983 px, unos 70 KB cada uno). La página pesa unos 100 KB menos y ya no necesita WebGL.
- **Encuadre.** Con la barra lateral, la portada es más estrecha: el tiburón queda a la derecha del título a 1280, 1440 y 1920 px, también con la barra plegada, y una prueba lo comprueba.

### 1.3.0 · noviembre de 2026 · Armazón nuevo y todo en inglés

- **Barra lateral a la izquierda**, como en BlueJr y RiskManager-Jr. Muestra los ocho módulos con su progreso: un punto gris si no lo has empezado, ámbar si está a medias y verde si está terminado, y los retos resueltos. Abajo van el nivel y la XP, y un indicador se desliza hasta la sección activa.
- **Se pliega** con el botón de la barra superior o con `[`, y recuerda el estado. Plegada queda un carril de iconos que se despliega por encima al pasar el ratón o al llegar con el teclado.
- **En el móvil, barra de pestañas abajo** (Inicio, Módulos, Laboratorio, Chuleta y Más). «Más» abre una hoja con Glosario, Ajustes, Ayuda y Atajos.
- **Interruptores de idioma (ES|EN) y de tema (claro|oscuro)** en la barra superior, con el mismo dibujo que en las demás herramientas. El pomo del tema se estira al pulsarlo.
- **Interfaz completa en inglés**. El árbol de detalle usa las etiquetas reales de Wireshark (`Frame 1: 77 bytes on wire`, `Sequence Number`, `Request Method`). También están en inglés los mensajes de los retos, los errores del filtro, los diálogos, la ayuda, los niveles y los títulos e insignias de los módulos. Una prueba recorre los 578 paquetes y falla si queda una etiqueta en español.

### 1.2.0 · noviembre de 2026 · Herramientas de analista

- **Información experta** (`E`), **objetos HTTP**, **credenciales**, **buscar paquete** (`Ctrl F`) por filtro, cadena o hex, **ir al paquete** (`Ctrl G`), **formato de tiempo**, **seguir flujo UDP** y **endpoints**.
- Cinco retos nuevos que obligan a usarlas, y un recorrido e2e que resuelve el curso entero desde la interfaz.

### 1.1.0 · noviembre de 2026 · El megalodón 3D

- Megalodón en tiempo real con **WebGL2 puro** en la portada, con la boca modelada según la anatomía documentada y el mordisco de Tricas (1985). Incluye la vista **Plano técnico** con cotas.
- Pruebas del motor, e2e con axe-core, CI y publicación en GitHub Pages.

### 1.0.0

- El laboratorio original: 8 módulos, capturas construidas byte a byte, filtros de visualización y retos.

## Índice

- [Novedades](#-novedades)
- [Cómo se usa](#-cómo-se-usa)
- [Mapa mental](#-mapa-mental)
- [Vistas](#-vistas)
- [Cómo se corrige](#-cómo-se-corrige)
- [Herramientas de analista](#-herramientas-de-analista)
- [Capturas](#-capturas)
- [Movimiento y diseño](#-movimiento-y-diseño)
- [Arranque rápido](#-arranque-rápido)
- [Arquitectura](#-arquitectura)
- [Privacidad y seguridad](#-privacidad-y-seguridad)
- [Pruebas](#-pruebas)
- [Hoja de ruta](#-hoja-de-ruta)
- [Limitaciones conocidas](#-limitaciones-conocidas)
- [Estructura](#-estructura)
- [Cómo citar](#-cómo-citar)
- [Licencia](#-licencia)
- [Autor](#-autor)

---

## <img src="docs/assets/icons/route.svg" width="20" height="20" valign="middle"/> Cómo se usa

1. **Elige un módulo** en la barra lateral (o en la barra de pestañas del móvil). Empieza por el 1 si nunca has abierto Wireshark.
2. **Lee la lección.** Es corta y trae botones «Pruébalo» que aplican el filtro en la captura. En el módulo 1, un diagrama de escalera anima el saludo TCP; cada flecha abre su paquete.
3. **Investiga en la captura.** Filtra, sigue flujos, abre la información experta o las estadísticas. La barra de filtros te dice al momento si el filtro es válido y, si no, por qué.
4. **Resuelve los retos.** Escribe el filtro, elige el paquete o responde. Si te atascas, tienes hasta tres pistas por reto.
5. **Entrena los filtros.** En «Entreno» repites con las manos lo que has leído: teclear, `Enter`, siguiente. Vuelve a «Repasar» hasta vaciarlo.
6. **Llévatelo.** Exporta la captura en `.pcapng` o `.pcap`, completa o solo lo filtrado, y repite el reto en Wireshark. En el laboratorio libre puedes abrir tus propias capturas y generar un informe DFIR y reglas sugeridas desde los paquetes mostrados.

## <img src="docs/assets/icons/brain-circuit.svg" width="20" height="20" valign="middle"/> Mapa mental

```mermaid
mindmap
  root((Megalodon))
    Capturas sintéticas
      8 escenarios y 578 paquetes
      Construidas byte a byte
      Semilla fija y deterministas
      Contrastadas con tshark
    Ruta de 8 módulos
      El saludo TCP
      HTTP al desnudo
      Cookies y credenciales
      DNS
      TLS
      Ataques web
      Directorio Activo
      Caza en el SOC
    Espacio tipo Wireshark
      Lista, árbol y bytes
      Filtros de Wireshark 4.x
        Validación al escribir
        Autocompletado
        ¿Querías decir…?
        Asistente en vivo
      Reglas de color
      Exportar pcapng y pcap
      Informe DFIR y reglas Suricata/Sigma
    Herramientas de analista
      Información experta
      Objetos HTTP
      Credenciales
      Seguir flujo TCP y UDP
      Estadísticas
      Buscar e ir al paquete
      Formato de tiempo
    Aprender
      32 lecciones
      58 retos con pistas
      Entreno de 64 ejercicios
      XP, niveles e insignias
      Chuleta y glosario
    Garantías
      Un solo HTML sin conexión
      CSP por hashes
      WCAG 2.2 AA con axe
      Español e inglés
```

## <img src="docs/assets/icons/list-checks.svg" width="20" height="20" valign="middle"/> Vistas

| | Vista | Contenido |
|---|---|---|
| <img src="docs/assets/icons/house.svg" width="18"/> | **Inicio** | Ilustración del megalodón, siguiente módulo recomendado, XP, nivel, retos resueltos, insignias, los ocho módulos y cómo funciona. |
| <img src="docs/assets/icons/layers.svg" width="18"/> | **Módulo** | Lección con «Pruébalo» y retos a la izquierda; captura del módulo a la derecha. En el móvil, pestañas Lección, Retos y Wireshark. |
| <img src="docs/assets/icons/target.svg" width="18"/> | **Entreno** | 64 ejercicios de filtros en 8 niveles, con pestañas Todos, Sin hacer y Repasar. Cada uno abre su captura con la barra lista para escribir. |
| <img src="docs/assets/icons/flask-conical.svg" width="18"/> | **Laboratorio libre** | Cualquiera de las ocho capturas, o la tuya en `.pcap` o `.pcapng` (suéltala en la página o elígela), con informe DFIR y reglas sugeridas desde la vista mostrada. |
| <img src="docs/assets/icons/book-open.svg" width="18"/> | **Chuleta** | Los filtros de uso diario, con copiar y probar en el laboratorio, y la tabla de los 137 campos. |
| <img src="docs/assets/icons/languages.svg" width="18"/> | **Glosario** | 41 términos de redes y pentesting, con buscador. |
| <img src="docs/assets/icons/user-round.svg" width="18"/> | **Perfil** | Nombre, tipo de perfil, rol (o uno propio) y color del avatar, con guardado al instante. XP, nivel, retos, insignias y mapa de actividad de 15 semanas con tu racha. |
| <img src="docs/assets/icons/waypoints.svg" width="18"/> | **Acerca de** | Autor y enlaces, los cinco laboratorios y las ocho herramientas del ecosistema, privacidad, licencias y avisos de independencia. |
| <img src="docs/assets/icons/terminal.svg" width="18"/> | **Búsqueda** (`Ctrl K`) | Páginas, módulos, lecciones, retos, glosario, filtros, campos y acciones (tema, idioma, barra lateral). Recuerda tus seis últimas búsquedas y acota por categorías. `Supr` quita un reciente; `Esc` primero borra y luego cierra. |
| <img src="docs/assets/icons/settings.svg" width="18"/> | **Ajustes, ayuda y atajos** | Tema, color de acento, efecto al cambiar de tema (gota, lluvia o fundido), idioma, asistente de filtros, números de secuencia relativos, colores y borrar el progreso; guía de las tres zonas y de las herramientas; atajos (`?`). |

## <img src="docs/assets/icons/target.svg" width="20" height="20" valign="middle"/> Cómo se corrige

Cada reto se comprueba contra la captura en el navegador, sin servidor:

| Tipo | Se da por bueno cuando… |
|---|---|
| **Filtro** | El filtro muestra exactamente los paquetes de la solución. Si no, te dice cuántos muestra, cuántos faltan y cuántos sobran, con un ejemplo. En algunos retos basta con cubrir un conjunto permitido. |
| **Paquete** | El paquete seleccionado cumple la condición del reto (por ejemplo, ser el `SYN, ACK` del saludo). |
| **Respuesta** | La respuesta coincide sin tener en cuenta mayúsculas ni tildes. Las contraseñas tienen que ser exactas, y las listas de números valen en cualquier orden. |
| **Test** | La opción es la correcta. Las fallidas se descartan. |

| Puntos | Valor |
|---|---|
| Reto sin pistas | 10 XP |
| Con 1, 2 o 3 pistas | 8, 6 o 5 XP |
| Módulo terminado | Insignia y 20 XP de bonus |
| Niveles | Alevín (0), Tintorera (80), Tiburón martillo (200), Gran blanco (380) y Megalodón (600) |

En el **Entreno** vale cualquier filtro que muestre los mismos paquetes que la solución. Se rechazan los atajos por número de paquete (`frame.number in {…}`), que acertarían sin aprender nada. No da XP, para que los niveles sigan midiendo el curso.

Una prueba resuelve cada reto con su solución de referencia contra su captura. Otra lo hace desde la interfaz, reto a reto, hasta ganar las 8 insignias.

## <img src="docs/assets/icons/compass.svg" width="20" height="20" valign="middle"/> Herramientas de analista

| | Herramienta | Comportamiento |
|---|---|---|
| <img src="docs/assets/icons/flask-conical.svg" width="18"/> | **Filtros de visualización** | 137 campos con la semántica de Wireshark 4.x: `==` sobre cualquier valor, `in {80, 443}`, rangos, `contains`, `matches` y funciones. Autocompletado con `Tab`. Si el filtro falla, explica el error, marca su posición y sugiere el campo que quizá querías («¿Querías decir…?»). |
| <img src="docs/assets/icons/brain-circuit.svg" width="18"/> | **Asistente de filtros** | Reglas propias sobre el filtro ya analizado y la captura abierta, sin IA ni red. Explica el filtro en palabras (ES/EN) y detecta 19 errores típicos. La barra se pone amarilla cuando el filtro es válido pero probablemente no es lo que quieres. En el Entreno avisa del problema sin dar la solución. |
| <img src="docs/assets/icons/sparkles.svg" width="18"/> | **Información experta** (`E`) | Mensajes y severidades de Wireshark: `Connection reset (RST)` es *Warning* y `Connection establish request (SYN)` es *Chat*. Salta a cada paquete y permite filtrarlos. |
| <img src="docs/assets/icons/book-open.svg" width="18"/> | **Objetos HTTP** | Cuerpos reconstruidos con host, tipo, tamaño y nombre seguro. La vista previa muestra texto (nunca interpreta el HTML de la captura) y permite descargar. |
| <img src="docs/assets/icons/lock-keyhole.svg" width="18"/> | **Credenciales** | HTTP Basic, FTP y NTLMSSP, con salto al campo exacto del árbol. |
| <img src="docs/assets/icons/waypoints.svg" width="18"/> | **Seguir flujo** (`F`) | TCP o UDP según el paquete, con cliente y servidor en colores y paso al flujo anterior o siguiente. |
| <img src="docs/assets/icons/network.svg" width="18"/> | **Estadísticas** (`S`) | Conversaciones (Ethernet, IPv4, TCP, UDP), endpoints IPv4, jerarquía de protocolos y gráfico de E/S que compara el filtro con el total. |
| <img src="docs/assets/icons/target.svg" width="18"/> | **Buscar e ir al paquete** | `Ctrl F` busca por filtro, cadena o hex desde el paquete seleccionado y da la vuelta al llegar al final. `Ctrl G` lleva al paquete y avisa si el filtro lo oculta. |
| <img src="docs/assets/icons/telescope.svg" width="18"/> | **Formato de tiempo** | Desde el inicio, desde el anterior capturado, desde el anterior mostrado u hora UTC. Con «desde el anterior mostrado» el beacon de 60 s del módulo 8 salta a la vista. |
| <img src="docs/assets/icons/flask-conical.svg" width="18"/> | **Informe DFIR y reglas** | Desde «Exportar», Markdown ES/EN y reglas Suricata (`.rules`) o Sigma (`.yml`) generados localmente sobre los paquetes mostrados. El informe no incluye contraseñas ni query strings; las reglas salen de indicadores DNS/SNI/HTTP validados y requieren revisión antes de producción. |

## <img src="docs/assets/icons/image.svg" width="20" height="20" valign="middle"/> Capturas

<table>
<tr>
<td width="50%"><img src="docs/capturas/entreno.webp" alt="Entreno de filtros con el progreso, las pestañas Todos, Sin hacer y Repasar y las tarjetas de los niveles 1 y 2"/><br/><sub><b>Entreno</b> · 64 ejercicios en 8 niveles, con lo que queda por repasar</sub></td>
<td width="50%"><img src="docs/capturas/entreno-corregido.webp" alt="Ejercicio de HTTP resuelto: el filtro en verde, los tres errores del servidor y la explicación"/><br/><sub><b>Ejercicio resuelto</b> · qué has pedido, por qué es correcto y <code>Enter</code> para seguir</sub></td>
</tr>
<tr>
<td colspan="2"><img src="docs/capturas/asistente.webp" alt="Laboratorio libre con un filtro de tcpdump escrito: el asistente explica que es sintaxis de captura y propone el filtro de visualización equivalente"/><br/><sub><b>Asistente</b> · reconoce la sintaxis de tcpdump y propone el filtro equivalente; encima, la zona para soltar tu captura</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/capturas/modulo-1.webp" alt="Módulo 1 con la lección, el diagrama de escalera y Wireshark al lado"/><br/><sub><b>Módulo 1</b> · lección con diagrama de escalera y Wireshark al lado</sub></td>
<td width="50%"><img src="docs/capturas/experto.webp" alt="Información experta del módulo 6"/><br/><sub><b>Información experta</b> · avisos y severidades del módulo 6</sub></td>
</tr>
<tr>
<td><img src="docs/capturas/objetos-http.webp" alt="Objetos HTTP con la vista previa de robots.txt"/><br/><sub><b>Objetos HTTP</b> · el robots.txt que delata la copia de seguridad</sub></td>
<td><img src="docs/capturas/beacon.webp" alt="Peticiones al C2 con el formato de tiempo desde el anterior mostrado"/><br/><sub><b>Beacon de C2</b> · «desde el anterior mostrado» marca los 60 s</sub></td>
</tr>
<tr>
<td><img src="docs/capturas/lateral-plegado.webp" alt="Barra lateral plegada desplegándose por encima al pasar el ratón"/><br/><sub><b>Barra lateral plegada</b> · el carril se despliega por encima al pasar el ratón</sub></td>
<td><img src="docs/capturas/ingles-claro.webp" alt="Laboratorio libre en inglés y en modo claro"/><br/><sub><b>Inglés y modo claro</b> · interruptores ES|EN y claro|oscuro</sub></td>
</tr>
<tr>
<td><img src="docs/capturas/perfil.webp" alt="Perfil con avatar, nombre, rol y tipo de perfil, estadísticas, mapa de actividad, insignias y el formulario para editarlos"/><br/><sub><b>Perfil</b> · nombre, tipo, rol y color; actividad e insignias</sub></td>
<td><img src="docs/capturas/acerca.webp" alt="Acerca de con el autor, sus enlaces y los laboratorios del ecosistema, con Estás aquí en Megalodon"/><br/><sub><b>Acerca de</b> · autor, laboratorios y herramientas del ecosistema</sub></td>
</tr>
<tr>
<td><img src="docs/capturas/buscador.webp" alt="Buscador abierto desde la píldora con cuatro búsquedas recientes, la papelera en la fila activa y las fichas de categoría"/><br/><sub><b>Buscador</b> · recientes con su baldosa, papelera y fichas de categoría</sub></td>
<td><img src="docs/capturas/tema-gota.webp" alt="Cambio de tema a mitad: el tema claro se abre en círculo desde el botón de tema sobre la página oscura, con las ondas de la gota"/><br/><sub><b>Tema con gota</b> · el tema nuevo se abre desde el botón</sub></td>
</tr>
<tr>
<td colspan="2"><img src="docs/capturas/inicio-oscuro.webp" alt="Portada en modo oscuro con los controles flotando sobre la ilustración"/><br/><sub><b>Modo oscuro</b> · la misma portada con el tema oscuro</sub></td>
</tr>
</table>

<p align="center">
  <img src="docs/capturas/movil-entreno.webp" alt="Entreno de filtros en el móvil" width="200"/>
  &nbsp;&nbsp;
  <img src="docs/capturas/movil-pestanas.webp" alt="Módulo 1 en el móvil con la barra de pestañas abajo" width="200"/>
  &nbsp;&nbsp;
  <img src="docs/capturas/movil-mas.webp" alt="Hoja Más con el perfil, glosario, acerca de, ajustes, ayuda y atajos" width="200"/>
  &nbsp;&nbsp;
  <img src="docs/capturas/movil.webp" alt="Inicio en el móvil" width="200"/>
  <br/><sub><b>Móvil</b> · barra de pestañas abajo y hoja «Más» con perfil, glosario, acerca de, ajustes, ayuda y atajos (se cierra arrastrando)</sub>
</p>

## <img src="docs/assets/icons/wand-sparkles.svg" width="20" height="20" valign="middle"/> Movimiento y diseño

Siguiendo los principios de Emil Kowalski y el diseño de Apple:

| Pieza | Comportamiento |
|---|---|
| Barra lateral | Se pliega en 320 ms con la curva de cajón de iOS (`cubic-bezier(0.32, 0.72, 0, 1)`). Plegada, se despliega por encima sin mover el contenido. El indicador de la sección activa se desliza en 340 ms. |
| Entrada del lateral | Los elementos entran escalonados 25 ms (300 ms cada uno), solo en la primera carga. |
| Interruptor de tema | Adaptado de Pin UI. La luna y el sol giran un cuarto de vuelta en 450 ms. **Gota**: cae con física real (s = v₀·t + ½·g·t²) y se estira con la velocidad conservando el volumen. Al llegar se aplasta, el botón cede y vuelve con un muelle (520 ms), salen dos ondas y el tema nuevo se abre en círculo desde el impacto con View Transitions (1050 ms, curva de cajón). **Lluvia**: trazos inclinados por el viento y charcos que crecen y se unen; cada charco nace en su celda y crece hasta la diagonal de esa celda, así que la cobertura está garantizada. Pulsar a mitad lo interrumpe y aplica al momento el último tema pedido. |
| Buscador | Adaptado de Pin UI. La píldora se abre en tarjeta en 560 ms (recorte que crece desde la píldora, con el arranque suave de la curva). El contenido entra 140 ms después y las filas, escalonadas cada 45 ms. La lámina se desliza en 240 ms bajo la fila activa y la papelera aparece en 220 ms. Una fila quitada se pliega en 260 ms y el contador de categorías rueda en 320 ms. Al cerrar, todo vuelve a la píldora. |
| Hoja «Más» (móvil) | Sale desde abajo con la curva de cajón (420 ms). Se arrastra 1:1 con el dedo (hacia arriba se resiste) y se cierra si pasas el 40 % de su altura o si la lanzas rápido. Si no, vuelve en 240 ms. |
| Botones | Se hunden al pulsarlos, entre el 94 % y el 98,5 % de su tamaño según la pieza (los pequeños, más). |
| Zona para soltar | Adaptada de Pin UI. Al arrastrar una captura sobre la página, la zona crece un 2 % y sus bordes laten hacia dentro. Al soltar se convierte en una píldora con el resultado y vuelve sola. |
| Pestañas líquidas | Adaptadas de Pin UI. Una gota se estira de la pestaña antigua a la nueva; con movimiento reducido, cambia sin viaje. |
| Cambio de vista | El contenido entra en 240 ms con `ease-out`. |
| Nivel y XP | El nivel da un pequeño salto con muelle (450 ms) cada vez que sumas XP. |
| Portada | La ilustración se acerca muy despacio (36 s, ida y vuelta) para dar profundidad. |
| Movimiento reducido | Sin desplazamientos ni bucles. Las transiciones del lateral son instantáneas, el tema cambia sin gota ni lluvia, el buscador solo se funde y la ilustración de la portada queda quieta. |

Oscuro casi negro frío (`#0b0d11` / `#12151b`) o claro gris perla (`#f3f5f8` / `#ffffff`), con un solo acento, azul por defecto (`#6cb2ff` en oscuro y `#143f94` en claro) y seis más para elegir: cian, turquesa, violeta, rosa, ámbar y carmesí, todos con contraste de texto de 7:1 o más en los dos temas. Tipografía del sistema (SF Pro en Apple) y monoespaciada del sistema para paquetes, bytes y filtros. Iconos solo de **Lucide**.

## <img src="docs/assets/icons/rocket.svg" width="20" height="20" valign="middle"/> Arranque rápido

**En línea:** [heindall92.github.io/megalodon](https://heindall92.github.io/megalodon/). Se publica con cada cambio en `main`.

**En local, sin instalar nada:** descarga [`megalodon.html`](https://github.com/heindall92/megalodon/releases/latest/download/megalodon.html) de la [última versión](https://github.com/heindall92/megalodon/releases/latest) y ábrelo en el navegador. Es la aplicación completa en un fichero.

**Para desarrollar** (Node.js 20 o superior):

```bash
git clone https://github.com/heindall92/megalodon.git
cd megalodon
npm install            # Playwright y axe-core, solo para las pruebas
npm run build          # src/ → dist/index.html y megalodon.html
./run_tests.sh         # compilación al día, motor, idioma y e2e con axe
```

| Comando | Qué hace |
|---|---|
| `npm run build` | Genera `dist/index.html` y `megalodon.html` (idénticos) con la CSP calculada. |
| `node scripts/build.mjs --check` | Falla si los HTML no corresponden a `src/` (lo usa la CI). |
| `npm run test:engine` | Motor, idioma, Entreno y asistente (`node:test`, sin navegador). |
| `npm run test:tshark` | Ejecuta 425 filtros en tshark y en Megalodon y compara los paquetes. Necesita `tshark` instalado; si no está, lo dice y no falla. |
| `npm run test:e2e` | Aplicación en Chromium: curso completo, herramientas, armazón, CSP y accesibilidad. |
| `npm test` | Compilación, motor y e2e, con las e2e repartidas en tres procesos (`E2E_JOBS`). `E2E_ONLY='axe'` repite solo las que casen. |
| `node scripts/capturas.mjs` | Regenera las capturas de este README a partir de `dist/`. Con `PW_CHROMIUM` usa un Chrome ya instalado, igual que las e2e. |
| `git tag vX.Y.Z && git push origin vX.Y.Z` | Publica la Release con `megalodon.html` y su SHA-256 adjuntos (workflow `release`). Se niega si la etiqueta, `package.json`, la aplicación, la insignia y `CHANGELOG.md` no dicen la misma versión. |

## <img src="docs/assets/icons/network.svg" width="20" height="20" valign="middle"/> Arquitectura

```mermaid
flowchart LR
    subgraph SRC[src/]
      T[index.html<br/>plantilla]
      C[styles.css<br/>tokens, claro y oscuro]
      E[engine/*.js<br/>paquetes, escenarios,<br/>disector, filtros,<br/>asistente, análisis]
      K[(content/*.js<br/>módulos, lecciones, retos,<br/>ejercicios, glosario)]
      A[app/00…90-*.js<br/>interfaz y ES/EN]
      I[assets/<br/>póster AVIF y WebP]
    end
    T & C & E & K & A & I --> B[scripts/build.mjs<br/>un ámbito compartido,<br/>CSP con hashes]
    B --> H[dist/index.html<br/>megalodon.html]
    H --> N((Navegador))
    N <--> LS[(localStorage<br/>megalodon.v1)]
    E & K --> TN[node:test]
    H --> PW[Playwright + axe-core]
    H --> GP[GitHub Pages]
```

- **Sin framework ni dependencias en ejecución.** JavaScript sin compilar, concatenado en orden en un solo ámbito.
- **Motor independiente de la interfaz.** Los constructores de paquetes, el disector, los filtros, las estadísticas, el análisis y el informe/reglas no tocan el DOM. Las pruebas los cargan en Node con el mismo ámbito que el navegador.
- **Capturas deterministas.** Con la semilla fija, los retos se comprueban contra los mismos bytes en el navegador, en las pruebas y en el `.pcapng` exportado.
- **Idioma en la capa de presentación.** El motor genera sus textos en español. La interfaz traduce los errores del filtro y las etiquetas del árbol, y una prueba garantiza que no se escapa ninguno.

## <img src="docs/assets/icons/lock-keyhole.svg" width="20" height="20" valign="middle"/> Privacidad y seguridad

- **Un único HTML autocontenido.** Sin CDN, sin fuentes externas, sin analítica y sin peticiones de red.
- **CSP** generada en el build: `default-src 'none'`, `script-src` y `style-src` solo por hash, `connect-src 'none'`. La compilación falla si el HTML carga algo externo, y las e2e bloquean cualquier petición que no sea `file:`, `data:` o `blob:`.
- **El contenido de las capturas se trata como texto.** Toda salida al DOM pasa por `esc()`. Los objetos HTTP se previsualizan con `textContent`, nunca como HTML.
- **Tus capturas no salen del equipo.** Los `.pcap` y `.pcapng` que abres se leen en el navegador, con límites de 64 MB, 100.000 paquetes y 1 MB por paquete. El informe y las reglas también se generan localmente; el informe puede contener IP y dominios, pero no contraseñas, usuarios de credenciales ni query strings.
- **Progreso y perfil locales.** Tu progreso, tu perfil y tus búsquedas recientes solo se guardan en `localStorage`, con la clave `megalodon.v1`. Al cargarse, el perfil se limpia: tipo, rol y color solo admiten valores de una lista, y el texto libre se recorta (60 y 40 caracteres) y siempre se escapa al pintarse. Una prueba mete `<img onerror>` como nombre y comprueba que se ve como texto.
- **Capturas sintéticas.** Usan direcciones de laboratorio y dominios de prueba. Ver [SECURITY.md](SECURITY.md).

## <img src="docs/assets/icons/flask-conical.svg" width="20" height="20" valign="middle"/> Pruebas

| Suite | Pruebas | Qué comprueba |
|---|---|---|
| Motor (`engine.test.mjs`) | 18 | Las 8 capturas se generan, se disecan y son deterministas. Exportar a pcap/pcapng y releer conserva cada byte. **Los 58 retos tienen solución comprobable** contra su captura, y las respuestas derivadas (avisos, intervalo del beacon, Base64 exfiltrado, firma ZIP) se recalculan desde los paquetes. Los 60 «Pruébalo» compilan y muestran paquetes. También comprueba la sintaxis de filtros de Wireshark 4.x, la información experta, los objetos HTTP, las credenciales, el flujo UDP, el checksum RFC 1071, el informe DFIR sin secretos, las reglas Suricata/Sigma saneadas y la importación con límites, truncados hostiles y enlaces raw IP/Linux cooked. |
| Idioma (`i18n.test.mjs`) | 5 | Español e inglés tienen las mismas claves. Los ocho módulos tienen título, subtítulo e insignia en inglés. **Cada error del motor de filtros** y **cada etiqueta del árbol de detalle de los 578 paquetes** están traducidos, sin restos en español. |
| Entreno y asistente (`entreno.test.mjs`) | 12 | Las 64 soluciones aciertan, los 16 filtros rotos lo están de verdad y las pistas no regalan valores. El asistente explica en ES/EN y **cada arreglo que propone funciona** en su captura. También el contraste de los siete acentos y que existan todos los iconos. |
| Cita (`cita.test.mjs`) | 1 | Las fichas de GitHub y Zenodo llevan la versión, la fecha, el autor y la licencia de verdad. |
| E2E (`e2e.mjs`) | 33 | **El curso completo se resuelve desde la interfaz** (58 retos y 8 insignias). También cubre: <ul><li>Entreno: comprobar y pasar al siguiente con el teclado, pistas, «Repasar», filtros rotos e inglés;</li><li>asistente, zona para soltar capturas (válida, inválida y al arrastrar) y color de acento;</li><li>las IP de la lista enteras a 1440, 1280, 1100 y 390 px;</li><li>herramientas de analista, buscar e ir al paquete, formato de tiempo, flujo UDP y descarga del informe DFIR y de reglas Suricata desde la vista filtrada, en ES/EN y móvil;</li><li>buscador: nace de la píldora, guarda y quita recientes (papelera, `Supr`, «Borrar todo» y «Restaurar»), filtra por categorías y devuelve el foco;</li><li>perfil: guardado, lateral, inglés, texto que nunca es HTML, vaciarlo sin perder el progreso y el peor caso (nombre de 60 caracteres sin espacios a 1280 y 390 px);</li><li>«Acerca de»: los 13 proyectos, enlaces `https` con `noopener noreferrer`, «Estás aquí» y versión;</li><li>efectos de tema: gota centrada en el botón, lluvia, interrupción sin restos y movimiento reducido;</li><li>portada sin barra con los controles sobre la ilustración;</li><li>portada: la ilustración carga, el tiburón queda a la derecha del título a 1280, 1440 y 1920 px (también con la barra plegada) y se queda quieta con movimiento reducido;</li><li>barra lateral plegable (`[`, ratón y estado guardado);</li><li>interruptores de idioma y de tema;</li><li>móvil con la hoja «Más» y su cierre arrastrando;</li><li>CSP estricta y red bloqueada.</li></ul> |
| Accesibilidad (dentro de `e2e.mjs`) | — | axe-core (WCAG 2.2 A/AA) da **cero violaciones** en: <ul><li>10 vistas (también Entreno, perfil y «Acerca de») y el buscador abierto, a 1280 y 390 px, en claro y oscuro;</li><li>los diálogos de análisis y los Ajustes;</li><li>la barra lateral plegada;</li><li>la interfaz en inglés;</li><li>la hoja «Más».</li></ul> |
| Contraste con Wireshark (`tshark.mjs`) | 425 filtros | Aparte de la suite y de la CI: exporta las 8 capturas, ejecuta cada filtro del curso, del Entreno y de la chuleta en **tshark 4.2.2** y compara los números de paquete. Resultado del 22-12-2026: 0 diferencias, salvo 11 filtros con `http.request.uri`, donde Megalodon sigue a Wireshark 4.4 (el campo también aparece en las respuestas). |

La [integración continua](.github/workflows/tests.yml) ejecuta todo en cada *push* y *pull request* y comprueba que los HTML están al día.

## <img src="docs/assets/icons/calendar-clock.svg" width="20" height="20" valign="middle"/> Hoja de ruta

Detalle en [ROADMAP.md](ROADMAP.md).

- [x] 1.0.0 · El laboratorio: 8 módulos, capturas byte a byte, filtros y retos
- [x] 1.1.0 · Megalodón 3D, pruebas, CI y GitHub Pages
- [x] 1.2.0 · Herramientas de analista y recorrido del curso completo
- [x] 1.3.0 · Barra lateral plegable, barra de pestañas en el móvil, interruptores e interfaz en inglés
- [x] 1.3.1 · Portada con la ilustración del megalodón y sin el 3D
- [x] 1.3.2 · Logo nuevo, favicon y más aire en la portada
- [x] 1.4.0 · Perfil configurable, «Acerca de» con el ecosistema, tema con gota y buscador nuevo
- [x] 1.4.1 · Prueba de los efectos de tema estable en la CI
- [ ] Lecciones, retos y glosario en inglés, revisados a mano
- [x] 1.5.0 · Informe DFIR de tu captura, reglas Suricata/Sigma sugeridas e importación endurecida
- [x] 1.6.0 · Entreno de filtros, asistente en vivo, filtros contrastados con tshark y colores de acento
- [ ] 1.7.0 · Más capturas: SMB y movimiento lateral, VoIP/SIP y DHCP spoofing

## <img src="docs/assets/icons/triangle-alert.svg" width="20" height="20" valign="middle"/> Limitaciones conocidas

- **Contenido en español.** La interfaz está entera en inglés, con el árbol de detalle con las etiquetas de Wireshark. También lo están el Entreno, el asistente y las descripciones de los campos. Pero las lecciones, los enunciados y las pistas de los módulos y el glosario siguen en español, y la interfaz lo avisa.
- **Subconjunto de Wireshark.** Hay 137 campos y los protocolos de las capturas del curso. Una captura propia con otros protocolos se ve hasta la capa que el disector conoce.
- **El asistente trabaja con reglas.** Reconoce los errores que tiene programados, no cualquier error, y no sabe qué buscas. Si no dice nada, no significa que el filtro sea el que necesitas.
- **Sin captura en vivo.** El navegador no puede escuchar la interfaz de red; para eso está Wireshark.
- **Importación acotada.** Se leen capturas Ethernet, raw IP y Linux cooked de hasta 64 MB y 100.000 paquetes. Otros tipos de enlace y protocolos fuera del disector no se interpretan por completo.
- **Reglas sugeridas, no producción.** Las reglas Suricata/Sigma derivan de indicadores observados y pueden necesitar ajuste de campos, umbrales y contexto antes de usarlas en un sensor real.
- **El progreso vive en el navegador.** Si borras sus datos, se pierde.

## <img src="docs/assets/icons/folder-tree.svg" width="20" height="20" valign="middle"/> Estructura

```
megalodon/
│
├── 🧩 src/
│   ├── index.html              Plantilla
│   ├── styles.css              Tokens, claro y oscuro, barra lateral, móvil y movimiento
│   ├── engine/                 Motor sin DOM
│   │   ├── net.js              Constructores de tramas y checksums
│   │   ├── scenarios.js        Las 8 capturas, con semilla fija
│   │   ├── fields.js           137 campos de filtro
│   │   ├── dissect.js          Disector, árbol de detalle y rangos de bytes
│   │   ├── filter.js           Filtros de visualización y autocompletado
│   │   ├── stats.js            Conversaciones, endpoints, jerarquía, E/S y flujos
│   │   ├── analyze.js          Información experta, objetos HTTP, credenciales y flujo UDP
│   │   ├── coach.js            Asistente: explica, detecta errores y compara paquetes
│   │   └── report.js           Informe DFIR y reglas Suricata/Sigma sugeridas
│   ├── content/                Módulos, lecciones y retos; ejercicios (drills.js), chuleta, glosario y atajos
│   ├── app/                    Interfaz
│   │   ├── 00-iconos.js        Iconos Lucide en línea
│   │   ├── 05-i18n.js          Textos en español e inglés
│   │   ├── 10-state.js         Progreso, XP, niveles e insignias
│   │   ├── 20-ui.js            Diálogos, avisos y portapapeles
│   │   ├── 25-pinui.js         Pestañas líquidas y zona para soltar capturas
│   │   ├── 30-workspace.js     Espacio tipo Wireshark y árbol en inglés
│   │   ├── 40-dialogs.js       Seguir flujo, estadísticas y herramientas de analista
│   │   ├── 45-ladder.js        Diagrama de escalera del saludo TCP
│   │   ├── 50-views.js         Inicio, módulos, laboratorio, chuleta y glosario
│   │   ├── 55-entreno.js       Entreno de filtros: niveles y ejercicio
│   │   ├── 60-perfil.js        Perfil configurable y «Acerca de» con el ecosistema
│   │   ├── 80-fx.js            Cambio de tema con gota, lluvia o fundido (View Transitions)
│   │   ├── 85-search.js        Buscador: la píldora que se abre en tarjeta
│   │   └── 90-shell.js         Barra lateral, barra superior, pestañas, índice de búsqueda y ajustes
│   └── assets/                 Ilustración de la portada (AVIF y WebP), logo y favicon
│
├── 📦 dist/index.html          La aplicación generada (igual que megalodon.html)
├── 🛠️ scripts/                  build.mjs · capturas.mjs
├── 🧪 tests/                    engine · i18n · entreno · cita · e2e · tshark · load
├── 📄 docs/                     Capturas, cabecera e iconos del README
├── 🎨 .claude/skills/           Skills de diseño: impeccable, ui-ux-pro-max y las de Emil Kowalski
└── ⚙️ .github/workflows/        tests.yml · pages.yml
```

## <img src="docs/assets/icons/quote.svg" width="20" height="20" valign="middle"/> Cómo citar

Los datos para citar Megalodon están en [CITATION.cff](CITATION.cff). En GitHub, el botón **Cite this repository** de la columna derecha los da en formato APA y BibTeX. Citarlo no cambia lo que permite la [licencia](LICENSE).

## <img src="docs/assets/icons/scale.svg" width="20" height="20" valign="middle"/> Licencia

© 2026 Yoandy Ramírez Delgado. **Todos los derechos reservados** ([licencia](LICENSE)).

- Puedes usar la aplicación publicada para aprender, de forma personal y sin fines comerciales, y consultar el código.
- Copiar, redistribuir, modificar, crear obras derivadas, usarlo con fines comerciales o presentarlo como propio requiere autorización previa y por escrito.
- **No se aceptan contribuciones externas** ([CONTRIBUTING.md](CONTRIBUTING.md)): las pull requests de terceros se cierran sin revisarlas.

Megalodon es un proyecto independiente, sin relación con la Wireshark Foundation ni con INE/eLearnSecurity (eWPT). Wireshark es una marca de la Wireshark Foundation. El contenido es de redacción propia y se apoya en la [documentación pública de Wireshark](https://www.wireshark.org/docs/).

Componentes de terceros:

- iconos de [Lucide](https://lucide.dev) (ISC);
- el interruptor de tema, el buscador, la zona para soltar, las pestañas líquidas y las tarjetas de nivel se adaptan de [Pin UI](https://github.com/shadcn-labs/Pin-UI) (MIT, © Rachit Thakur), reescritos sin React ni Motion;
- logotipos de [Simple Icons](https://simpleicons.org) (CC0) en la tabla `megalodon.yaml`, cuyas marcas pertenecen a sus titulares;
- [Playwright](https://playwright.dev) y [axe-core](https://github.com/dequelabs/axe-core), solo para las pruebas.

## <img src="docs/assets/icons/user-round.svg" width="20" height="20" valign="middle"/> Autor

<table>
<tr>
<td align="center" width="100%" valign="top">
<img src="https://avatars.githubusercontent.com/u/238087465?v=4" alt="Yoandy Ramírez Delgado" width="110"/><br/>
<b>Yoandy Ramírez Delgado</b><br/>
<sub><b>Diseño y desarrollo de Megalodon</b></sub><br/>
<sub>Junior Pentester · eJPTv2 · AI Governance (ISO 42001) · SysAdmin</sub><br/><br/>
<a href="https://www.linkedin.com/in/yoandyrd92/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white"/></a>
<a href="https://github.com/heindall92"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white"/></a>
<a href="https://yoandyramirez.com"><img alt="Portafolio" src="https://img.shields.io/badge/Portafolio-3B8BFF?style=flat&logo=googlechrome&logoColor=white"/></a>
<a href="https://profile.hackthebox.com/profile/019c5812-b4ca-7315-b12f-14db6d2b42fa"><img alt="HackTheBox" src="https://img.shields.io/badge/HackTheBox-9FEF00?style=flat&logo=hackthebox&logoColor=black"/></a>
</td>
</tr>
</table>

Otras herramientas del autor:

- [Blue-Jr](https://github.com/heindall92/Blue-Jr): simulador de SOC de nivel 1.
- [WhiteFox](https://github.com/heindall92/WhiteFox): laboratorio de Nessus.
- [RiskManager-Jr](https://github.com/heindall92/RiskManager-Jr): auditar IA y SaaS.
- [Rosetta](https://github.com/heindall92/rosetta_multinorma): mapa multinorma.
- [CTEM-Nexus](https://github.com/heindall92/ctem-nexus): exposición y rutas de ataque.
- [Astrolabio](https://github.com/heindall92/astrolabio): entrevistas con el método STAR.

Para errores o propuestas, abre una *issue* o escribe a <a href="mailto:yoandyramirezdelgado@gmail.com">yoandyramirezdelgado@gmail.com</a>.

<p align="center">
  <img src="docs/assets/footer.svg" alt="Megalodon · lee la red como un pentester" width="100%"/>
</p>
