# TecnoCheck 3D — Diagnóstico y mantenimiento de computadores

Sitio web desarrollado como **Examen Final** de la asignatura **Mantenimiento de Computadores y Desarrollo de Aplicaciones Web (código 193207)**, Segundo Semestre 2026 (fecha de ejecución: 02/12/2026), bajo la orientación del docente **Jose Janer Barbosa León**.

- **Contacto directo WhatsApp:** +57 321 217 5569
- **Correos del equipo:** saritaropero8@gmail.com | adrianstivenpenaranda@gmail.com

---

## 1. Descripción del proyecto

TecnoCheck resuelve la necesidad real de un centro técnico de diagnóstico y mantenimiento de computadores: evitar llamadas innecesarias y dar transparencia inmediata al cliente sobre qué le ocurre a su equipo, qué tan urgente es y cuánto costaría repararlo.

---

## 2. Tecnologías utilizadas (100% nativas, sin frameworks)

| Tecnología | Uso dentro del proyecto |
| --- | --- |
| **HTML5** | Estructura semántica (`header`, `nav`, `main`, `section`, `article`, `footer`, formularios accesibles con `label` e imágenes con `alt`). |
| **CSS3** | Hoja externa `css/styles.css` con variables `:root`, Flexbox, Grid, glassmorphism 3D transparente, animaciones y 3 *media queries* (`980px`, `760px`, `520px`). |
| **JavaScript Vanilla** | Archivo externo `js/script.js` con `const`/`let`, operadores, bucles, condicionales, manipulación del DOM, `addEventListener`, Web Audio API, SpeechSynthesis y exportación a Excel. |

---

## 3. Funcionalidades implementadas

1. **Fondo global animado 3D en transparencia** (`assets/tecno.mp4` + motor Canvas 3D reactivo al cursor y al scroll).
2. **Menú responsive** (< 760 px) con hamburguesa accesible y cierre por enlace o tecla `Escape`.
3. **Sección Institucional (Misión, Visión, Pilares y Equipo)** y contadores animados con `IntersectionObserver` + `setInterval`.
4. **Escáner Online estilo Tacómetros de Fórmula 1** (CPU/RPM, índice térmico estimado, RAM, red/latencia, disco I/O, GPU y batería) con osciloscopio en vivo y envío directo por WhatsApp y correo.
5. **Motor de Prediagnóstico asistido** con cálculo de coincidencia, nivel de urgencia, acciones y presupuesto en COP.
6. **Consola de 36 comandos** (Windows, macOS y Android) con buscador en vivo, terminal interactiva con permiso, botón copiar y descarga de scripts ejecutables (`.bat`, `.command`, `.sh`).
7. **Filtro de servicios**, **Galería del taller** con 6 fotografías reales (`assets/caso1.jpg`–`caso6.jpg`) en modal accesible (clic, `Enter`, `Escape`).
8. **Validación de formulario con expresiones regulares**, envío directo por WhatsApp/Correo y **Base de Datos Automática exportable a Excel (`.xls` y `.csv`)**.
9. **Agente Robot `TecnoBot Láser`** con barrido láser animado y voz robótica real (`SpeechSynthesis`).

---

## 4. Roles y responsabilidades del equipo

| Integrante | Correo | Rol | Responsabilidades |
| --- | --- | --- | --- |
| **Sarita Ropero** | saritaropero8@gmail.com | Desarrollo Front-End y Diseño | Maquetación HTML5 semántica, hoja de estilos CSS3 3D, diseño responsive, galería fotográfica, accesibilidad y Misión/Visión. |
| **Adrián Stiven Peñaranda** | adrianstivenpenaranda@gmail.com | Lógica JavaScript y Control de Versiones | Escáner F1, motor de prediagnóstico, consola de 36 comandos ejecutables, TecnoBot con voz robótica, base de datos Excel, validación del formulario y publicación en GitHub Pages. |

---

## 5. Cómo ejecutar y publicar en GitHub Pages

1. Abre `index.html` con un servidor local (`python3 -m http.server 8000`) o publica la carpeta `tecnocheck/` en **Settings → Pages** desde la rama `main`.
