# Seguridad

## Cómo informar
Escribe a Yoandy Ramírez Delgado por GitHub (issue privado de seguridad o mensaje directo). No publiques la vulnerabilidad hasta que haya solución.

## Alcance
- `megalodon.html` y `dist/index.html`: CSP estricta por hashes, sin peticiones de red, progreso solo en `localStorage`.
- Lector de capturas `.pcap`/`.pcapng` (`readCapture`): trata el fichero como entrada hostil, con límites de 64 MB, 100.000 paquetes y 1 MB por paquete, y longitudes comprobadas antes de copiar.
- Informe DFIR y reglas Suricata/Sigma: se generan localmente desde los paquetes mostrados. El informe puede contener IP, dominios y rutas de la captura, pero no contraseñas, usuarios de credenciales ni query strings. Las reglas son sugerencias para revisar antes de producción.

## Lo que la herramienta no hace
- No captura tráfico real ni toca la red: las capturas del curso son sintéticas y las importadas solo se leen en el navegador.
- No envía datos a ningún sitio ni usa analítica.
