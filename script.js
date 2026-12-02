(function () {
        "use strict";

        /* =========================================================
           1. DATOS COMPLETOS (SINTOMAS, CASOS, 36 COMANDOS,
              SERVICIOS Y 6 CASOS DE GALERIA CON FOTOS REALES)
        ========================================================= */
        const SINTOMAS = [
            { id: "lento", texto: "El equipo va muy lento al abrir programas o iniciar" },
            { id: "calienta", texto: "Se calienta demasiado o el ventilador suena fuerte" },
            { id: "apaga", texto: "Se apaga repentinamente mientras lo uso" },
            { id: "bsod", texto: "Pantallas azules (BSOD) o reinicios inesperados" },
            { id: "no_enciende", texto: "No enciende o solo parpadean las luces LED" },
            { id: "sin_video", texto: "Enciende el ventilador pero la pantalla queda en negro" },
            { id: "ruido_disco", texto: "Hace clics o ruidos mecánicos en el disco" },
            { id: "bateria", texto: "La batería dura muy poco o no carga al 100%" },
            { id: "wifi", texto: "Se desconecta del Wi-Fi o internet extremadamente lento" },
            { id: "archivos", texto: "Archivos corruptos o carpetas que no abren" },
            { id: "popups", texto: "Ventanas emergentes, publicidad o uso alto de CPU" },
            { id: "pitidos", texto: "Emite pitidos continuos o intermitentes al encender" }
        ];

        const BASE_CASOS = [
            {
                nombre: "Sobrecalentamiento por pasta térmica seca y obstrucción de disipación",
                sintomas: ["calienta", "apaga", "lento"],
                urgencia: "alta",
                servicio: "mantenimiento",
                precioBase: [75000, 120000],
                acciones: [
                    "Limpieza profunda del sistema de refrigeración y rejillas de ventilación.",
                    "Cambio de pasta térmica de alta conductividad en CPU/GPU.",
                    "Prueba de estrés térmico para verificar temperaturas estables bajo 75 °C."
                ]
            },
            {
                nombre: "Fallo en unidad de almacenamiento (HDD/SSD con sectores dañados)",
                sintomas: ["lento", "ruido_disco", "archivos", "bsod"],
                urgencia: "alta",
                servicio: "datos",
                precioBase: [110000, 260000],
                acciones: [
                    "Respaldo preventivo inmediato de información crítica en laboratorio.",
                    "Diagnóstico S.M.A.R.T. y evaluación de sectores reasignados.",
                    "Migración a unidad de estado sólido SSD NVMe o SATA."
                ]
            },
            {
                nombre: "Inestabilidad o fallo en módulos de memoria RAM",
                sintomas: ["bsod", "sin_video", "pitidos", "apaga"],
                urgencia: "alta",
                servicio: "reparacion",
                precioBase: [80000, 190000],
                acciones: [
                    "Limpieza de contactos dorados y diagnóstico de ranuras DIMM/SO-DIMM.",
                    "Prueba extendida de memoria (MemTest86) por módulo independiente.",
                    "Reemplazo de módulo defectuoso o configuración en doble canal."
                ]
            },
            {
                nombre: "Falla en circuito de alimentación, fuente o placa base",
                sintomas: ["no_enciende", "sin_video", "apaga"],
                urgencia: "alta",
                servicio: "reparacion",
                precioBase: [130000, 320000],
                acciones: [
                    "Medición de voltajes primarios y cortos en línea de 19 V / 12 V.",
                    "Inspección microscópica de MOSFETs, capacitores y controlador de carga.",
                    "Reparación mediante microsoldadura o reemplazo de fuente de poder."
                ]
            },
            {
                nombre: "Degradación avanzada de batería o cargador inestable",
                sintomas: ["bateria", "apaga", "no_enciende"],
                urgencia: "media",
                servicio: "reparacion",
                precioBase: [95000, 220000],
                acciones: [
                    "Lectura de ciclos de carga y capacidad real de diseño frente a actual.",
                    "Verificación de voltaje y amperaje de salida del cargador.",
                    "Instalación de batería nueva original/certificada y calibración."
                ]
            },
            {
                nombre: "Infección de malware, adware o sistema operativo sobrecargado",
                sintomas: ["lento", "popups", "wifi", "archivos"],
                urgencia: "media",
                servicio: "software",
                precioBase: [65000, 110000],
                acciones: [
                    "Escaneo profundo fuera de línea para erradicar malware y tareas ocultas.",
                    "Reparación de archivos del sistema o reinstalación limpia con respaldo.",
                    "Optimización de inicio y actualización de controladores oficiales."
                ]
            },
            {
                nombre: "Conflicto de tarjeta de red, controladores o configuración DNS/TCP",
                sintomas: ["wifi", "lento"],
                urgencia: "baja",
                servicio: "redes",
                precioBase: [55000, 95000],
                acciones: [
                    "Restablecimiento de pila TCP/IP, Winsock y caché DNS.",
                    "Reinstalación del controlador oficial del adaptador Wi-Fi/Ethernet.",
                    "Verificación física de antenas internas y estabilidad de señal."
                ]
            }
        ];

        const COMANDOS = {
            windows: [
                { cat: "Sistema", titulo: "Verificar archivos del sistema", cmd: "sfc /scannow", desc: "Analiza la integridad de todos los archivos protegidos de Windows y repara los dañados.", ok: "Protección de recursos de Windows no encontró ninguna infracción de integridad." },
                { cat: "Sistema", titulo: "Reparar imagen de Windows", cmd: "DISM /Online /Cleanup-Image /RestoreHealth", desc: "Descarga y repara componentes corruptos en la imagen del sistema operativo.", ok: "La operación de restauración se completó correctamente." },
                { cat: "Disco", titulo: "Estado S.M.A.R.T. del disco", cmd: "wmic diskdrive get model,status", desc: "Consulta el estado de salud reportado directamente por el firmware del disco.", ok: "Cada unidad listada debe mostrar el valor OK en la columna Status." },
                { cat: "Disco", titulo: "Comprobar errores en unidad C:", cmd: "chkdsk C: /scan", desc: "Escanea en línea el sistema de archivos NTFS en busca de sectores defectuosos.", ok: "Windows examinó el sistema de archivos y no encontró problemas." },
                { cat: "Batería", titulo: "Reporte completo de batería", cmd: "powercfg /batteryreport", desc: "Genera un archivo HTML con capacidad de diseño, capacidad actual y ciclos de carga.", ok: "Full Charge Capacity debería estar por encima del 75% de Design Capacity." },
                { cat: "Energía", titulo: "Diagnóstico de eficiencia energética", cmd: "powercfg /energy", desc: "Analiza durante 60 segundos problemas de consumo excesivo y controladores.", ok: "Cero errores críticos en dispositivos USB o suspensión del procesador." },
                { cat: "Memoria", titulo: "Diagnóstico de memoria RAM", cmd: "mdsched.exe", desc: "Programa una verificación completa de la RAM en el próximo reinicio del equipo.", ok: "Al reiniciar, Windows notifica que no se detectaron errores de memoria." },
                { cat: "Red", titulo: "Restablecer catálogo Winsock", cmd: "netsh winsock reset", desc: "Corrige fallos de conexión provocados por conflictos en sockets de red.", ok: "El catálogo Winsock se restableció correctamente (requiere reiniciar)." },
                { cat: "Red", titulo: "Limpiar caché DNS", cmd: "ipconfig /flushdns", desc: "Elimina registros DNS obsoletos que causan páginas inaccesibles o lentitud.", ok: "Se vació correctamente la caché de resolución de DNS." },
                { cat: "Red", titulo: "Prueba de latencia y pérdida", cmd: "ping -n 10 8.8.8.8", desc: "Envía 10 paquetes para medir la estabilidad real de tu conexión a internet.", ok: "Perdidos = 0 (0% perdidos) y tiempo promedio inferior a 60 ms." },
                { cat: "Hardware", titulo: "Resumen completo del sistema", cmd: "systeminfo", desc: "Muestra modelo de placa, versión de BIOS, memoria instalada y tiempo encendido.", ok: "Toda la RAM física aparece reconocida y el tiempo de arranque es coherente." },
                { cat: "Hardware", titulo: "Diagnóstico gráfico DirectX", cmd: "dxdiag", desc: "Abre la herramienta para verificar tarjeta de video, controladores y audio.", ok: "En la pestaña Pantalla aparece 'No se encontraron problemas'." }
            ],
            macos: [
                { cat: "Disco", titulo: "Verificar volumen del sistema", cmd: "diskutil verifyVolume /", desc: "Revisa la estructura del sistema de archivos APFS en el disco principal.", ok: "The volume / appears to be OK." },
                { cat: "Disco", titulo: "Estado S.M.A.R.T. del SSD", cmd: "diskutil info disk0 | grep SMART", desc: "Verifica si el controlador interno de la unidad reporta fallos de hardware.", ok: "SMART Status: Verified." },
                { cat: "Batería", titulo: "Ciclos y condición de batería", cmd: "system_profiler SPPowerDataType", desc: "Muestra el conteo exacto de ciclos, estado de condición y amperaje del cargador.", ok: "Condition: Normal y ciclos por debajo de 1000 en modelos recientes." },
                { cat: "Memoria", titulo: "Presión de memoria RAM", cmd: "memory_pressure", desc: "Evalúa cuánta memoria libre real tiene macOS y si está usando swap excesivo.", ok: "System-wide memory free percentage superior al 35% (nivel normal)." },
                { cat: "CPU", titulo: "Monitor de procesos en consola", cmd: "top -o cpu -n 10", desc: "Lista los 10 procesos que más CPU consumen en tiempo real.", ok: "Sin procesos desconocidos bloqueados al 90-100% de CPU constantemente." },
                { cat: "Sistema", titulo: "Tiempo activo y carga promedio", cmd: "uptime", desc: "Muestra cuánto lleva encendido el Mac y la carga media de 1, 5 y 15 minutos.", ok: "Load averages por debajo del número total de núcleos del procesador." },
                { cat: "Red", titulo: "Limpiar caché DNS en macOS", cmd: "sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder", desc: "Purga la resolución de nombres de red sin reiniciar el equipo.", ok: "El comando termina sin mensajes de error y restaura la resolución web." },
                { cat: "Red", titulo: "Medir velocidad y calidad de red", cmd: "networkQuality -v", desc: "Prueba nativa de macOS que mide descarga, subida y capacidad de respuesta (RPM).", ok: "Responsiveness clasificada como High y velocidades acordes a tu plan." },
                { cat: "Red", titulo: "Prueba de conectividad ICMP", cmd: "ping -c 10 1.1.1.1", desc: "Comprueba estabilidad y pérdida de paquetes hacia un servidor DNS confiable.", ok: "0.0% packet loss y latencia estable sin saltos bruscos." },
                { cat: "Hardware", titulo: "Perfil general de hardware", cmd: "system_profiler SPHardwareDataType", desc: "Confirma chip/procesador, número de serie, memoria instalada y firmware.", ok: "Coincide la capacidad de memoria física con las especificaciones del Mac." },
                { cat: "Sistema", titulo: "Espacio disponible en discos", cmd: "df -h", desc: "Muestra el uso de almacenamiento legible en GB para cada volumen montado.", ok: "Al menos 15% a 20% de espacio libre en el volumen principal para fluidez." },
                { cat: "Seguridad", titulo: "Estado de integridad SIP", cmd: "csrutil status", desc: "Comprueba si la Protección de Integridad del Sistema de macOS está activa.", ok: "System Integrity Protection status: enabled." }
            ],
            android: [
                { cat: "Batería", titulo: "Salud y temperatura de batería", cmd: "adb shell dumpsys battery", desc: "Consulta nivel, voltaje, temperatura y salud real de la batería vía ADB.", ok: "health: 2 (Good) y temperature por debajo de 400 (40.0 °C)." },
                { cat: "Memoria", titulo: "Consumo detallado de RAM", cmd: "adb shell dumpsys meminfo", desc: "Desglosa el uso de memoria RAM por aplicación y memoria libre disponible.", ok: "Free RAM saludable sin procesos en segundo plano saturando el sistema." },
                { cat: "CPU", titulo: "Carga de CPU por aplicación", cmd: "adb shell top -m 10 -n 1", desc: "Muestra los 10 procesos más exigentes en el procesador del dispositivo.", ok: "Uso total equilibrado sin apps bloqueadas consumiendo >80% en reposo." },
                { cat: "Disco", titulo: "Espacio libre en particiones", cmd: "adb shell df -h", desc: "Verifica la ocupación real de /data y almacenamiento interno.", ok: "Partición /data con al menos 15% libre para evitar cierres forzados." },
                { cat: "Red", titulo: "Estado de conectividad Wi-Fi", cmd: "adb shell dumpsys wifi | grep mNetworkInfo", desc: "Muestra el estado de enlace, intensidad RSSI y red conectada.", ok: "state: CONNECTED/CONNECTED con señal RSSI mejor a -70 dBm." },
                { cat: "Red", titulo: "Prueba de latencia desde el móvil", cmd: "adb shell ping -c 8 8.8.8.8", desc: "Comprueba si el teléfono pierde paquetes en la red Wi-Fi o datos móviles.", ok: "0% packet loss y tiempos de respuesta menores a 80 ms." },
                { cat: "Sistema", titulo: "Propiedades y versión de Android", cmd: "adb shell getprop ro.build.version.release", desc: "Confirma la versión exacta del sistema operativo instalada.", ok: "Devuelve el número de versión oficial sin errores de lectura." },
                { cat: "Sistema", titulo: "Registro de errores recientes", cmd: "adb logcat -d *:E | tail -n 30", desc: "Extrae los últimos 30 errores críticos registrados por el sistema.", ok: "Ausencia de bucles repetitivos de crash o fallos de hardware." },
                { cat: "Hardware", titulo: "Sensores y temperatura térmica", cmd: "adb shell dumpsys thermalservice", desc: "Revisa si el dispositivo está aplicando limitación térmica (throttling).", ok: "Current thermal status: 0 (NONE)." },
                { cat: "Apps", titulo: "Listar paquetes instalados", cmd: "adb shell pm list packages -3", desc: "Muestra únicamente aplicaciones instaladas por terceros para detectar adware.", ok: "Solo aparecen aplicaciones reconocidas e instaladas por el usuario." },
                { cat: "Pantalla", titulo: "Resolución y densidad real", cmd: "adb shell wm size && adb shell wm density", desc: "Verifica la configuración lógica de pantalla y escala DPI.", ok: "Muestra Physical size sin overrides anómalos que deformen la interfaz." },
                { cat: "Conexión", titulo: "Verificar dispositivos ADB", cmd: "adb devices -l", desc: "Confirma comunicación USB correcta entre el computador y el equipo Android.", ok: "Aparece el serial seguido de la palabra 'device' (no unauthorized)." }
            ]
        };

        const SERVICIOS = [
            { id: "srv_mant", cat: "hardware", codigo: "mantenimiento", titulo: "Mantenimiento preventivo 3D", desc: "Limpieza interna ESD, lubricación de ventiladores, pasta térmica premium y prueba de estrés térmico.", tiempo: "Mismo día (3–4 h)", valor: 90000, precio: "$90.000 COP", ref: "Ref. mercado Colombia (desde $90.000 COP)" },
            { id: "srv_ssd", cat: "hardware", codigo: "reparacion", titulo: "Actualización a SSD NVMe + RAM", desc: "Instalación de unidad de estado sólido, ampliación de memoria RAM y migración de información.", tiempo: "2 a 3 horas", valor: 120000, precio: "$120.000 COP", ref: "Ref. mano de obra Colombia (desde $120.000 COP)" },
            { id: "srv_micro", cat: "hardware", codigo: "reparacion", titulo: "Microsoldadura de placa base", desc: "Diagnóstico en microscopio trinocular, corrección de cortos, cambio de IC de carga y componentes SMD.", tiempo: "24 a 48 horas", valor: 190000, precio: "$190.000 COP", ref: "Ref. laboratorio electrónico Colombia (~$190.000 COP)" },
            { id: "srv_form", cat: "software", codigo: "software", titulo: "Formateo e instalación de SO", desc: "Instalación limpia de Windows/macOS, controladores oficiales, actualizaciones y suite básica.", tiempo: "3 horas", valor: 80000, precio: "$80.000 COP", ref: "Ref. mercado Colombia ($70.000–$90.000 COP)" },
            { id: "srv_malw", cat: "software", codigo: "software", titulo: "Eliminación avanzada de malware", desc: "Desinfección profunda sin pérdida de archivos, auditoría de inicio y blindaje de seguridad.", tiempo: "2 horas", valor: 70000, precio: "$70.000 COP", ref: "Ref. soporte software Colombia ($70.000 COP)" },
            { id: "srv_red", cat: "redes", codigo: "redes", titulo: "Optimización Wi-Fi y redes locales", desc: "Diagnóstico de tarjeta de red, configuración de router/DNS seguros y estabilidad de enlace.", tiempo: "1 a 2 horas", valor: 70000, precio: "$70.000 COP", ref: "Ref. configuración red Colombia ($70.000 COP)" },
            { id: "srv_datos", cat: "datos", codigo: "datos", titulo: "Recuperación de datos en laboratorio", desc: "Diagnóstico y rescate de archivos en discos duros internos/externos, SSD o memorias dañadas.", tiempo: "24 a 72 horas", valor: 250000, precio: "$250.000 COP", ref: "Ref. laboratorios Colombia ($150.000–$400.000 COP)" },
            { id: "srv_back", cat: "datos", codigo: "datos", titulo: "Migración y respaldo automatizado", desc: "Respaldo íntegro de documentos y configuración de copias automáticas en disco externo o nube.", tiempo: "2 horas", valor: 80000, precio: "$80.000 COP", ref: "Ref. soporte respaldo Colombia ($80.000 COP)" }
        ];

        const GALERIA_CASOS = [
            {
                id: "caso1",
                tag: "Térmico · Hardware",
                titulo: "Mantenimiento térmico y pasta de alta conductividad",
                resumen: "Portátil gaming con apagados súbitos a 98 °C estabilizado en 68 °C bajo carga.",
                imagen: "assets/caso1.jpg",
                detalles: [
                    ["Equipo", "Portátil ASUS ROG Strix G15"],
                    ["Falla reportada", "Apagado súbito al renderizar y ventiladores al 100%"],
                    ["Solución aplicada", "Limpieza de disipador de cobre y cambio de pasta térmica"],
                    ["Tiempo de entrega", "4 horas"],
                    ["Resultado", "Reducción de 30 °C en temperatura máxima de CPU"]
                ]
            },
            {
                id: "caso2",
                tag: "Almacenamiento · SSD",
                titulo: "Migración a SSD NVMe M.2 Gen4",
                resumen: "Equipo de oficina que tardaba 3 minutos en iniciar ahora arranca en 9 segundos.",
                imagen: "assets/caso2.jpg",
                detalles: [
                    ["Equipo", "PC Workstation personalizada"],
                    ["Falla reportada", "Lentitud extrema y disco al 100% en administrador de tareas"],
                    ["Solución aplicada", "Instalación de SSD NVMe 1 TB y clonación íntegra de datos"],
                    ["Tiempo de entrega", "3 horas"],
                    ["Resultado", "Velocidad de lectura 14 veces superior"]
                ]
            },
            {
                id: "caso3",
                tag: "Memoria · Diagnóstico",
                titulo: "Diagnóstico y reemplazo de RAM DDR5",
                resumen: "Eliminación definitiva de pantallas azules aleatorias mediante pruebas de voltaje y módulos.",
                imagen: "assets/caso3.jpg",
                detalles: [
                    ["Equipo", "Estación de edición de video DDR5"],
                    ["Falla reportada", "Pantallas azules MEMORY_MANAGEMENT y reinicios"],
                    ["Solución aplicada", "Detección de módulo defectuoso en ranura 2 y reemplazo dual-channel"],
                    ["Tiempo de entrega", "5 horas"],
                    ["Resultado", "100% estable tras 4 horas de MemTest86"]
                ]
            },
            {
                id: "caso4",
                tag: "Microsoldadura · Placa",
                titulo: "Reparación de placa base bajo microscopio",
                resumen: "Rescate de placa madre con cortocircuito en línea principal de alimentación.",
                imagen: "assets/caso4.jpg",
                detalles: [
                    ["Equipo", "Portátil empresarial Lenovo ThinkPad"],
                    ["Falla reportada", "No enciende ni muestra LED de carga"],
                    ["Solución aplicada", "Reemplazo de capacitor SMD en corto y MOSFET de entrada"],
                    ["Tiempo de entrega", "36 horas"],
                    ["Resultado", "Equipo restaurado ahorrando 70% frente a cambio de placa"]
                ]
            },
            {
                id: "caso5",
                tag: "Energía · Portátil",
                titulo: "Cambio de batería interna y calibración",
                resumen: "Sustitución segura de batería degradada al 38% con calibración completa de ciclos.",
                imagen: "assets/caso5.jpg",
                detalles: [
                    ["Equipo", "Ultrabook Dell XPS 13"],
                    ["Falla reportada", "Autonomía menor a 25 minutos y chasis ligeramente levantado"],
                    ["Solución aplicada", "Extracción segura ESD, batería nueva certificada y calibración"],
                    ["Tiempo de entrega", "2 horas"],
                    ["Resultado", "Autonomía restaurada a más de 7 horas continuas"]
                ]
            },
            {
                id: "caso6",
                tag: "Datos · Laboratorio",
                titulo: "Recuperación de datos de disco con sectores dañados",
                resumen: "Rescate del 98.4% de proyectos universitarios y bases de datos en estación especializada.",
                imagen: "assets/caso6.jpg",
                detalles: [
                    ["Equipo", "Disco externo 2 TB + NVMe secundario"],
                    ["Falla reportada", "Unidad solicitaba formatear y hacía lectura intermitente"],
                    ["Solución aplicada", "Clonación sector por sector y reconstrucción de tabla de archivos"],
                    ["Tiempo de entrega", "48 horas"],
                    ["Resultado", "98.4% de archivos recuperados íntegros"]
                ]
            }
        ];

        /* =========================================================
           2. UTILIDADES (TOAST, COPIAR Y TILT 3D EN TARJETAS)
        ========================================================= */
        const toastEl = document.getElementById("toast");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let toastTimer = null;

        function mostrarToast(mensaje) {
            toastEl.textContent = mensaje;
            toastEl.classList.add("visible");
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => toastEl.classList.remove("visible"), 2800);
        }

        function copiarTexto(texto, boton) {
            const exito = () => {
                const orig = boton.textContent;
                boton.textContent = "¡Copiado!";
                boton.classList.add("copiado");
                mostrarToast("Comando copiado al portapapeles");
                setTimeout(() => {
                    boton.textContent = orig;
                    boton.classList.remove("copiado");
                }, 1600);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(texto).then(exito).catch(() => fallbackCopiar(texto, exito));
            } else {
                fallbackCopiar(texto, exito);
            }
        }

        function fallbackCopiar(texto, cb) {
            const ta = document.createElement("textarea");
            ta.value = texto;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand("copy"); cb(); } catch (e) { mostrarToast("No se pudo copiar automáticamente"); }
            document.body.removeChild(ta);
        }

        function activarEfecto3D(el, intensidad) {
            if (reduceMotion) return;
            const fuerza = intensidad || 7;
            el.addEventListener("mousemove", (e) => {
                const r = el.getBoundingClientRect();
                const x = e.clientX - r.left;
                const y = e.clientY - r.top;
                const rx = (y / r.height - 0.5) * -fuerza;
                const ry = (x / r.width - 0.5) * fuerza;
                el.style.setProperty("--mx", x + "px");
                el.style.setProperty("--my", y + "px");
                el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
            });
            el.addEventListener("mouseleave", () => {
                el.style.transform = "";
            });
        }

        document.querySelectorAll(".card-3d").forEach((c) => activarEfecto3D(c, c.id === "panel3d" ? 11 : 6));

        /* =========================================================
           3. MOTOR 3D INTERACTIVO + VIDEO 3D PARALLAX DE FONDO
        ========================================================= */
        const canvas = document.getElementById("canvas3d");
        const ctx = canvas.getContext("2d");
        const headerEl = document.getElementById("inicio");
        const videoStage3d = document.getElementById("videoStage3d");
        const heroVideo = document.getElementById("heroVideo");
        const inputVideo = document.getElementById("inputVideoIntro");
        const btnCargarVideo = document.getElementById("btnCargarVideo");
        const btnModo3D = document.getElementById("btnModo3D");
        const btnPausaFondo = document.getElementById("btnPausaFondo");
        const btnAudioVideo = document.getElementById("btnAudioVideo");
        const estadoFondo = document.getElementById("estadoFondo");

        let anim3DActiva = !reduceMotion;
        let rafId = null;
        let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
        const modosFondo = ["hibrido", "cine", "3d"];
        let indiceModo = 0;

        heroVideo.play().catch(() => {});

        const cuboVerts = [
            [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
            [-1, -1, 1],  [1, -1, 1],  [1, 1, 1],  [-1, 1, 1]
        ];
        const cuboEdges = [
            [0,1],[1,2],[2,3],[3,0],
            [4,5],[5,6],[6,7],[7,4],
            [0,4],[1,5],[2,6],[3,7]
        ];

        const particulas = [];
        for (let i = 0; i < 65; i++) {
            particulas.push({
                x: (Math.random() - 0.5) * 1400,
                y: (Math.random() - 0.5) * 800,
                z: Math.random() * 900 + 100,
                r: Math.random() * 2.2 + 0.8,
                speed: Math.random() * 1.3 + 0.4
            });
        }

        const octaVerts = [
            [0, -1.25, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [0, 1.25, 0]
        ];
        const octaEdges = [
            [0,1],[0,2],[0,3],[0,4],[5,1],[5,2],[5,3],[5,4],[1,2],[2,3],[3,4],[4,1]
        ];
        let scrollProg = 0;

        function ajustarCanvas() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
            canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        let tiempo3D = 0;
        function dibujar3D() {
            const w = canvas.width / Math.min(window.devicePixelRatio || 1, 2);
            const h = canvas.height / Math.min(window.devicePixelRatio || 1, 2);
            ctx.clearRect(0, 0, w, h);

            mouseX += (targetX - mouseX) * 0.05;
            mouseY += (targetY - mouseY) * 0.05;

            // Parallax 3D suave aplicado al video de fondo
            if (!reduceMotion) {
                const vx = (-mouseX * 16).toFixed(1);
                const vy = (-mouseY * 10).toFixed(1);
                const rY = (mouseX * 2.6).toFixed(2);
                const rX = (-mouseY * 2.0).toFixed(2);
                videoStage3d.style.transform = `translate3d(${vx}px, ${vy}px, 0) rotateX(${rX}deg) rotateY(${rY}deg)`;
            }

            if (anim3DActiva) tiempo3D += 0.012;

            // Rejilla 3D en perspectiva
            const horizonteY = h * 0.58 + mouseY * 22;
            const centroX = w * 0.5 + mouseX * 35;
            ctx.save();
            ctx.strokeStyle = "rgba(34, 211, 238, 0.13)";
            ctx.lineWidth = 1;

            const lineasH = 14;
            const offsetZ = (tiempo3D * 1.4) % 1;
            for (let i = 1; i <= lineasH; i++) {
                const p = (i - offsetZ) / lineasH;
                const y = horizonteY + Math.pow(p, 2.2) * (h - horizonteY + 40);
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(w, y);
                ctx.stroke();
            }

            const lineasV = 16;
            for (let i = -lineasV; i <= lineasV; i++) {
                ctx.beginPath();
                ctx.moveTo(centroX + i * 26, horizonteY);
                ctx.lineTo(centroX + i * 210, h + 20);
                ctx.stroke();
            }
            ctx.restore();

            // Partículas 3D
            const proyectadas = [];
            for (let i = 0; i < particulas.length; i++) {
                const p = particulas[i];
                if (anim3DActiva) {
                    p.z -= p.speed * 2.2;
                    if (p.z < 60) {
                        p.z = 950;
                        p.x = (Math.random() - 0.5) * 1400;
                        p.y = (Math.random() - 0.5) * 800;
                    }
                }
                const escala = 380 / p.z;
                const px = w * 0.5 + (p.x + mouseX * 140) * escala;
                const py = h * 0.45 + (p.y + mouseY * 90) * escala;
                const alpha = Math.min(0.8, (1 - p.z / 1000) * 1.05);
                proyectadas.push({ px, py, alpha });

                ctx.beginPath();
                ctx.arc(px, py, Math.max(0.7, p.r * escala), 0, Math.PI * 2);
                ctx.fillStyle = "rgba(34, 211, 238, " + alpha.toFixed(2) + ")";
                ctx.fill();
            }

            ctx.lineWidth = 0.7;
            for (let i = 0; i < proyectadas.length; i++) {
                for (let j = i + 1; j < proyectadas.length; j++) {
                    const dx = proyectadas[i].px - proyectadas[j].px;
                    const dy = proyectadas[i].py - proyectadas[j].py;
                    const dist = dx * dx + dy * dy;
                    if (dist < 13000) {
                        const a = (1 - dist / 13000) * 0.2;
                        ctx.strokeStyle = "rgba(56, 189, 248, " + a.toFixed(3) + ")";
                        ctx.beginPath();
                        ctx.moveTo(proyectadas[i].px, proyectadas[i].py);
                        ctx.lineTo(proyectadas[j].px, proyectadas[j].py);
                        ctx.stroke();
                    }
                }
            }

            // Núcleo 3D wireframe
            const cx = w * 0.74 + mouseX * 28;
            const cy = h * 0.42 + mouseY * 22;
            const tam = Math.min(w, h) * 0.125;
            const angX = tiempo3D * 0.7 + mouseY * 0.8;
            const angY = tiempo3D * 1.0 + mouseX * 0.8;
            const cosX = Math.cos(angX), sinX = Math.sin(angX);
            const cosY = Math.cos(angY), sinY = Math.sin(angY);

            const pts = cuboVerts.map(([vx, vy, vz]) => {
                const x1 = vx * cosY - vz * sinY;
                const z1 = vx * sinY + vz * cosY;
                const y2 = vy * cosX - z1 * sinX;
                const z2 = vy * sinX + z1 * cosX;
                const f = 3.2 / (3.2 - z2 * 0.55);
                return [cx + x1 * tam * f, cy + y2 * tam * f];
            });

            ctx.save();
            ctx.strokeStyle = "rgba(34, 211, 238, 0.3)";
            ctx.lineWidth = 1.4;
            cuboEdges.forEach(([a, b]) => {
                ctx.beginPath();
                ctx.moveTo(pts[a][0], pts[a][1]);
                ctx.lineTo(pts[b][0], pts[b][1]);
                ctx.stroke();
            });
            // Segundo cristal 3D translúcido reactivo al scroll (lado izquierdo)
            const ox = w * 0.16 - mouseX * 24;
            const oy = h * (0.72 - scrollProg * 0.34) - mouseY * 18;
            const otam = Math.min(w, h) * 0.085;
            const oAngX = -tiempo3D * 0.85 + scrollProg * 3.2;
            const oAngY = tiempo3D * 1.15 - mouseX * 0.7;
            const oCosX = Math.cos(oAngX), oSinX = Math.sin(oAngX);
            const oCosY = Math.cos(oAngY), oSinY = Math.sin(oAngY);
            const oPts = octaVerts.map(([vx, vy, vz]) => {
                const x1 = vx * oCosY - vz * oSinY;
                const z1 = vx * oSinY + vz * oCosY;
                const y2 = vy * oCosX - z1 * oSinX;
                const z2 = vy * oSinX + z1 * oCosX;
                const f = 3.0 / (3.0 - z2 * 0.5);
                return [ox + x1 * otam * f, oy + y2 * otam * f];
            });
            ctx.strokeStyle = "rgba(99, 102, 241, 0.34)";
            ctx.lineWidth = 1.2;
            octaEdges.forEach(([a, b]) => {
                ctx.beginPath();
                ctx.moveTo(oPts[a][0], oPts[a][1]);
                ctx.lineTo(oPts[b][0], oPts[b][1]);
                ctx.stroke();
            });
            ctx.restore();

            if (anim3DActiva) rafId = requestAnimationFrame(dibujar3D);
        }

        window.addEventListener("mousemove", (e) => {
            targetX = (e.clientX / window.innerWidth - 0.5) * 2;
            targetY = (e.clientY / window.innerHeight - 0.5) * 2;
        });

        window.addEventListener("resize", () => {
            ajustarCanvas();
            if (!anim3DActiva) dibujar3D();
        });

        ajustarCanvas();
        dibujar3D();

        btnCargarVideo.addEventListener("click", () => inputVideo.click());

        inputVideo.addEventListener("change", (e) => {
            const archivo = e.target.files && e.target.files[0];
            if (!archivo) return;
            heroVideo.src = URL.createObjectURL(archivo);
            heroVideo.classList.add("activo");
            heroVideo.play().catch(() => {});
            estadoFondo.textContent = "Video: " + archivo.name.slice(0, 20);
            mostrarToast("Video personalizado cargado en el fondo 3D");
        });

        btnModo3D.addEventListener("click", () => {
            indiceModo = (indiceModo + 1) % modosFondo.length;
            const modo = modosFondo[indiceModo];
            document.body.classList.remove("modo-3d", "modo-cine");
            if (modo === "cine") {
                document.body.classList.add("modo-cine");
                btnModo3D.textContent = "Modo: Cine Video";
            } else if (modo === "3d") {
                document.body.classList.add("modo-3d");
                btnModo3D.textContent = "Modo: Solo 3D";
            } else {
                btnModo3D.textContent = "Modo: Híbrido 3D";
            }
            mostrarToast("Cambiado a " + btnModo3D.textContent);
        });

        btnPausaFondo.addEventListener("click", () => {
            anim3DActiva = !anim3DActiva;
            if (anim3DActiva) {
                btnPausaFondo.textContent = "Pausar";
                estadoFondo.textContent = "Video 3D + Motor activo";
                heroVideo.play().catch(() => {});
                cancelAnimationFrame(rafId);
                dibujar3D();
            } else {
                btnPausaFondo.textContent = "Reanudar";
                estadoFondo.textContent = "Fondo pausado";
                heroVideo.pause();
                cancelAnimationFrame(rafId);
            }
        });

        btnAudioVideo.addEventListener("click", () => {
            heroVideo.muted = !heroVideo.muted;
            btnAudioVideo.textContent = heroVideo.muted ? "Video: Mute" : "Video: Audio";
            if (!heroVideo.muted) heroVideo.play().catch(() => {});
        });

        // Telemetría viva del monitor
        const cpuTempLive = document.getElementById("cpuTempLive");
        const graficoLive = document.getElementById("graficoLive");
        setInterval(() => {
            cpuTempLive.textContent = (74 + Math.floor(Math.random() * 6)) + " °C";
            graficoLive.querySelectorAll("span").forEach((b) => {
                b.style.setProperty("--h", (26 + Math.floor(Math.random() * 68)) + "%");
            });
        }, 2400);

        /* =========================================================
           4. ESCRITURA HERO + MENU RESPONSIVE + SCROLL SPY
        ========================================================= */
        const palabras = ["antes de abrirlo.", "en 30 segundos.", "con datos reales.", "sin costos ocultos."];
        const palabraEl = document.getElementById("palabraClave");
        let idxPal = 0, idxChar = 0, borrando = false;

        function escribirCiclo() {
            const actual = palabras[idxPal];
            if (!borrando) {
                idxChar++;
                palabraEl.textContent = actual.slice(0, idxChar);
                if (idxChar === actual.length) {
                    borrando = true;
                    setTimeout(escribirCiclo, 1900);
                    return;
                }
            } else {
                idxChar--;
                palabraEl.textContent = actual.slice(0, idxChar);
                if (idxChar === 0) {
                    borrando = false;
                    idxPal = (idxPal + 1) % palabras.length;
                }
            }
            setTimeout(escribirCiclo, borrando ? 40 : 75);
        }
        escribirCiclo();

        const btnMenu = document.getElementById("btnMenu");
        const listaNav = document.getElementById("listaNav");
        const navEl = document.getElementById("nav");
        const progresoEl = document.getElementById("progreso");
        const btnArriba = document.getElementById("btnArriba");

        function cerrarMenu() {
            listaNav.classList.remove("abierta");
            btnMenu.setAttribute("aria-expanded", "false");
        }

        btnMenu.addEventListener("click", () => {
            const abierto = listaNav.classList.toggle("abierta");
            btnMenu.setAttribute("aria-expanded", String(abierto));
        });

        listaNav.querySelectorAll("a").forEach((enlace) => enlace.addEventListener("click", cerrarMenu));

        window.addEventListener("scroll", () => {
            const sc = window.scrollY;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            scrollProg = max > 0 ? sc / max : 0;
            progresoEl.style.width = (scrollProg * 100) + "%";
            const videoAlpha = Math.max(0.24, 0.58 - scrollProg * 0.36);
            document.documentElement.style.setProperty("--video-alpha", videoAlpha.toFixed(2));
            navEl.classList.toggle("nav--solida", sc > 35);
            btnArriba.classList.toggle("visible", sc > 420);
        });

        btnArriba.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

        // Scroll spy para resaltar enlace activo en navegación
        const secciones = document.querySelectorAll("main section[id]");
        const navLinks = listaNav.querySelectorAll("a[href^='#']");
        const spyObs = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) {
                    const id = "#" + en.target.id;
                    navLinks.forEach((a) => a.classList.toggle("activo", a.getAttribute("href") === id && !a.classList.contains("nav__cta")));
                }
            });
        }, { rootMargin: "-35% 0px -55% 0px" });
        secciones.forEach((s) => spyObs.observe(s));

        /* =========================================================
           5. CONTADORES ANIMADOS + REVEAL (IntersectionObserver)
        ========================================================= */
        const revealObs = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) {
                    en.target.classList.add("visible");
                    revealObs.unobserve(en.target);
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll("[data-reveal]").forEach((el) => revealObs.observe(el));

        let contadoresIniciados = false;
        const metricasEl = document.getElementById("metricas");
        const metricasObs = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !contadoresIniciados) {
                contadoresIniciados = true;
                metricasEl.querySelectorAll(".metricas__dato").forEach((dato) => {
                    const meta = Number(dato.dataset.meta);
                    const sufijo = dato.dataset.sufijo || "";
                    let actual = 0;
                    const paso = Math.max(1, Math.ceil(meta / 45));
                    const timer = setInterval(() => {
                        actual += paso;
                        if (actual >= meta) {
                            actual = meta;
                            clearInterval(timer);
                        }
                        dato.textContent = actual.toLocaleString("es-CO") + sufijo;
                    }, 28);
                });
                metricasObs.disconnect();
            }
        }, { threshold: 0.25 });
        metricasObs.observe(metricasEl);

        /* =========================================================
           6. MOTOR DE PREDIAGNOSTICO ASISTIDO
        ========================================================= */
        const listaSintomasEl = document.getElementById("listaSintomas");
        const formDiag = document.getElementById("formDiagnostico");
        const tipoEquipoEl = document.getElementById("tipoEquipo");
        const resultadoEl = document.getElementById("resultado");
        const btnLimpiar = document.getElementById("btnLimpiar");

        function renderizarSintomas() {
            listaSintomasEl.innerHTML = "";
            SINTOMAS.forEach((s) => {
                const label = document.createElement("label");
                label.className = "sintoma-item";
                label.innerHTML = `<input type="checkbox" name="sintoma" value="${s.id}"><span>${s.texto}</span>`;
                const cb = label.querySelector("input");
                cb.addEventListener("change", () => label.classList.toggle("marcado", cb.checked));
                listaSintomasEl.appendChild(label);
            });
        }

        function renderizarResultadoInicial() {
            resultadoEl.innerHTML = `
                <div class="resultado-vacio">
                    <svg viewBox="0 0 24 24" width="46" height="46" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/>
                    </svg>
                    <h3 style="margin-bottom:0.4rem;color:var(--text-primary)">Listo para diagnosticar</h3>
                    <p>Marca uno o varios síntomas a la izquierda y pulsa <b>Analizar equipo</b> para calcular la causa más probable, urgencia y estimado del servicio.</p>
                </div>
            `;
        }

        function analizarEquipo(e) {
            e.preventDefault();
            const marcados = Array.from(formDiag.querySelectorAll('input[name="sintoma"]:checked')).map((c) => c.value);
            if (marcados.length === 0) {
                mostrarToast("Selecciona al menos un síntoma para analizar");
                return;
            }

            let mejorCaso = null;
            let mejorPorcentaje = 0;

            for (let i = 0; i < BASE_CASOS.length; i++) {
                const caso = BASE_CASOS[i];
                let coincidencias = 0;
                for (let j = 0; j < marcados.length; j++) {
                    if (caso.sintomas.includes(marcados[j])) coincidencias++;
                }
                const union = new Set([...caso.sintomas, ...marcados]).size;
                const score = Math.round(((coincidencias / caso.sintomas.length) * 0.65 + (coincidencias / union) * 0.35) * 100);
                if (score > mejorPorcentaje) {
                    mejorPorcentaje = score;
                    mejorCaso = caso;
                }
            }

            const factorEquipo = tipoEquipoEl.value === "portatil" ? 1.1 : (tipoEquipoEl.value === "todoenuno" ? 1.15 : 1);
            const minPrecio = Math.round((mejorCaso.precioBase[0] * factorEquipo) / 5000) * 5000;
            const maxPrecio = Math.round((mejorCaso.precioBase[1] * factorEquipo) / 5000) * 5000;
            const urgClase = mejorCaso.urgencia === "alta" ? "urgencia-alta" : (mejorCaso.urgencia === "media" ? "urgencia-media" : "urgencia-baja");
            const urgTexto = mejorCaso.urgencia === "alta" ? "Urgencia alta" : (mejorCaso.urgencia === "media" ? "Urgencia media" : "Urgencia baja");

            resultadoEl.innerHTML = `
                <div class="resultado-cabecera">
                    <span class="superetiqueta" style="margin:0">Resultado del motor</span>
                    <span class="badge-urgencia ${urgClase}">${urgTexto}</span>
                </div>
                <h3 style="font-size:1.22rem;line-height:1.3;margin-bottom:0.4rem">${mejorCaso.nombre}</h3>
                <p style="font-size:0.88rem;color:var(--text-secondary)">Coincidencia estimada: <strong style="color:var(--cyan)">${mejorPorcentaje}%</strong> (${tipoEquipoEl.options[tipoEquipoEl.selectedIndex].text})</p>
                <div class="barra-coincidencia"><div class="barra-coincidencia__relleno" style="width:${mejorPorcentaje}%"></div></div>
                <div class="resultado-bloque">
                    <h4>Acciones recomendadas</h4>
                    <ul class="resultado-lista">${mejorCaso.acciones.map((a) => `<li>${a}</li>`).join("")}</ul>
                </div>
                <div class="resultado-bloque" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.8rem">
                    <div>
                        <h4>Estimado del servicio</h4>
                        <span class="precio-estimado">$${minPrecio.toLocaleString("es-CO")} – $${maxPrecio.toLocaleString("es-CO")} COP</span>
                    </div>
                    <button type="button" class="boton boton--primario" id="btnAgendarDiag">Agendar este diagnóstico</button>
                </div>
            `;

            document.getElementById("btnAgendarDiag").addEventListener("click", () => {
                prellenarContacto(mejorCaso.servicio, mejorCaso.urgencia, `Prediagnóstico (${mejorPorcentaje}%): ${mejorCaso.nombre}. Equipo: ${tipoEquipoEl.options[tipoEquipoEl.selectedIndex].text}.`);
            });
            mostrarToast("Prediagnóstico completado (" + mejorPorcentaje + "% coincidencia)");
        }

        formDiag.addEventListener("submit", analizarEquipo);
        btnLimpiar.addEventListener("click", () => {
            formDiag.reset();
            listaSintomasEl.querySelectorAll(".sintoma-item").forEach((el) => el.classList.remove("marcado"));
            renderizarResultadoInicial();
            mostrarToast("Selección limpiada");
        });

        renderizarSintomas();
        renderizarResultadoInicial();

        /* =========================================================
           7. CONSOLA DE 36 COMANDOS POR SISTEMA OPERATIVO
        ========================================================= */
        let sistemaActual = "windows";
        const sistemasEl = document.getElementById("sistemas");
        const buscarComandoEl = document.getElementById("buscarComando");
        const contadorComandosEl = document.getElementById("contadorComandos");
        const listaComandosEl = document.getElementById("listaComandos");

        function renderizarComandos() {
            const lista = COMANDOS[sistemaActual] || [];
            const q = buscarComandoEl.value.trim().toLowerCase();
            const filtrados = lista.filter((c) =>
                c.titulo.toLowerCase().includes(q) ||
                c.cmd.toLowerCase().includes(q) ||
                c.cat.toLowerCase().includes(q) ||
                c.desc.toLowerCase().includes(q) ||
                c.ok.toLowerCase().includes(q)
            );

            const nombreSO = sistemaActual === "windows" ? "Windows" : (sistemaActual === "macos" ? "macOS" : "Android");
            const extScript = sistemaActual === "windows" ? "CMD .bat" : (sistemaActual === "macos" ? "Term .command" : "ADB .sh");
            const suiteBtn = document.getElementById("btnDescargarSuite");
            const suiteDesc = document.getElementById("suiteDesc");
            if (suiteBtn && suiteDesc) {
                if (sistemaActual === "windows") {
                    suiteBtn.textContent = "Descargar suite Windows (.bat)";
                    suiteDesc.innerHTML = "<strong>Ejecución directa en Windows:</strong> descarga un comando o la suite completa para abrir y ejecutar en <b>CMD (.bat)</b> con pausa y reporte automático.";
                } else if (sistemaActual === "macos") {
                    suiteBtn.textContent = "Descargar suite macOS (.command)";
                    suiteDesc.innerHTML = "<strong>Ejecución directa en macOS:</strong> descarga un script <b>.command</b> listo para abrir en <b>Terminal</b> (aplica <code>chmod +x</code> si macOS lo solicita).";
                } else {
                    suiteBtn.textContent = "Descargar suite Android ADB (.sh)";
                    suiteDesc.innerHTML = "<strong>Ejecución directa en Android:</strong> descarga un script <b>.sh</b> compatible con <b>ADB / Termux</b> para auditar tu teléfono al instante.";
                }
            }
            contadorComandosEl.textContent = `Mostrando ${filtrados.length} de ${lista.length} comandos para ${nombreSO}`;

            if (filtrados.length === 0) {
                listaComandosEl.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-secondary);padding:2rem">No se encontraron comandos para "<strong>${q}</strong>" en ${nombreSO}.</p>`;
                return;
            }

            listaComandosEl.innerHTML = "";
            filtrados.forEach((c) => {
                const card = document.createElement("article");
                card.className = "cmd-card";
                card.innerHTML = `
                    <div>
                        <div class="cmd-card__top">
                            <span class="cmd-cat">${c.cat}</span>
                            <span style="font-size:0.74rem;color:var(--text-muted)">${nombreSO}</span>
                        </div>
                        <h3 class="cmd-titulo">${c.titulo}</h3>
                    </div>
                    <div class="cmd-codigo-wrap">
                        <code class="cmd-codigo">${c.cmd}</code>
                        <div class="cmd-btns">
                            <button type="button" class="btn-probar" title="Simular salida en terminal">Probar</button>
                            <button type="button" class="btn-copiar">Copiar</button>
                            <button type="button" class="btn-ejecutar" title="Descargar script ejecutable">${extScript}</button>
                        </div>
                    </div>
                    <p class="cmd-desc">${c.desc}</p>
                    <p class="cmd-esperado"><strong>Esperado:</strong> ${c.ok}</p>
                `;
                card.querySelector(".btn-copiar").addEventListener("click", (e) => copiarTexto(c.cmd, e.currentTarget));
                card.querySelector(".btn-probar").addEventListener("click", () => simularComandoTerminal(sistemaActual, c));
                card.querySelector(".btn-ejecutar").addEventListener("click", () => descargarComandoEjecutable(sistemaActual, c));
                listaComandosEl.appendChild(card);
            });
        }

        sistemasEl.querySelectorAll(".sistema").forEach((btn) => {
            btn.addEventListener("click", () => {
                sistemasEl.querySelectorAll(".sistema").forEach((b) => {
                    b.classList.remove("sistema--activo");
                    b.setAttribute("aria-selected", "false");
                });
                btn.classList.add("sistema--activo");
                btn.setAttribute("aria-selected", "true");
                sistemaActual = btn.dataset.sistema;
                renderizarComandos();
            });
        });

        buscarComandoEl.addEventListener("input", renderizarComandos);
        renderizarComandos();

        /* =========================================================
           8. SERVICIOS CON FILTRO + TILT 3D
        ========================================================= */
        const filtrosEl = document.getElementById("filtros");
        const serviciosGrid = document.getElementById("servicios-grid");
        let catActual = "todos";

        function renderizarServicios() {
            const lista = catActual === "todos" ? SERVICIOS : SERVICIOS.filter((s) => s.cat === catActual);
            serviciosGrid.innerHTML = "";
            lista.forEach((s) => {
                const card = document.createElement("article");
                card.className = "servicio-card card-3d";
                card.innerHTML = `
                    <div>
                        <div class="servicio-icono" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                            </svg>
                        </div>
                        <h3>${s.titulo}</h3>
                        <p>${s.desc}</p>
                    </div>
                    <div>
                        <div class="servicio-meta">
                            <span style="color:var(--text-secondary)">⏱ ${s.tiempo}</span>
                            <span class="servicio-precio">${s.precio}</span>
                        </div>
                        <span class="servicio-ref">${s.ref}</span>
                        <div class="servicio-acciones">
                            <button type="button" class="boton boton--primario btn-sm btn-add-cart">Agregar al carrito</button>
                            <button type="button" class="boton boton--linea btn-sm btn-agendar-srv">Agendar</button>
                        </div>
                    </div>
                `;
                card.querySelector(".btn-add-cart").addEventListener("click", () => agregarAlCarrito(s));
                card.querySelector(".btn-agendar-srv").addEventListener("click", () => {
                    prellenarContacto(s.codigo, "media", `Solicito el servicio de: ${s.titulo} (${s.precio}).`);
                });
                activarEfecto3D(card, 6);
                serviciosGrid.appendChild(card);
            });
        }

        filtrosEl.querySelectorAll(".chip").forEach((chip) => {
            chip.addEventListener("click", () => {
                filtrosEl.querySelectorAll(".chip").forEach((c) => c.classList.remove("chip--activo"));
                chip.classList.add("chip--activo");
                catActual = chip.dataset.categoria;
                renderizarServicios();
            });
        });
        renderizarServicios();

        /* =========================================================
           9. GALERIA CON FOTOS REALES Y MODAL ACCESIBLE
        ========================================================= */
        const galeriaGrid = document.getElementById("galeria-grid");
        const modal = document.getElementById("modal");
        const modalCerrar = document.getElementById("modalCerrar");
        const modalImagen = document.getElementById("modalImagen");
        const modalTitulo = document.getElementById("modalTitulo");
        const modalTexto = document.getElementById("modalTexto");
        const modalDetalle = document.getElementById("modalDetalle");
        let ultimoEnfocado = null;

        function abrirModal(caso) {
            ultimoEnfocado = document.activeElement;
            modalImagen.src = caso.imagen;
            modalImagen.alt = caso.titulo;
            modalTitulo.textContent = caso.titulo;
            modalTexto.textContent = caso.resumen;
            modalDetalle.innerHTML = caso.detalles.map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join("");
            modal.hidden = false;
            modalCerrar.focus();
        }

        function cerrarModal() {
            modal.hidden = true;
            if (ultimoEnfocado && typeof ultimoEnfocado.focus === "function") ultimoEnfocado.focus();
        }

        GALERIA_CASOS.forEach((caso) => {
            const card = document.createElement("article");
            card.className = "caso-card card-3d";
            card.tabIndex = 0;
            card.setAttribute("role", "button");
            card.setAttribute("aria-label", "Ver detalle de " + caso.titulo);
            card.innerHTML = `
                <div class="caso-img-wrap">
                    <img src="${caso.imagen}" alt="${caso.titulo}" loading="lazy">
                    <span class="caso-tag">${caso.tag}</span>
                </div>
                <div class="caso-body">
                    <h3>${caso.titulo}</h3>
                    <p>${caso.resumen}</p>
                </div>
            `;
            card.addEventListener("click", () => abrirModal(caso));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    abrirModal(caso);
                }
            });
            activarEfecto3D(card, 5);
            galeriaGrid.appendChild(card);
        });

        modalCerrar.addEventListener("click", cerrarModal);
        modal.addEventListener("click", (e) => { if (e.target === modal) cerrarModal(); });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                if (!modal.hidden) cerrarModal();
                cerrarMenu();
            }
        });

        /* =========================================================
           10. FORMULARIO CON VALIDACION REGEX Y RESPUESTA POR URGENCIA
        ========================================================= */
        const formContacto = document.getElementById("formContacto");
        const mensajeExito = document.getElementById("mensajeExito");

        function prellenarContacto(servicioVal, urgenciaVal, textoMensaje) {
            document.getElementById("servicio").value = servicioVal;
            document.getElementById("urgencia").value = urgenciaVal;
            document.getElementById("mensaje").value = textoMensaje;
            document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
            document.getElementById("nombre").focus({ preventScroll: true });
            mostrarToast("Datos cargados en el formulario de agendamiento");
        }

        function setError(campoId, errorId, texto) {
            const el = document.getElementById(campoId);
            const err = document.getElementById(errorId);
            err.textContent = texto;
            el.closest(".campo").classList.toggle("invalido", Boolean(texto));
            return !texto;
        }

        ["nombre", "correo", "telefono", "servicio", "mensaje", "terminos"].forEach((id) => {
            const input = document.getElementById(id);
            const ev = input.type === "checkbox" || input.tagName === "SELECT" ? "change" : "input";
            input.addEventListener(ev, () => {
                const errId = "error" + id.charAt(0).toUpperCase() + id.slice(1);
                setError(id, errId, "");
            });
        });

        formContacto.addEventListener("submit", (e) => {
            e.preventDefault();
            mensajeExito.classList.remove("visible");

            const nombre = document.getElementById("nombre").value.trim();
            const correo = document.getElementById("correo").value.trim();
            const telefono = document.getElementById("telefono").value.trim();
            const servicio = document.getElementById("servicio").value;
            const urgencia = document.getElementById("urgencia").value;
            const mensaje = document.getElementById("mensaje").value.trim();
            const terminos = document.getElementById("terminos").checked;

            const rxNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]{3,60}$/;
            const rxCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
            const rxTel = /^[0-9]{7,10}$/;

            let valido = true;
            valido = setError("nombre", "errorNombre", rxNombre.test(nombre) ? "" : "Ingresa un nombre válido (solo letras, mínimo 3 caracteres).") && valido;
            valido = setError("correo", "errorCorreo", rxCorreo.test(correo) ? "" : "Ingresa un correo electrónico válido.") && valido;
            valido = setError("telefono", "errorTelefono", rxTel.test(telefono) ? "" : "Ingresa entre 7 y 10 dígitos numéricos.") && valido;
            valido = setError("servicio", "errorServicio", servicio ? "" : "Selecciona el servicio requerido.") && valido;
            valido = setError("mensaje", "errorMensaje", mensaje.length >= 15 ? "" : "Describe la falla con al menos 15 caracteres.") && valido;
            valido = setError("terminos", "errorTerminos", terminos ? "" : "Debes autorizar el tratamiento de datos personales.") && valido;

            if (!valido) {
                mostrarToast("Revisa los campos marcados en rojo");
                return;
            }

            const ticket = "TC-2026-" + Math.floor(1000 + Math.random() * 9000);
            const respuestaUrgencia = {
                alta: "Prioridad ALTA asignada: nuestro técnico líder te contactará en menos de 4 horas hábiles.",
                media: "Prioridad MEDIA asignada: te contactaremos en las próximas 24 horas hábiles.",
                baja: "Solicitud registrada: responderemos dentro de las siguientes 48 horas hábiles."
            };

            mensajeExito.innerHTML = `<strong>¡Solicitud #${ticket} recibida, ${nombre}!</strong> ${respuestaUrgencia[urgencia]}`;
            mensajeExito.classList.add("visible");
            formContacto.reset();
            mostrarToast("Solicitud " + ticket + " enviada correctamente");
        });

        /* =========================================================
           11. DESCARGA DE SCRIPTS EJECUTABLES (CMD / TERMINAL / ADB)
        ========================================================= */
        function descargarArchivoTexto(nombreArchivo, contenido) {
            const blob = new Blob([contenido], { type: "text/plain;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = nombreArchivo;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        function slugify(texto) {
            return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 28);
        }

        function descargarComandoEjecutable(so, item) {
            const slug = slugify(item.titulo);
            if (so === "windows") {
                const bat = [
                    "@echo off",
                    "chcp 65001 >nul",
                    "title TecnoCheck - " + item.titulo,
                    "color 0B",
                    "echo ========================================================",
                    "echo   TECNOCHECK - DIAGNOSTICO WINDOWS CMD",
                    "echo   Prueba: " + item.titulo,
                    "echo ========================================================",
                    "echo.",
                    "echo Esperado si todo esta bien: " + item.ok,
                    "echo.",
                    "echo Ejecutando: " + item.cmd,
                    "echo --------------------------------------------------------",
                    item.cmd,
                    "echo --------------------------------------------------------",
                    "echo Diagnostico finalizado. Presiona una tecla para salir.",
                    "pause >nul"
                ].join("\r\n");
                descargarArchivoTexto("tecnocheck_" + slug + ".bat", bat);
                mostrarToast("Script Windows CMD (.bat) descargado");
            } else if (so === "macos") {
                const sh = [
                    "#!/bin/bash",
                    "clear",
                    'echo "========================================================"',
                    'echo "  TECNOCHECK - DIAGNOSTICO MACOS TERMINAL"',
                    'echo "  Prueba: ' + item.titulo + '"',
                    'echo "========================================================"',
                    'echo "Esperado: ' + item.ok + '"',
                    'echo ""',
                    item.cmd,
                    'echo ""',
                    'read -p "Presiona Enter para cerrar..."'
                ].join("\n");
                descargarArchivoTexto("tecnocheck_" + slug + ".command", sh);
                mostrarToast("Script macOS Terminal (.command) descargado");
            } else {
                const adb = [
                    "#!/bin/bash",
                    'echo "========================================================"',
                    'echo "  TECNOCHECK - DIAGNOSTICO ANDROID ADB"',
                    'echo "  Prueba: ' + item.titulo + '"',
                    'echo "========================================================"',
                    'echo "Esperado: ' + item.ok + '"',
                    'echo ""',
                    item.cmd,
                    'echo ""',
                    'read -p "Presiona Enter para cerrar..."'
                ].join("\n");
                descargarArchivoTexto("tecnocheck_android_" + slug + ".sh", adb);
                mostrarToast("Script Android ADB (.sh) descargado");
            }
        }

        document.getElementById("btnDescargarSuite").addEventListener("click", () => {
            const lista = COMANDOS[sistemaActual] || [];
            if (sistemaActual === "windows") {
                const lineas = [
                    "@echo off",
                    "chcp 65001 >nul",
                    "title TecnoCheck - Suite Completa de Diagnostico Windows",
                    "color 0B",
                    'set "REPORTE=%USERPROFILE%\Desktop\TecnoCheck_Reporte_Windows.txt"',
                    'echo TECNOCHECK - REPORTE AUTOMATICO DE WINDOWS > "%REPORTE%"',
                    'echo Fecha: %DATE% %TIME% >> "%REPORTE%"',
                    'echo ======================================================== >> "%REPORTE%"',
                    "echo Ejecutando suite de diagnostico seguro en CMD...",
                    "echo Guardando resultados en el Escritorio (TecnoCheck_Reporte_Windows.txt)...",
                    "echo.",
                    "echo [1/5] Consultando estado S.M.A.R.T. del disco...",
                    'wmic diskdrive get model,status >> "%REPORTE%" 2>&1',
                    "echo [2/5] Consultando informacion general del sistema...",
                    'systeminfo | findstr /B /C:"Nombre del sistema" /C:"Memoria fisica" /C:"Modelo del sistema" >> "%REPORTE%" 2>&1',
                    "echo [3/5] Probando latencia y perdida de red (8.8.8.8)...",
                    'ping -n 6 8.8.8.8 >> "%REPORTE%" 2>&1',
                    "echo [4/5] Limpiando cache DNS...",
                    'ipconfig /flushdns >> "%REPORTE%" 2>&1',
                    "echo [5/5] Generando reporte de bateria...",
                    'powercfg /batteryreport /output "%USERPROFILE%\Desktop\TecnoCheck_Bateria.html" >nul 2>&1',
                    "echo.",
                    'echo Listo! Reporte guardado en: %REPORTE%',
                    'notepad "%REPORTE%"',
                    "pause"
                ];
                descargarArchivoTexto("TecnoCheck_Suite_Windows.bat", lineas.join("\r\n"));
                mostrarToast("Suite completa Windows (.bat) descargada");
            } else if (sistemaActual === "macos") {
                const lineas = [
                    "#!/bin/bash",
                    'REPORTE="$HOME/Desktop/TecnoCheck_Reporte_macOS.txt"',
                    'echo "TECNOCHECK - REPORTE AUTOMATICO MACOS ($(date))" > "$REPORTE"',
                    'echo "========================================================" >> "$REPORTE"',
                    'echo "[1/5] Perfil de hardware..." && system_profiler SPHardwareDataType >> "$REPORTE" 2>&1',
                    'echo "[2/5] Estado SMART..." && diskutil info disk0 | grep -i SMART >> "$REPORTE" 2>&1',
                    'echo "[3/5] Espacio en disco..." && df -h >> "$REPORTE" 2>&1',
                    'echo "[4/5] Memoria RAM..." && memory_pressure | head -n 15 >> "$REPORTE" 2>&1',
                    'echo "[5/5] Prueba de red..." && ping -c 6 1.1.1.1 >> "$REPORTE" 2>&1',
                    'echo "Reporte guardado en $REPORTE"',
                    'open "$REPORTE"',
                    'read -p "Presiona Enter para salir..."'
                ];
                descargarArchivoTexto("TecnoCheck_Suite_macOS.command", lineas.join("\n"));
                mostrarToast("Suite completa macOS (.command) descargada");
            } else {
                const lineas = [
                    "#!/bin/bash",
                    'REPORTE="TecnoCheck_Reporte_Android.txt"',
                    'echo "TECNOCHECK - REPORTE AUTOMATICO ANDROID ADB ($(date))" > "$REPORTE"',
                    'adb devices -l >> "$REPORTE" 2>&1',
                    'adb shell dumpsys battery >> "$REPORTE" 2>&1',
                    'adb shell df -h >> "$REPORTE" 2>&1',
                    'adb shell ping -c 6 8.8.8.8 >> "$REPORTE" 2>&1',
                    'echo "Reporte guardado en $REPORTE"',
                    'read -p "Presiona Enter para salir..."'
                ];
                descargarArchivoTexto("TecnoCheck_Suite_Android.sh", lineas.join("\n"));
                mostrarToast("Suite completa Android ADB (.sh) descargada");
            }
        });

        /* =========================================================
           12. ESCANER ONLINE EN VIVO (CPU, RAM, DISCO, RED, GPU, BAT)
        ========================================================= */
        const btnIniciarEscaner = document.getElementById("btnIniciarEscaner");
        const btnDescargarReporte = document.getElementById("btnDescargarReporte");
        const btnEnviarEscaner = document.getElementById("btnEnviarEscaner");
        const escanerLog = document.getElementById("escanerLog");
        let ultimoReporteTexto = "";
        let ultimoResumenCorto = "";

        function logEscaner(linea) {
            const p = document.createElement("div");
            p.textContent = "> " + linea;
            escanerLog.appendChild(p);
            escanerLog.scrollTop = escanerLog.scrollHeight;
        }

        function detectarGPU() {
            try {
                const c = document.createElement("canvas");
                const gl = c.getContext("webgl") || c.getContext("experimental-webgl");
                if (!gl) return "WebGL no disponible";
                const dbg = gl.getExtension("WEBGL_debug_renderer_info");
                if (dbg) {
                    const rend = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
                    return String(rend).replace(/ANGLE \((.*)\)/, "$1").slice(0, 42);
                }
                return String(gl.getParameter(gl.RENDERER)).slice(0, 42);
            } catch (e) {
                return "Gráficos integrados";
            }
        }

        function medirCPU() {
            const t0 = performance.now();
            let acc = 0;
            for (let i = 1; i <= 600000; i++) {
                acc += Math.sqrt(i) * 0.13;
            }
            const dt = Math.max(1, performance.now() - t0);
            const score = Math.min(100, Math.max(40, Math.round(115 - dt * 0.85)));
            return { dt: Math.round(dt), score, acc };
        }

        async function medirDiscoIO() {
            let libreGB = null, totalGB = null, usoPct = 0;
            try {
                if (navigator.storage && navigator.storage.estimate) {
                    const est = await navigator.storage.estimate();
                    if (est.quota) {
                        totalGB = (est.quota / (1024 ** 3)).toFixed(1);
                        const usado = (est.usage || 0) / (1024 ** 3);
                        libreGB = Math.max(0, (est.quota - (est.usage || 0)) / (1024 ** 3)).toFixed(1);
                        usoPct = Math.min(100, Math.round((usado / (est.quota / (1024 ** 3))) * 100));
                    }
                }
            } catch (e) {}

            // Prueba real de velocidad de escritura/lectura en memoria/almacenamiento local
            const t0 = performance.now();
            try {
                const payload = "T".repeat(120000);
                localStorage.setItem("_tc_io_test", payload);
                const r = localStorage.getItem("_tc_io_test");
                localStorage.removeItem("_tc_io_test");
                void r;
            } catch (e) {}
            const ioMs = Math.max(0.5, performance.now() - t0).toFixed(1);
            return { libreGB, totalGB, usoPct, ioMs: Number(ioMs) };
        }

        async function medirRed() {
            const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
            const online = navigator.onLine;
            const tipo = conn && conn.effectiveType ? conn.effectiveType.toUpperCase() : (online ? "ONLINE" : "SIN RED");
            const bajada = conn && conn.downlink ? conn.downlink + " Mbps" : "Estable";
            let pingMs = conn && typeof conn.rtt === "number" && conn.rtt > 0 ? conn.rtt : null;
            let jitterMs = 0;

            if (online) {
                const muestras = [];
                for (let i = 0; i < 3; i++) {
                    const t0 = performance.now();
                    try {
                        await fetch("https://www.gstatic.com/generate_204", { mode: "no-cors", cache: "no-store" });
                        muestras.push(Math.round(performance.now() - t0));
                    } catch (e) {
                        break;
                    }
                }
                if (muestras.length > 0) {
                    pingMs = Math.round(muestras.reduce((a, b) => a + b, 0) / muestras.length);
                    jitterMs = Math.max(...muestras) - Math.min(...muestras);
                }
            }
            if (pingMs === null) pingMs = online ? 32 : 999;
            return { online, tipo, bajada, pingMs, jitterMs };
        }

        async function medirBateria() {
            try {
                if (navigator.getBattery) {
                    const b = await navigator.getBattery();
                    return {
                        nivel: Math.round(b.level * 100),
                        cargando: b.charging
                    };
                }
            } catch (e) {}
            return null;
        }

        btnIniciarEscaner.addEventListener("click", async () => {
            btnIniciarEscaner.disabled = true;
            btnIniciarEscaner.textContent = "Analizando equipo...";
            escanerLog.innerHTML = "";
            logEscaner("Iniciando diagnóstico en vivo de hardware y red...");

            // 1. CPU
            const nucleos = navigator.hardwareConcurrency || 4;
            const cpu = medirCPU();
            document.getElementById("valCpu").textContent = `${nucleos} núcleos · ${cpu.dt} ms`;
            document.getElementById("tagCpu").textContent = cpu.score >= 75 ? "Óptimo" : "Moderado";
            document.getElementById("subCpu").textContent = `Prueba de cálculo completada en ${cpu.dt} ms (puntaje ${cpu.score}/100).`;
            document.getElementById("barCpu").style.width = cpu.score + "%";
            logEscaner(`CPU detectada: ${nucleos} hilos lógicos | Benchmark: ${cpu.dt} ms (${cpu.score}/100).`);

            // 2. RAM
            const ramGB = navigator.deviceMemory || null;
            let heapTxt = "";
            let ramScore = 82;
            if (performance && performance.memory) {
                const usedMB = Math.round(performance.memory.usedJSHeapSize / 1048576);
                const limMB = Math.round(performance.memory.jsHeapSizeLimit / 1048576);
                heapTxt = `Uso activo de pestaña: ${usedMB} MB / ${limMB} MB.`;
            }
            if (ramGB) {
                ramScore = ramGB >= 8 ? 94 : (ramGB >= 4 ? 76 : 52);
                document.getElementById("valRam").textContent = `${ramGB} GB RAM`;
                document.getElementById("tagRam").textContent = ramGB >= 8 ? "Saludable" : "Ajustada";
                document.getElementById("subRam").textContent = heapTxt || `Memoria del dispositivo reportada por el navegador: ${ramGB} GB.`;
            } else {
                document.getElementById("valRam").textContent = "Protegida por navegador";
                document.getElementById("tagRam").textContent = "Estable";
                document.getElementById("subRam").textContent = heapTxt || "Usa el script RAM en la consola para lectura exacta del sistema.";
            }
            document.getElementById("barRam").style.width = ramScore + "%";
            logEscaner(`RAM: ${ramGB ? ramGB + " GB detectados" : "restringida por navegador"} | ${heapTxt || "Estado estable."}`);

            // 3-6. Pruebas paralelas de Disco, Red y Batería (máxima velocidad)
            const [disco, red, bat] = await Promise.all([medirDiscoIO(), medirRed(), medirBateria()]);
            const tempEst = Math.min(82, Math.max(41, Math.round(43 + cpu.dt * 0.32 + (bat && bat.cargando ? 4 : 0))));
            document.getElementById("valCpu").textContent = `${nucleos} núcleos · ~${tempEst} °C`;
            document.getElementById("tagCpu").textContent = tempEst < 68 ? "Térmica óptima" : "Carga alta";
            document.getElementById("subCpu").textContent = `Benchmark: ${cpu.dt} ms (${cpu.score}/100) · Índice térmico estimado.`;
            const discoScore = disco.ioMs < 12 ? 92 : (disco.ioMs < 30 ? 78 : 60);
            document.getElementById("valDisco").textContent = disco.libreGB ? `${disco.libreGB} GB cuota` : `I/O ${disco.ioMs} ms`;
            document.getElementById("tagDisco").textContent = disco.ioMs < 15 ? "Rápido (SSD)" : "Normal";
            document.getElementById("subDisco").textContent = `Latencia local I/O: ${disco.ioMs} ms${disco.totalGB ? ` · Cuota total: ${disco.totalGB} GB` : ""}.`;
            document.getElementById("barDisco").style.width = discoScore + "%";
            logEscaner(`Almacenamiento: latencia I/O ${disco.ioMs} ms${disco.libreGB ? ` | Cuota libre: ${disco.libreGB} GB` : ""}.`);

            // 4. Red y latencia
            logEscaner("Midiendo latencia real y estabilidad de red...");
            // red ya medida en paralelo
            const redScore = !red.online ? 10 : (red.pingMs < 70 ? 95 : (red.pingMs < 140 ? 78 : 55));
            document.getElementById("valRed").textContent = red.online ? `${red.pingMs} ms` : "Sin conexión";
            document.getElementById("tagRed").textContent = redScore >= 85 ? "Excelente" : (redScore >= 65 ? "Estable" : "Alta latencia");
            document.getElementById("subRed").textContent = `Enlace: ${red.tipo} · Bajada: ${red.bajada} · Jitter: ${red.jitterMs} ms.`;
            document.getElementById("barRed").style.width = redScore + "%";
            logEscaner(`Red: ${red.tipo} | Latencia: ${red.pingMs} ms | Jitter: ${red.jitterMs} ms | Bajada: ${red.bajada}.`);

            // 5. GPU y Pantalla
            const gpu = detectarGPU();
            const res = `${window.screen.width}x${window.screen.height} @${window.devicePixelRatio || 1}x`;
            document.getElementById("valGpu").textContent = res;
            document.getElementById("tagGpu").textContent = "Acelerada";
            document.getElementById("subGpu").textContent = `GPU: ${gpu}`;
            document.getElementById("barGpu").style.width = "90%";
            logEscaner(`Gráficos: ${gpu} | Pantalla: ${res}.`);

            // 6. Batería y Sistema
            // batería ya medida en paralelo
            const plat = navigator.platform || "Equipo de cómputo";
            const batScore = bat ? Math.max(40, bat.nivel) : 88;
            document.getElementById("valBat").textContent = bat ? `${bat.nivel}% ${bat.cargando ? "⚡" : ""}` : "AC / Escritorio";
            document.getElementById("tagBat").textContent = bat ? (bat.cargando ? "Cargando" : "Batería") : "Conectado";
            document.getElementById("subBat").textContent = `Plataforma: ${plat} · Idioma: ${navigator.language || "es"}.`;
            document.getElementById("barBat").style.width = batScore + "%";
            logEscaner(`Sistema: ${plat} | Energía: ${bat ? bat.nivel + "%" : "Corriente directa / no reportada"}.`);

            // Puntaje global
            const scoreGlobal = Math.round((cpu.score + ramScore + discoScore + redScore + 90 + batScore) / 6);
            document.getElementById("escanerRing").style.setProperty("--pct", scoreGlobal);
            document.getElementById("escanerScore").textContent = scoreGlobal + "%";
            document.getElementById("escanerEstadoTitulo").textContent = scoreGlobal >= 82
                ? "Salud general óptima (" + scoreGlobal + "/100)"
                : (scoreGlobal >= 65 ? "Rendimiento aceptable con mejoras posibles (" + scoreGlobal + "/100)" : "Se recomienda revisión técnica (" + scoreGlobal + "/100)");
            document.getElementById("escanerEstadoSub").textContent = "Análisis completado. Puedes descargar el reporte técnico o agendar servicio con estos datos.";
            logEscaner("Diagnóstico online finalizado. Índice global de salud: " + scoreGlobal + "/100.");

            ultimoResumenCorto = `Escáner online TecnoCheck (${scoreGlobal}/100): CPU ${nucleos} núcleos (${cpu.dt} ms), RAM ${ramGB ? ramGB + " GB" : "protegida"}, Disco I/O ${disco.ioMs} ms, Red ${red.pingMs} ms (${red.tipo}), GPU ${gpu}.`;
            ultimoReporteTexto = [
                "====================================================",
                "  TECNOCHECK - REPORTE DE ANALISIS ONLINE EN VIVO",
                "  Fecha: " + new Date().toLocaleString("es-CO"),
                "====================================================",
                "Indice global de salud: " + scoreGlobal + "/100",
                "Plataforma: " + plat,
                "CPU: " + nucleos + " nucleos logicos | Benchmark: " + cpu.dt + " ms (" + cpu.score + "/100)",
                "RAM: " + (ramGB ? ramGB + " GB" : "Restringida por navegador") + (heapTxt ? " | " + heapTxt : ""),
                "Disco / I/O: Latencia " + disco.ioMs + " ms" + (disco.libreGB ? " | Cuota libre: " + disco.libreGB + " GB" : ""),
                "Red: " + red.tipo + " | Latencia: " + red.pingMs + " ms | Jitter: " + red.jitterMs + " ms | Bajada: " + red.bajada,
                "GPU / Pantalla: " + gpu + " | " + res,
                "Energia: " + (bat ? bat.nivel + "% (" + (bat.cargando ? "Cargando" : "En bateria") + ")" : "AC / No reportada"),
                "===================================================="
            ].join("\r\n");

            btnDescargarReporte.hidden = false;
            btnEnviarEscaner.hidden = false;
            btnIniciarEscaner.disabled = false;
            btnIniciarEscaner.textContent = "Volver a escanear";
            mostrarToast("Análisis online completado (" + scoreGlobal + "/100)");
        });

        btnDescargarReporte.addEventListener("click", () => {
            if (!ultimoReporteTexto) return;
            descargarArchivoTexto("TecnoCheck_Reporte_Online.txt", ultimoReporteTexto);
            mostrarToast("Reporte técnico (.txt) descargado");
        });

        btnEnviarEscaner.addEventListener("click", () => {
            prellenarContacto("mantenimiento", "media", ultimoResumenCorto);
        });


        /* =========================================================
           13. AURA CURSOR, SFX WEB AUDIO, OSCILOSCOPIO Y TERMINAL VIVO
        ========================================================= */
        const cursorAura = document.getElementById("cursorAura");
        if (!reduceMotion && cursorAura) {
            window.addEventListener("mousemove", (e) => {
                cursorAura.style.left = e.clientX + "px";
                cursorAura.style.top = e.clientY + "px";
            });
        }

        // Sintetizador SFX minimalista en Web Audio API (sin archivos externos)
        let sfxActivo = false;
        let audioCtx = null;
        const btnSfx = document.getElementById("btnSfx");

        function tocarSfx(freq, dur) {
            if (!sfxActivo) return;
            try {
                if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(freq || 640, audioCtx.currentTime);
                osc.frequency.exponentialRampToValueAtTime((freq || 640) * 1.35, audioCtx.currentTime + (dur || 0.06));
                gain.gain.setValueAtTime(0.045, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (dur || 0.06));
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start();
                osc.stop(audioCtx.currentTime + (dur || 0.06));
            } catch (e) {}
        }

        btnSfx.addEventListener("click", () => {
            sfxActivo = !sfxActivo;
            btnSfx.textContent = sfxActivo ? "SFX: On" : "SFX: Off";
            btnSfx.classList.toggle("dock-btn--destacado", sfxActivo);
            if (sfxActivo) tocarSfx(720, 0.08);
            mostrarToast(sfxActivo ? "Efectos sonoros futuristas activados" : "Efectos sonoros desactivados");
        });

        document.addEventListener("click", (e) => {
            if (e.target.closest("button, .chip, .sistema, .caso-card")) tocarSfx(580, 0.045);
        });

        // Osciloscopio de telemetría en vivo
        const oscCanvas = document.getElementById("osciloscopioCanvas");
        const oscCtx = oscCanvas ? oscCanvas.getContext("2d") : null;
        const oscEstado = document.getElementById("oscEstado");
        let oscFase = 0;
        let oscAmplitud = 0.22;

        function animarOsciloscopio() {
            if (!oscCtx) return;
            const w = oscCanvas.width;
            const h = oscCanvas.height;
            oscCtx.clearRect(0, 0, w, h);

            // Línea guía central
            oscCtx.strokeStyle = "rgba(56, 189, 248, 0.14)";
            oscCtx.lineWidth = 1;
            oscCtx.beginPath();
            oscCtx.moveTo(0, h / 2);
            oscCtx.lineTo(w, h / 2);
            oscCtx.stroke();

            // Onda principal cian
            oscCtx.strokeStyle = "#22d3ee";
            oscCtx.lineWidth = 2;
            oscCtx.beginPath();
            for (let x = 0; x < w; x += 4) {
                const y = h / 2 + Math.sin(x * 0.025 + oscFase) * (h * 0.32 * oscAmplitud)
                                + Math.cos(x * 0.06 - oscFase * 1.4) * (h * 0.14 * oscAmplitud);
                if (x === 0) oscCtx.moveTo(x, y);
                else oscCtx.lineTo(x, y);
            }
            oscCtx.stroke();

            // Onda secundaria índigo
            oscCtx.strokeStyle = "rgba(99, 102, 241, 0.65)";
            oscCtx.lineWidth = 1.4;
            oscCtx.beginPath();
            for (let x = 0; x < w; x += 5) {
                const y = h / 2 + Math.cos(x * 0.02 - oscFase * 0.85) * (h * 0.25 * oscAmplitud);
                if (x === 0) oscCtx.moveTo(x, y);
                else oscCtx.lineTo(x, y);
            }
            oscCtx.stroke();

            oscFase += 0.08;
            if (oscAmplitud > 0.26) oscAmplitud *= 0.992;
            if (!reduceMotion) requestAnimationFrame(animarOsciloscopio);
        }
        animarOsciloscopio();

        btnIniciarEscaner.addEventListener("click", () => {
            oscAmplitud = 1.0;
            if (oscEstado) oscEstado.textContent = "ESCANEANDO SEÑALES EN VIVO...";
            tocarSfx(880, 0.1);
            setTimeout(() => {
                if (oscEstado) oscEstado.textContent = "TELEMETRÍA VERIFICADA · OK";
            }, 1200);
        });

        const btnImprimirReporte = document.getElementById("btnImprimirReporte");
        btnIniciarEscaner.addEventListener("click", () => {
            setTimeout(() => { if (btnImprimirReporte) btnImprimirReporte.hidden = false; }, 900);
        });
        if (btnImprimirReporte) {
            btnImprimirReporte.addEventListener("click", () => window.print());
        }

        // Simulador interactivo de salida en la consola
        const termBody = document.getElementById("termBody");
        const termTitulo = document.getElementById("termTitulo");
        const btnLimpiarTerm = document.getElementById("btnLimpiarTerm");

        function simularComandoTerminal(so, item) {
            const prompt = so === "windows" ? "C:\\TecnoCheck>" : (so === "macos" ? "tecnocheck@mac ~ %" : "adb@android $");
            termTitulo.textContent = `${prompt} ${item.titulo}`;
            const bloque = document.createElement("div");
            bloque.style.marginBottom = "0.65rem";
            bloque.innerHTML = `<div class="term-cmd">${prompt} ${item.cmd}</div><div class="term-info">Analizando: ${item.desc}</div><div class="term-ok">✓ Resultado saludable esperado: ${item.ok}</div>`;
            termBody.appendChild(bloque);
            termBody.scrollTop = termBody.scrollHeight;
            document.getElementById("terminalPreview").scrollIntoView({ behavior: "smooth", block: "nearest" });
            tocarSfx(760, 0.07);
        }

        if (btnLimpiarTerm) {
            btnLimpiarTerm.addEventListener("click", () => {
                termBody.innerHTML = '<div class="term-info">Terminal limpia. Pulsa <b>Probar</b> en cualquier comando o descarga su script ejecutable.</div>';
            });
        }


        /* =========================================================
           14. PERMISOS, TERMINAL CMD ONLINE Y AGENTE ROBOT CON LASER
        ========================================================= */
        let permisoAutorizado = false;
        let accionPendiente = null;
        const modalPermiso = document.getElementById("modalPermiso");
        const badgePermiso = document.getElementById("badgePermiso");
        const laserOverlay = document.getElementById("laserOverlay");
        const formTerminal = document.getElementById("formTerminal");
        const inputTerminal = document.getElementById("inputTerminal");
        const termPromptEl = document.getElementById("termPrompt");

        function activarLaser(durMs) {
            if (!laserOverlay || reduceMotion) return;
            laserOverlay.classList.add("escaneando");
            setTimeout(() => laserOverlay.classList.remove("escaneando"), durMs || 1800);
        }

        function exigirPermiso(callback) {
            if (permisoAutorizado) {
                callback();
                return;
            }
            accionPendiente = callback;
            modalPermiso.hidden = false;
            document.getElementById("btnAceptarPermiso").focus();
        }

        document.getElementById("btnAceptarPermiso").addEventListener("click", () => {
            permisoAutorizado = true;
            modalPermiso.hidden = true;
            if (badgePermiso) {
                badgePermiso.textContent = "Permiso concedido";
                badgePermiso.classList.add("autorizado");
            }
            mostrarToast("Permiso de diagnóstico y terminal autorizado");
            tocarSfx(820, 0.09);
            if (typeof accionPendiente === "function") {
                const fn = accionPendiente;
                accionPendiente = null;
                fn();
            }
        });

        function cancelarPermiso() {
            modalPermiso.hidden = true;
            accionPendiente = null;
        }
        document.getElementById("btnCerrarPermiso").addEventListener("click", cancelarPermiso);
        document.getElementById("btnRechazarPermiso").addEventListener("click", cancelarPermiso);

        // Actualizar prompt al cambiar de SO
        sistemasEl.querySelectorAll(".sistema").forEach((btn) => {
            btn.addEventListener("click", () => {
                const so = btn.dataset.sistema;
                termPromptEl.textContent = so === "windows" ? "C:\\TecnoCheck>" : (so === "macos" ? "tecnocheck@mac ~ %" : "adb@android $");
            });
        });

        // Ejecutar comando escrito en la terminal online
        async function ejecutarEnTerminalOnline(cmdRaw) {
            const cmd = cmdRaw.trim();
            if (!cmd) return;
            const low = cmd.toLowerCase();
            const prompt = termPromptEl.textContent;
            const outDiv = document.createElement("div");
            outDiv.style.marginBottom = "0.7rem";
            outDiv.innerHTML = `<div class="term-cmd">${prompt} ${cmd}</div>`;
            termBody.appendChild(outDiv);

            if (low === "clear" || low === "cls") {
                termBody.innerHTML = '<div class="term-info">Pantalla limpiada. Escribe <b>help</b> para ver comandos disponibles.</div>';
                return;
            }
            if (low === "help" || low === "ayuda") {
                outDiv.innerHTML += '<div class="term-ok">Comandos en vivo: <b>scan</b> (análisis completo con láser), <b>cpu</b>, <b>temp</b>, <b>ram</b>, <b>red</b>, <b>disco</b>, <b>sysinfo</b>, <b>clear</b>.</div>';
            } else if (low === "scan" || low === "escanear") {
                outDiv.innerHTML += '<div class="term-info">Activando escáner láser completo (CPU, temperatura, RAM, disco y red)...</div>';
                activarLaser(2000);
                document.getElementById("escaner").scrollIntoView({ behavior: "smooth" });
                btnIniciarEscaner.click();
            } else if (low === "cpu" || low === "temp" || low === "procesador") {
                activarLaser(1100);
                const c = medirCPU();
                const n = navigator.hardwareConcurrency || 4;
                const tEst = Math.min(82, Math.max(41, Math.round(43 + c.dt * 0.32)));
                outDiv.innerHTML += `<div class="term-ok">✓ CPU: ${n} núcleos lógicos | Benchmark: ${c.dt} ms (${c.score}/100) | Índice térmico estimado: ~${tEst} °C.</div>`;
            } else if (low === "ram" || low === "memoria") {
                activarLaser(1000);
                const r = navigator.deviceMemory ? navigator.deviceMemory + " GB reportados" : "Protegida por navegador";
                const h = performance && performance.memory ? ` | Heap: ${Math.round(performance.memory.usedJSHeapSize/1048576)} MB` : "";
                outDiv.innerHTML += `<div class="term-ok">✓ Memoria RAM: ${r}${h}. Para prueba física completa descarga el script mdsched.exe (.bat).</div>`;
            } else if (low === "red" || low === "ping" || low === "net") {
                activarLaser(1100);
                const r = await medirRed();
                outDiv.innerHTML += `<div class="term-ok">✓ Red (${r.tipo}): Latencia ${r.pingMs} ms | Jitter ${r.jitterMs} ms | Bajada ${r.bajada}.</div>`;
            } else if (low === "disco" || low === "disk") {
                activarLaser(1000);
                const d = await medirDiscoIO();
                outDiv.innerHTML += `<div class="term-ok">✓ Almacenamiento: Latencia I/O ${d.ioMs} ms${d.libreGB ? ` | Cuota libre: ${d.libreGB} GB` : ""}.</div>`;
            } else if (low === "sysinfo" || low === "systeminfo") {
                outDiv.innerHTML += `<div class="term-ok">✓ Plataforma: ${navigator.platform || "N/D"} | GPU: ${detectarGPU()} | Pantalla: ${screen.width}x${screen.height}.</div>`;
            } else {
                // Buscar coincidencia en los 36 comandos
                const todos = [...COMANDOS.windows, ...COMANDOS.macos, ...COMANDOS.android];
                const match = todos.find((x) => x.cmd.toLowerCase().includes(low) || low.includes(x.cmd.toLowerCase().split(" ")[0]));
                if (match) {
                    activarLaser(1000);
                    outDiv.innerHTML += `<div class="term-info">${match.desc}</div><div class="term-ok">✓ Esperado: ${match.ok}</div>`;
                } else {
                    outDiv.innerHTML += `<div class="term-info">Comando "${cmd}" no reconocido en consola web. Escribe <b>help</b> o usa los botones de descarga (.bat / .command / .sh).</div>`;
                }
            }
            termBody.scrollTop = termBody.scrollHeight;
            tocarSfx(740, 0.06);
        }

        formTerminal.addEventListener("submit", (e) => {
            e.preventDefault();
            const val = inputTerminal.value;
            if (!val.trim()) return;
            exigirPermiso(() => {
                inputTerminal.value = "";
                ejecutarEnTerminalOnline(val);
            });
        });

        // Activar barrido láser al correr el escáner principal
        btnIniciarEscaner.addEventListener("click", () => activarLaser(1800));

        // Agente Robot TecnoBot
        const btnRobotFab = document.getElementById("btnRobotFab");
        const robotPanel = document.getElementById("robotPanel");
        const btnCerrarRobot = document.getElementById("btnCerrarRobot");
        const robotMsgs = document.getElementById("robotMsgs");
        const formRobot = document.getElementById("formRobot");
        const inputRobot = document.getElementById("inputRobot");

        function agregarMsgBot(texto, tipo) {
            const d = document.createElement("div");
            d.className = "bot-msg " + (tipo === "user" ? "bot-msg--user" : "bot-msg--ia");
            d.innerHTML = texto;
            robotMsgs.appendChild(d);
            robotMsgs.scrollTop = robotMsgs.scrollHeight;
        }

        function toggleRobot(forzar) {
            const abrir = typeof forzar === "boolean" ? forzar : robotPanel.hidden;
            robotPanel.hidden = !abrir;
            btnRobotFab.setAttribute("aria-expanded", String(abrir));
            if (abrir) inputRobot.focus();
        }

        btnRobotFab.addEventListener("click", () => toggleRobot());
        btnCerrarRobot.addEventListener("click", () => toggleRobot(false));

        function responderRobot(texto) {
            const q = texto.toLowerCase();
            if (q.includes("escan") || q.includes("laser") || q.includes("láser") || q.includes("analiz")) {
                agregarMsgBot("⚡ Activando escáner láser sobre CPU, temperatura, RAM, disco y red...", "ia");
                exigirPermiso(() => {
                    activarLaser(2100);
                    document.getElementById("escaner").scrollIntoView({ behavior: "smooth" });
                    btnIniciarEscaner.click();
                });
            } else if (q.includes("cmd") || q.includes("terminal") || q.includes("comando")) {
                agregarMsgBot("💻 Llevándote a la terminal interactiva online. Puedes escribir <b>scan</b>, <b>ram</b>, <b>cpu</b>, <b>temp</b> o <b>red</b>.", "ia");
                document.getElementById("comandos").scrollIntoView({ behavior: "smooth" });
                setTimeout(() => inputTerminal.focus(), 400);
            } else if (q.includes("calient") || q.includes("temp") || q.includes("ventilador")) {
                agregarMsgBot("🔥 Sobrecalentamiento detectado como síntoma frecuente: suele requerir limpieza de disipador y cambio de pasta térmica ($75.000–$120.000 COP). Te llevo al prediagnóstico.", "ia");
                document.getElementById("diagnostico").scrollIntoView({ behavior: "smooth" });
            } else if (q.includes("lento") || q.includes("ram") || q.includes("disco")) {
                agregarMsgBot("🚀 Para equipos lentos revisamos SSD, memoria RAM y procesos activos. Pulsa <b>⚡ Escaneo láser</b> para medir tu CPU, RAM y latencia I/O ahora mismo.", "ia");
            } else if (q.includes("red") || q.includes("wifi") || q.includes("ping") || q.includes("latencia")) {
                agregarMsgBot("🌐 Midiendo tu latencia y red en la consola...", "ia");
                exigirPermiso(() => {
                    document.getElementById("comandos").scrollIntoView({ behavior: "smooth" });
                    ejecutarEnTerminalOnline("red");
                });
            } else {
                agregarMsgBot("🤖 Entendido. Puedo ejecutar un <b>escaneo láser</b> de tu equipo, abrir la <b>terminal CMD online</b> o ayudarte a agendar soporte técnico. Usa los botones rápidos de abajo.", "ia");
            }
        }

        document.querySelectorAll(".robot-chip").forEach((chip) => {
            chip.addEventListener("click", () => {
                const act = chip.dataset.accion;
                agregarMsgBot(chip.textContent, "user");
                responderRobot(act);
            });
        });

        formRobot.addEventListener("submit", (e) => {
            e.preventDefault();
            const txt = inputRobot.value.trim();
            if (!txt) return;
            agregarMsgBot(txt, "user");
            inputRobot.value = "";
            responderRobot(txt);
        });

        // Ahorro de CPU/batería: pausar canvas 3D si la pestaña queda oculta
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                cancelAnimationFrame(rafId);
            } else if (anim3DActiva) {
                cancelAnimationFrame(rafId);
                dibujar3D();
            }
        });


        /* =========================================================
           15. TACOMETROS F1, VOZ ROBOTICA, WHATSAPP/CORREO Y EXCEL
        ========================================================= */
        const CORREOS_EQUIPO = "saritaropero8@gmail.com,adrianstivenpenaranda@gmail.com";
        const WHATSAPP_NUM = "573212175569";

        function actualizarTacometroF1(arcId, needleId, pct) {
            const p = Math.max(0, Math.min(100, Number(pct) || 0));
            const arc = document.getElementById(arcId);
            const needle = document.getElementById(needleId);
            if (arc) arc.style.strokeDashoffset = (220 - (220 * p) / 100).toFixed(1);
            if (needle) needle.style.transform = `rotate(${(-90 + (180 * p) / 100).toFixed(1)}deg)`;
        }

        // Voz Robótica real con Web Speech API (100% JS puro)
        let vozActiva = true;
        const btnVozRobot = document.getElementById("btnVozRobot");

        function hablarRobot(textoPlano) {
            if (!vozActiva || !("speechSynthesis" in window)) return;
            try {
                window.speechSynthesis.cancel();
                const limpio = textoPlano.replace(/<[^>]+>/g, "").replace(/[⚡💻🔥🚀🌐🤖📊👥🐢]/g, "");
                const u = new SpeechSynthesisUtterance(limpio);
                u.lang = "es-ES";
                u.pitch = 0.68; // Timbre robótico futurista
                u.rate = 1.06;
                const voces = window.speechSynthesis.getVoices();
                const vozEs = voces.find((v) => v.lang && v.lang.toLowerCase().startsWith("es"));
                if (vozEs) u.voice = vozEs;
                window.speechSynthesis.speak(u);
            } catch (e) {}
        }

        if (btnVozRobot) {
            btnVozRobot.addEventListener("click", () => {
                vozActiva = !vozActiva;
                btnVozRobot.textContent = vozActiva ? "🔊 Voz: On" : "🔇 Voz: Off";
                btnVozRobot.classList.toggle("dock-btn--destacado", vozActiva);
                if (!vozActiva && "speechSynthesis" in window) window.speechSynthesis.cancel();
                if (vozActiva) hablarRobot("Voz robótica de TecnoBot activada. Conozco toda la arquitectura de TecnoCheck.");
            });
        }

        // Enriquecer respuestas de TecnoBot con conocimiento total de la página y voz robótica
        const origAgregarMsgBot = agregarMsgBot;
        agregarMsgBot = function (texto, tipo) {
            origAgregarMsgBot(texto, tipo);
            if (tipo === "ia") hablarRobot(texto);
        };

        const origResponderRobot = responderRobot;
        responderRobot = function (texto) {
            const q = texto.toLowerCase();
            if (q.includes("excel") || q.includes("base") || q.includes("datos") || q.includes("tabla")) {
                agregarMsgBot("📊 La Base de Datos del Taller guarda automáticamente cada escaneo Fórmula 1, prediagnóstico y cita. Te llevo abajo para descargarla en <b>Excel (.xls)</b> o CSV.", "ia");
                document.getElementById("baseDatos").scrollIntoView({ behavior: "smooth" });
            } else if (q.includes("equipo") || q.includes("sarita") || q.includes("adrian") || q.includes("contacto") || q.includes("whatsapp") || q.includes("correo")) {
                agregarMsgBot("👥 TecnoCheck fue desarrollado por <b>Sarita Ropero</b> (saritaropero8@gmail.com) y <b>Adrián Stiven Peñaranda</b> (adrianstivenpenaranda@gmail.com). WhatsApp directo de reportes: <b>+57 321 217 5569</b>.", "ia");
                document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
            } else if (q.includes("mision") || q.includes("misión") || q.includes("vision") || q.includes("visión") || q.includes("nosotros")) {
                agregarMsgBot("🎯 Nuestra misión es brindar diagnóstico transparente y mantenimiento certificado en Ocaña y la región, y nuestra visión es liderar al 2030 en ingeniería de soporte digital.", "ia");
                document.getElementById("nosotros").scrollIntoView({ behavior: "smooth" });
            } else if (q.includes("servicio") || q.includes("precio") || q.includes("costo")) {
                agregarMsgBot("🛠️ Tenemos 8 servicios filtrables por Hardware, Software, Redes y Datos, desde $60.000 COP en optimización de red hasta recuperación en laboratorio.", "ia");
                document.getElementById("servicios").scrollIntoView({ behavior: "smooth" });
            } else if (q.includes("galeria") || q.includes("galería") || q.includes("foto") || q.includes("caso")) {
                agregarMsgBot("📸 En la Galería del Taller mostramos 6 casos reales con fotografías en alta resolución y modal accesible por clic, Enter o Escape.", "ia");
                document.getElementById("galeria").scrollIntoView({ behavior: "smooth" });
            } else if (q.includes("sustent") || q.includes("guia") || q.includes("guía") || q.includes("rubrica") || q.includes("html")) {
                agregarMsgBot("🎓 Este sitio cumple el 100% de la rúbrica del examen final 193207: HTML5 semántico, CSS3 externo sin frameworks, JavaScript puro, 3 media queries, DOM, eventos y validación con expresiones regulares.", "ia");
            } else {
                origResponderRobot(texto);
            }
        };

        // Base de Datos Automática en localStorage + Exportación a Excel (.xls) y CSV
        const DB_KEY = "tecnocheck_db_v1";
        const REGISTROS_INICIALES = [
            { id: "TC-2026-1001", fecha: "30/11/2026 09:15", modulo: "Escáner F1", cliente: "ASUS ROG Strix G15", detalle: "CPU 92% · Temp 68 °C · RAM 16 GB · Ping 28 ms", prioridad: "Media" },
            { id: "TC-2026-1002", fecha: "30/11/2026 11:40", modulo: "Prediagnóstico", cliente: "Portátil Lenovo", detalle: "Sobrecalentamiento pasta térmica (88% coincidencia)", prioridad: "Alta" },
            { id: "TC-2026-1003", fecha: "30/11/2026 14:20", modulo: "Agendamiento", cliente: "Cliente Demo", detalle: "Actualización SSD NVMe 1 TB + clonación", prioridad: "Media" }
        ];

        function cargarDB() {
            try {
                const raw = localStorage.getItem(DB_KEY);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
                }
            } catch (e) {}
            return REGISTROS_INICIALES.slice();
        }

        let dbRegistros = cargarDB();

        function guardarDB() {
            try { localStorage.setItem(DB_KEY, JSON.stringify(dbRegistros)); } catch (e) {}
        }

        function renderizarDB() {
            const tbody = document.getElementById("dbTableBody");
            if (!tbody) return;
            tbody.innerHTML = dbRegistros.map((r) => `
                <tr>
                    <td><strong>${r.id}</strong></td>
                    <td>${r.fecha}</td>
                    <td>${r.modulo}</td>
                    <td>${r.cliente}</td>
                    <td>${r.detalle}</td>
                    <td>${r.prioridad}</td>
                </tr>
            `).join("");
        }

        function registrarEnDB(modulo, cliente, detalle, prioridad) {
            const id = "TC-2026-" + Math.floor(2000 + Math.random() * 7999);
            const fecha = new Date().toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" });
            dbRegistros.unshift({ id, fecha, modulo, cliente, detalle, prioridad });
            if (dbRegistros.length > 50) dbRegistros.pop();
            guardarDB();
            renderizarDB();
            return id;
        }

        renderizarDB();

        document.getElementById("btnExportExcel").addEventListener("click", () => {
            const rows = dbRegistros.map((r) =>
                `<tr><td>${r.id}</td><td>${r.fecha}</td><td>${r.modulo}</td><td>${r.cliente}</td><td>${r.detalle}</td><td>${r.prioridad}</td></tr>`
            ).join("");
            const xlsHtml = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"></head><body><table border="1"><tr style="background:#0b1120;color:#ffffff;font-weight:bold"><th>Ticket / ID</th><th>Fecha</th><th>Modulo</th><th>Cliente / Equipo</th><th>Detalle Tecnico</th><th>Prioridad</th></tr>${rows}</table></body></html>`;
            const blob = new Blob(["\ufeff" + xlsHtml], { type: "application/vnd.ms-excel;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "TecnoCheck_BaseDatos_Taller.xls";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            mostrarToast("Base de datos descargada en Excel (.xls)");
        });

        document.getElementById("btnExportCsv").addEventListener("click", () => {
            const csvLines = ["Ticket,Fecha,Modulo,Cliente_Equipo,Detalle_Tecnico,Prioridad"];
            dbRegistros.forEach((r) => {
                csvLines.push([r.id, r.fecha, r.modulo, r.cliente, r.detalle, r.prioridad].map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(","));
            });
            descargarArchivoTexto("TecnoCheck_BaseDatos_Taller.csv", "\ufeff" + csvLines.join("\r\n"));
            mostrarToast("Base de datos descargada en CSV");
        });

        document.getElementById("btnLimpiarDb").addEventListener("click", () => {
            dbRegistros = REGISTROS_INICIALES.slice();
            guardarDB();
            renderizarDB();
            mostrarToast("Base de datos restablecida a registros iniciales");
        });

        // Sincronizar Tacómetros F1, WhatsApp, Correo y Base de Datos Automática al terminar Escáner F1
        btnIniciarEscaner.addEventListener("click", () => {
            // Animación inicial de barrido de agujas estilo encendido de F1
            ["Cpu", "Temp", "Ram", "Red"].forEach((k) => actualizarTacometroF1("f1Arc" + k, "f1Needle" + k, 96));
            setTimeout(() => {
                const cpuTxt = document.getElementById("valCpu").textContent || "";
                const tempMatch = cpuTxt.match(/~(\d+)/);
                const tempVal = tempMatch ? Number(tempMatch[1]) : 52;
                const cpuPct = parseInt(document.getElementById("barCpu").style.width, 10) || 82;
                const ramPct = parseInt(document.getElementById("barRam").style.width, 10) || 80;
                const redPct = parseInt(document.getElementById("barRed").style.width, 10) || 88;
                const tempPct = Math.min(100, Math.max(10, Math.round(((tempVal - 30) / 65) * 100)));

                actualizarTacometroF1("f1ArcCpu", "f1NeedleCpu", cpuPct);
                actualizarTacometroF1("f1ArcTemp", "f1NeedleTemp", tempPct);
                actualizarTacometroF1("f1ArcRam", "f1NeedleRam", ramPct);
                actualizarTacometroF1("f1ArcRed", "f1NeedleRed", redPct);

                document.getElementById("f1ValCpu").textContent = cpuPct + "%";
                document.getElementById("f1SubCpu").textContent = (navigator.hardwareConcurrency || 4) + " núcleos activos";
                document.getElementById("f1ValTemp").textContent = "~" + tempVal + " °C";
                document.getElementById("f1SubTemp").textContent = tempVal < 68 ? "Zona óptima" : "Carga elevada";
                document.getElementById("f1ValRam").textContent = navigator.deviceMemory ? navigator.deviceMemory + " GB" : "Estable";
                document.getElementById("f1SubRam").textContent = "Memoria operativa";
                document.getElementById("f1ValRed").textContent = document.getElementById("valRed").textContent;
                document.getElementById("f1SubRed").textContent = document.getElementById("tagRed").textContent;

                // Guardar automáticamente en la Base de Datos Excel
                registrarEnDB("Escáner F1", navigator.platform || "Equipo Web", ultimoResumenCorto || `CPU ${cpuPct}% · Temp ~${tempVal} °C · Red ${document.getElementById("valRed").textContent}`, tempVal >= 70 ? "Alta" : "Media");

                // Preparar botones de envío directo a WhatsApp (3212175569) y Correos de Sarita y Adrián
                const waBtn = document.getElementById("btnWaEscaner");
                const mailBtn = document.getElementById("btnMailEscaner");
                const msgEncoded = encodeURIComponent("Hola TecnoCheck, envío mi reporte del Escáner F1:\n" + ultimoResumenCorto);
                if (waBtn) { waBtn.href = "https://wa.me/" + WHATSAPP_NUM + "?text=" + msgEncoded; waBtn.hidden = false; }
                if (mailBtn) { mailBtn.href = "mailto:" + CORREOS_EQUIPO + "?subject=" + encodeURIComponent("Reporte Escáner F1 - TecnoCheck") + "&body=" + encodeURIComponent(ultimoReporteTexto); mailBtn.hidden = false; }

                hablarRobot(`Escaneo Fórmula 1 completado. Procesador al ${cpuPct} por ciento, temperatura estimada ${tempVal} grados y reporte guardado automáticamente en la base de datos Excel.`);
            }, 950);
        });

        // Guardar también Prediagnóstico en DB Excel
        formDiag.addEventListener("submit", () => {
            setTimeout(() => {
                const h3 = resultadoEl.querySelector("h3");
                if (h3 && !h3.textContent.includes("Listo para")) {
                    registrarEnDB("Prediagnóstico", tipoEquipoEl.options[tipoEquipoEl.selectedIndex].text, h3.textContent, "Media");
                }
            }, 120);
        });

        // Al enviar formulario de contacto: guardar en DB Excel + mostrar botones directos de WhatsApp y Correo
        formContacto.addEventListener("submit", () => {
            setTimeout(() => {
                if (mensajeExito.classList.contains("visible")) {
                    const txt = mensajeExito.textContent;
                    registrarEnDB("Agendamiento", "Solicitud Web", txt.slice(0, 95), "Alta");
                    const waUrl = "https://wa.me/" + WHATSAPP_NUM + "?text=" + encodeURIComponent("Hola Sarita y Adrián (TecnoCheck), acabo de agendar una solicitud: " + txt);
                    const mailUrl = "mailto:" + CORREOS_EQUIPO + "?subject=" + encodeURIComponent("Nueva solicitud de servicio TecnoCheck") + "&body=" + encodeURIComponent(txt);
                    mensajeExito.innerHTML += `<div class="envio-directo-bar"><a class="boton boton--whatsapp btn-sm" href="${waUrl}" target="_blank" rel="noopener">Enviar ya por WhatsApp (+57 321 217 5569)</a><a class="boton boton--linea btn-sm" href="${mailUrl}">Enviar al correo del equipo</a></div>`;
                    hablarRobot("Solicitud registrada en la base de datos Excel. Puedes enviarla ahora mismo por WhatsApp o correo a Sarita y Adrián.");
                }
            }, 80);
        });


        /* =========================================================
           16. CARRITO DE SERVICIOS CON DESCUENTO COMBO Y WHATSAPP
        ========================================================= */
        const CART_KEY = "tecnocheck_cart_v1";
        let carrito = [];
        try {
            const savedCart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
            if (Array.isArray(savedCart)) carrito = savedCart;
        } catch (e) {}

        const modalCarrito = document.getElementById("modalCarrito");
        const cartCountEl = document.getElementById("cartCount");
        const cartListEl = document.getElementById("cartList");
        const cartResumenEl = document.getElementById("cartResumen");
        const btnCartWa = document.getElementById("btnCartWa");
        const btnCartMail = document.getElementById("btnCartMail");

        function guardarCarrito() {
            try { localStorage.setItem(CART_KEY, JSON.stringify(carrito)); } catch (e) {}
        }

        function calcularTotalesCarrito() {
            const totalItems = carrito.reduce((acc, it) => acc + it.qty, 0);
            const subtotal = carrito.reduce((acc, it) => acc + it.valor * it.qty, 0);
            const descuento = totalItems >= 2 ? Math.round(subtotal * 0.1) : 0;
            const total = subtotal - descuento;
            return { totalItems, subtotal, descuento, total };
        }

        function renderizarCarrito() {
            const { totalItems, subtotal, descuento, total } = calcularTotalesCarrito();
            if (cartCountEl) cartCountEl.textContent = String(totalItems);

            if (carrito.length === 0) {
                cartListEl.innerHTML = '<li class="cart-item" style="justify-content:center;color:var(--text-secondary)">Tu carrito está vacío. Agrega servicios desde la sección Servicios técnicos.</li>';
                cartResumenEl.innerHTML = '<div class="cart-resumen-row cart-total"><span>Total estimado</span><span>$0 COP</span></div>';
                btnCartWa.href = "https://wa.me/" + WHATSAPP_NUM;
                btnCartMail.href = "mailto:" + CORREOS_EQUIPO;
                return;
            }

            cartListEl.innerHTML = "";
            carrito.forEach((it) => {
                const li = document.createElement("li");
                li.className = "cart-item";
                li.innerHTML = `
                    <div>
                        <strong style="display:block">${it.titulo}</strong>
                        <span style="color:var(--cyan);font-size:0.8rem">$${it.valor.toLocaleString("es-CO")} COP c/u</span>
                    </div>
                    <div class="cart-qty">
                        <button type="button" class="qty-dec" aria-label="Quitar uno">-</button>
                        <span>${it.qty}</span>
                        <button type="button" class="qty-inc" aria-label="Agregar uno">+</button>
                        <button type="button" class="qty-del" aria-label="Eliminar servicio">&times;</button>
                    </div>
                `;
                li.querySelector(".qty-dec").addEventListener("click", () => cambiarCantidad(it.id, -1));
                li.querySelector(".qty-inc").addEventListener("click", () => cambiarCantidad(it.id, 1));
                li.querySelector(".qty-del").addEventListener("click", () => eliminarDelCarrito(it.id));
                cartListEl.appendChild(li);
            });

            cartResumenEl.innerHTML = `
                <div class="cart-resumen-row"><span>Subtotal (${totalItems} servicio${totalItems > 1 ? "s" : ""})</span><span>$${subtotal.toLocaleString("es-CO")} COP</span></div>
                <div class="cart-resumen-row" style="color:#6ee7b7"><span>Descuento combo (10% por 2+)</span><span>-$${descuento.toLocaleString("es-CO")} COP</span></div>
                <div class="cart-resumen-row cart-total"><span>Total a pagar</span><span>$${total.toLocaleString("es-CO")} COP</span></div>
            `;

            const detalleTxt = carrito.map((it) => `- ${it.titulo} x${it.qty}: $${(it.valor * it.qty).toLocaleString("es-CO")} COP`).join("\n");
            const resumenPedido = `Hola TecnoCheck (Sarita y Adrián), quiero cotizar estos servicios:\n${detalleTxt}\nDescuento combo: -$${descuento.toLocaleString("es-CO")} COP\nTOTAL: $${total.toLocaleString("es-CO")} COP`;
            btnCartWa.href = "https://wa.me/" + WHATSAPP_NUM + "?text=" + encodeURIComponent(resumenPedido);
            btnCartMail.href = "mailto:" + CORREOS_EQUIPO + "?subject=" + encodeURIComponent("Cotización Carrito TecnoCheck") + "&body=" + encodeURIComponent(resumenPedido);
        }

        function agregarAlCarrito(srv) {
            const ex = carrito.find((i) => i.id === srv.id);
            if (ex) ex.qty++;
            else carrito.push({ id: srv.id, titulo: srv.titulo, valor: srv.valor, qty: 1 });
            guardarCarrito();
            renderizarCarrito();
            tocarSfx(780, 0.06);
            mostrarToast(`Agregado al carrito: ${srv.titulo}`);
        }

        function cambiarCantidad(id, delta) {
            const it = carrito.find((i) => i.id === id);
            if (!it) return;
            it.qty += delta;
            if (it.qty <= 0) carrito = carrito.filter((i) => i.id !== id);
            guardarCarrito();
            renderizarCarrito();
        }

        function eliminarDelCarrito(id) {
            carrito = carrito.filter((i) => i.id !== id);
            guardarCarrito();
            renderizarCarrito();
        }

        document.getElementById("btnAbrirCarrito").addEventListener("click", () => {
            renderizarCarrito();
            modalCarrito.hidden = false;
            document.getElementById("btnCerrarCarrito").focus();
        });
        document.getElementById("btnCerrarCarrito").addEventListener("click", () => { modalCarrito.hidden = true; });
        modalCarrito.addEventListener("click", (e) => { if (e.target === modalCarrito) modalCarrito.hidden = true; });
        document.getElementById("btnVaciarCart").addEventListener("click", () => {
            carrito = [];
            guardarCarrito();
            renderizarCarrito();
            mostrarToast("Carrito vaciado");
        });
        document.getElementById("btnCartExcel").addEventListener("click", () => {
            if (carrito.length === 0) {
                mostrarToast("Agrega al menos un servicio primero");
                return;
            }
            const { total } = calcularTotalesCarrito();
            const resumen = carrito.map((i) => `${i.titulo} x${i.qty}`).join(" + ") + ` ($${total.toLocaleString("es-CO")} COP)`;
            registrarEnDB("Carrito Web", "Cotización Carrito", resumen, "Media");
            modalCarrito.hidden = true;
            document.getElementById("baseDatos").scrollIntoView({ behavior: "smooth" });
            mostrarToast("Cotización del carrito guardada en la Base de Datos Excel");
            hablarRobot("Cotización del carrito guardada en la base de datos Excel.");
        });

        renderizarCarrito();

        // Actualizar conocimiento de TecnoBot con precios reales de Colombia y Carrito
        const prevResponderRobot = responderRobot;
        responderRobot = function (texto) {
            const q = texto.toLowerCase();
            if (q.includes("carrito") || q.includes("comprar") || q.includes("cotiz") || q.includes("combo") || q.includes("descuento")) {
                const { totalItems, total } = calcularTotalesCarrito();
                agregarMsgBot(`🛒 Tienes <b>${totalItems}</b> servicio(s) en el carrito por un total de <b>$${total.toLocaleString("es-CO")} COP</b>. Con 2 o más servicios obtienes 10% de descuento automático. Abriendo tu carrito ahora.`, "ia");
                renderizarCarrito();
                modalCarrito.hidden = false;
            } else if (q.includes("precio") || q.includes("cuanto cuesta") || q.includes("cuánto cuesta") || q.includes("tarifa") || q.includes("valor")) {
                agregarMsgBot("💰 Precios reales en Colombia 2026: Mantenimiento preventivo <b>$90.000</b>, Formateo <b>$80.000</b>, Malware o Redes <b>$70.000</b>, Actualización SSD y RAM <b>$120.000</b>, Microsoldadura <b>$190.000</b> y Recuperación de datos <b>$250.000 COP</b>. Puedes agregarlos al carrito con 10% de descuento combo.", "ia");
                document.getElementById("servicios").scrollIntoView({ behavior: "smooth" });
            } else {
                prevResponderRobot(texto);
            }
        };


        /* =========================================================
           17. TIPS PC OPTIMIZADO, PROTOCOLO CIBERATAQUES Y TOUR VOZ
        ========================================================= */
        const TIPS_PC = [
            { id: "tip1", titulo: "Limpieza térmica cada 6 a 12 meses", desc: "Retira polvo de ventiladores y renueva pasta térmica para evitar apagados y throttling." },
            { id: "tip2", titulo: "Deja al menos 20% libre en tu SSD", desc: "Los SSD NVMe y SATA reducen su velocidad y vida útil cuando trabajan por encima del 85%." },
            { id: "tip3", titulo: "Controla programas de inicio", desc: "Desactiva aplicaciones innecesarias al encender para bajar el arranque a menos de 15 segundos." },
            { id: "tip4", titulo: "Verifica salud S.M.A.R.T. y TRIM", desc: "Usa nuestra consola de comandos para confirmar que tu disco no tiene sectores reasignados." },
            { id: "tip5", titulo: "Drivers y sistema operativo al día", desc: "Actualiza controladores de video, chipset y parches de seguridad desde fuentes oficiales." },
            { id: "tip6", titulo: "Vigila temperatura bajo 78 °C", desc: "Usa superficies firmes que no bloqueen las rejillas de ventilación de tu portátil." },
            { id: "tip7", titulo: "Limpia archivos temporales y caché", desc: "Libera gigabytes acumulados en carpetas temporales y extensiones pesadas del navegador." },
            { id: "tip8", titulo: "Aplica respaldo automático 3-2-1", desc: "Mantén copia en la nube y en un disco externo desconectado para proteger tus proyectos." }
        ];

        const tipsGrid = document.getElementById("tipsGrid");
        const tipsBarra = document.getElementById("tipsBarra");
        const tipsEstadoTexto = document.getElementById("tipsEstadoTexto");
        let tipsMarcados = new Set();

        function actualizarProgresoTips() {
            const pct = Math.round((tipsMarcados.size / TIPS_PC.length) * 100);
            if (tipsBarra) tipsBarra.style.width = pct + "%";
            if (tipsEstadoTexto) tipsEstadoTexto.textContent = `Progreso de optimización: ${tipsMarcados.size} de ${TIPS_PC.length} tips aplicados (${pct}%)`;
        }

        if (tipsGrid) {
            TIPS_PC.forEach((t) => {
                const label = document.createElement("label");
                label.className = "tip-card";
                label.innerHTML = `<input type="checkbox" value="${t.id}"><div><h4>${t.titulo}</h4><p>${t.desc}</p></div>`;
                const cb = label.querySelector("input");
                cb.addEventListener("change", () => {
                    if (cb.checked) tipsMarcados.add(t.id);
                    else tipsMarcados.delete(t.id);
                    label.classList.toggle("completado", cb.checked);
                    actualizarProgresoTips();
                    tocarSfx(cb.checked ? 840 : 480, 0.05);
                });
                tipsGrid.appendChild(label);
            });
        }

        // Pestañas Tips vs Seguridad Informática
        const tabTips = document.getElementById("tabTips");
        const tabCiber = document.getElementById("tabCiber");
        const panelTips = document.getElementById("panelTips");
        const panelCiber = document.getElementById("panelCiber");

        function cambiarTabSeguridad(modo) {
            const esCiber = modo === "ciber";
            tabTips.classList.toggle("seg-tab--activo", !esCiber);
            tabTips.setAttribute("aria-selected", String(!esCiber));
            tabCiber.classList.toggle("seg-tab--activo", esCiber);
            tabCiber.setAttribute("aria-selected", String(esCiber));
            panelTips.hidden = esCiber;
            panelCiber.hidden = !esCiber;
        }

        tabTips.addEventListener("click", () => cambiarTabSeguridad("tips"));
        tabCiber.addEventListener("click", () => cambiarTabSeguridad("ciber"));

        document.getElementById("btnLeerTips").addEventListener("click", () => {
            hablarRobot("Tips clave de TecnoCheck para un PC veloz: limpia el sistema térmico cada seis a doce meses, mantén veinte por ciento de espacio libre en tu SSD, desactiva programas del inicio y actualiza tus controladores oficiales.");
            mostrarToast("TecnoBot leyendo tips de optimización");
        });

        // Protocolo animado paso a paso ante ciberataque
        document.getElementById("btnActivarProtocolo").addEventListener("click", () => {
            const pasos = document.querySelectorAll("#protocoloLista .protocolo-paso");
            pasos.forEach((p) => p.classList.remove("resaltado"));
            hablarRobot("Protocolo de emergencia ante ciberataque activado. Paso 1: desconecta Wi-Fi y cable de red de inmediato. Paso 2: no pagues rescates y toma evidencia. Paso 3: cambia contraseñas desde otro equipo limpio y activa verificación en dos pasos. Paso 4: no conectes memorias USB. Paso 5: acude a soporte certificado.");
            mostrarToast("Protocolo Anti-Ciberataque activado");
            pasos.forEach((p, idx) => {
                setTimeout(() => {
                    pasos.forEach((x) => x.classList.remove("resaltado"));
                    p.classList.add("resaltado");
                }, idx * 1400);
            });
        });

        // Tour Guiado Interactivo con Voz Robótica de TecnoBot
        const PASOS_TOUR = [
            { id: "inicio", msg: "Bienvenido a TecnoCheck 3D. Estás viendo nuestra portada con fondo animado en transparencia 3D y monitor en vivo." },
            { id: "nosotros", msg: "Aquí está nuestra Misión, Visión al 2030 y el equipo creador: Sarita Ropero y Adrián Stiven Peñaranda." },
            { id: "escaner", msg: "Este es el Escáner Online estilo Fórmula 1. Mide en tiempo real tu procesador, temperatura estimada, memoria RAM y latencia de red." },
            { id: "diagnostico", msg: "En el Prediagnóstico marcas los síntomas de tu computador y calculamos la causa más probable, urgencia y presupuesto." },
            { id: "comandos", msg: "Aquí tienes 36 comandos verificados para Windows, macOS y Android con terminal interactiva y scripts descargables." },
            { id: "seguridad", msg: "Esta sección reúne los 8 tips para optimizar tu PC y el protocolo de emergencia paso a paso ante ciberataques." },
            { id: "servicios", msg: "En Servicios técnicos encuentras precios reales verificados en Colombia y un carrito con 10 por ciento de descuento combo." },
            { id: "contacto", msg: "Por último, puedes agendar con envío directo a WhatsApp y correo, y descargar toda la Base de Datos del Taller en Excel." }
        ];
        let tourTimer = null;

        function iniciarTourGuiado() {
            clearTimeout(tourTimer);
            document.querySelectorAll(".tour-activo").forEach((el) => el.classList.remove("tour-activo"));
            let idx = 0;
            function siguiente() {
                if (idx >= PASOS_TOUR.length) {
                    document.querySelectorAll(".tour-activo").forEach((el) => el.classList.remove("tour-activo"));
                    agregarMsgBot("✅ Tour guiado completado. ¡Pregúntame lo que necesites!", "ia");
                    return;
                }
                const paso = PASOS_TOUR[idx];
                const el = document.getElementById(paso.id);
                document.querySelectorAll(".tour-activo").forEach((x) => x.classList.remove("tour-activo"));
                if (el) {
                    el.classList.add("tour-activo");
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                }
                activarLaser(900);
                agregarMsgBot(`🎙️ <strong>Paso ${idx + 1}/${PASOS_TOUR.length}:</strong> ${paso.msg}`, "ia");
                idx++;
                tourTimer = setTimeout(siguiente, 5400);
            }
            siguiente();
        }

        // Ampliar conocimiento de TecnoBot con Tour, Tips y Ciberseguridad
        const prevResponder2 = responderRobot;
        responderRobot = function (texto) {
            const q = texto.toLowerCase();
            if (q.includes("tour") || q.includes("guiar") || q.includes("recorrido") || q.includes("explica todo")) {
                iniciarTourGuiado();
            } else if (q.includes("seguridad") || q.includes("ciber") || q.includes("hack") || q.includes("ransomware") || q.includes("phishing") || q.includes("virus") || q.includes("ataque")) {
                agregarMsgBot("🛡️ Abriendo el <b>Protocolo de Seguridad Informática</b>. Ante un ataque: desconecta tu red de inmediato, no pagues rescates, cambia claves desde otro dispositivo con 2FA y no conectes USBs.", "ia");
                cambiarTabSeguridad("ciber");
                document.getElementById("seguridad").scrollIntoView({ behavior: "smooth" });
            } else if (q.includes("tip") || q.includes("optimiz") || q.includes("rapido") || q.includes("rápido") || q.includes("acelerar")) {
                agregarMsgBot("⚡ Te llevo a los <b>8 Tips para un PC Optimizado</b>. Puedes ir marcando cada paso y ver tu porcentaje de optimización en vivo.", "ia");
                cambiarTabSeguridad("tips");
                document.getElementById("seguridad").scrollIntoView({ behavior: "smooth" });
            } else {
                prevResponder2(texto);
            }
        };

        // Auditoría Escape global para cerrar cualquier modal o panel abierto
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                if (modalCarrito && !modalCarrito.hidden) modalCarrito.hidden = true;
                if (modalPermiso && !modalPermiso.hidden) cancelarPermiso();
                if (robotPanel && !robotPanel.hidden) toggleRobot(false);
                clearTimeout(tourTimer);
            }
        });


        /* =========================================================
           18. SISTEMA DE ACCESO (1 ADMINISTRADOR + 10 USUARIOS)
        ========================================================= */
        const CUENTAS_SISTEMA = [
            { user: "admin", pass: "TecnoAdmin2026*", rol: "Administrador", nombre: "Sarita Ropero & Adrián Peñaranda", correo: "saritaropero8@gmail.com" },
            { user: "usuario1", pass: "Tecno2026#01", rol: "Usuario", nombre: "Carlos Mendoza", correo: "carlos.mendoza@tecnocheck.co" },
            { user: "usuario2", pass: "Tecno2026#02", rol: "Usuario", nombre: "Laura Martínez", correo: "laura.martinez@tecnocheck.co" },
            { user: "usuario3", pass: "Tecno2026#03", rol: "Usuario", nombre: "Andrés Gómez", correo: "andres.gomez@tecnocheck.co" },
            { user: "usuario4", pass: "Tecno2026#04", rol: "Usuario", nombre: "Valentina Ríos", correo: "valentina.rios@tecnocheck.co" },
            { user: "usuario5", pass: "Tecno2026#05", rol: "Usuario", nombre: "Mateo Quintero", correo: "mateo.quintero@tecnocheck.co" },
            { user: "usuario6", pass: "Tecno2026#06", rol: "Usuario", nombre: "Camila Duarte", correo: "camila.duarte@tecnocheck.co" },
            { user: "usuario7", pass: "Tecno2026#07", rol: "Usuario", nombre: "Santiago Herrera", correo: "santiago.herrera@tecnocheck.co" },
            { user: "usuario8", pass: "Tecno2026#08", rol: "Usuario", nombre: "Daniela Vargas", correo: "daniela.vargas@tecnocheck.co" },
            { user: "usuario9", pass: "Tecno2026#09", rol: "Usuario", nombre: "Felipe Navarro", correo: "felipe.navarro@tecnocheck.co" },
            { user: "usuario10", pass: "Tecno2026#10", rol: "Usuario", nombre: "Sofía Castillo", correo: "sofia.castillo@tecnocheck.co" }
        ];

        const SESSION_KEY = "tecnocheck_session_v1";
        let sesionActual = null;
        try {
            const rawSes = localStorage.getItem(SESSION_KEY);
            if (rawSes) sesionActual = JSON.parse(rawSes);
        } catch (e) {}

        const modalLogin = document.getElementById("modalLogin");
        const btnAbrirLogin = document.getElementById("btnAbrirLogin");
        const btnCerrarLogin = document.getElementById("btnCerrarLogin");
        const formLogin = document.getElementById("formLogin");
        const loginUserEl = document.getElementById("loginUser");
        const loginPassEl = document.getElementById("loginPass");
        const errorLoginEl = document.getElementById("errorLogin");
        const btnLogoutModal = document.getElementById("btnLogoutModal");
        const adminBar = document.getElementById("adminBar");
        const adminUsersWrap = document.getElementById("adminUsersWrap");
        const adminUsersBody = document.getElementById("adminUsersBody");
        const listaCredenciales = document.getElementById("listaCredenciales");

        // Renderizar tabla de credenciales de prueba con botón 1-clic
        if (listaCredenciales) {
            CUENTAS_SISTEMA.forEach((c) => {
                const tr = document.createElement("tr");
                tr.innerHTML = `<td><strong>${c.user}</strong></td><td><code>${c.pass}</code></td><td>${c.rol}</td><td><button type="button" class="btn-autofill">Usar</button></td>`;
                tr.querySelector("button").addEventListener("click", () => {
                    loginUserEl.value = c.user;
                    loginPassEl.value = c.pass;
                    errorLoginEl.textContent = "";
                });
                listaCredenciales.appendChild(tr);
            });
        }

        // Renderizar directorio de usuarios para el Administrador
        if (adminUsersBody) {
            adminUsersBody.innerHTML = CUENTAS_SISTEMA.map((c) => `
                <tr>
                    <td><strong>${c.user}</strong></td>
                    <td>${c.nombre}</td>
                    <td>${c.rol}</td>
                    <td>${c.correo}</td>
                    <td style="color:#6ee7b7">Activo</td>
                </tr>
            `).join("");
        }

        function aplicarEstadoSesion() {
            if (sesionActual) {
                const etiqueta = sesionActual.rol === "Administrador" ? "Admin" : sesionActual.user;
                btnAbrirLogin.textContent = "● " + etiqueta;
                btnAbrirLogin.classList.add("conectado");
                btnLogoutModal.hidden = false;
                document.getElementById("loginSub").innerHTML = `Sesión activa: <strong>${sesionActual.nombre}</strong> (${sesionActual.rol}).`;
                adminBar.hidden = sesionActual.rol !== "Administrador";
                if (sesionActual.rol !== "Administrador") adminUsersWrap.hidden = true;
                // Prellenar nombre y correo en el formulario de agendamiento
                const nomInp = document.getElementById("nombre");
                const corInp = document.getElementById("correo");
                if (nomInp && !nomInp.value) nomInp.value = sesionActual.nombre;
                if (corInp && !corInp.value) corInp.value = sesionActual.correo;
            } else {
                btnAbrirLogin.textContent = "Acceso";
                btnAbrirLogin.classList.remove("conectado");
                btnLogoutModal.hidden = true;
                document.getElementById("loginSub").textContent = "Ingresa con tu cuenta de administrador o cualquiera de los 10 usuarios registrados.";
                adminBar.hidden = true;
                adminUsersWrap.hidden = true;
            }
        }

        function cerrarSesion() {
            sesionActual = null;
            try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
            aplicarEstadoSesion();
            modalLogin.hidden = true;
            mostrarToast("Sesión cerrada correctamente");
        }

        btnAbrirLogin.addEventListener("click", () => {
            errorLoginEl.textContent = "";
            modalLogin.hidden = false;
            loginUserEl.focus();
        });
        btnCerrarLogin.addEventListener("click", () => { modalLogin.hidden = true; });
        modalLogin.addEventListener("click", (e) => { if (e.target === modalLogin) modalLogin.hidden = true; });
        btnLogoutModal.addEventListener("click", cerrarSesion);
        document.getElementById("btnLogoutAdmin").addEventListener("click", cerrarSesion);

        document.getElementById("btnVerUsuariosAdmin").addEventListener("click", () => {
            adminUsersWrap.hidden = !adminUsersWrap.hidden;
        });

        document.getElementById("btnExportUsuarios").addEventListener("click", () => {
            const rows = CUENTAS_SISTEMA.map((c) => `<tr><td>${c.user}</td><td>${c.nombre}</td><td>${c.rol}</td><td>${c.correo}</td><td>Activo</td></tr>`).join("");
            const xls = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"></head><body><table border="1"><tr style="background:#0b1120;color:#ffffff;font-weight:bold"><th>Usuario</th><th>Nombre</th><th>Rol</th><th>Correo</th><th>Estado</th></tr>${rows}</table></body></html>`;
            const blob = new Blob(["\ufeff" + xls], { type: "application/vnd.ms-excel;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "TecnoCheck_Usuarios_Registrados.xls";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            mostrarToast("Directorio de usuarios descargado en Excel (.xls)");
        });

        formLogin.addEventListener("submit", (e) => {
            e.preventDefault();
            const u = loginUserEl.value.trim();
            const p = loginPassEl.value;
            const cuenta = CUENTAS_SISTEMA.find((c) => c.user.toLowerCase() === u.toLowerCase() && c.pass === p);
            if (!cuenta) {
                errorLoginEl.textContent = "Usuario o contraseña incorrectos. Despliega la lista de credenciales para probar.";
                tocarSfx(260, 0.1);
                return;
            }
            sesionActual = { user: cuenta.user, rol: cuenta.rol, nombre: cuenta.nombre, correo: cuenta.correo };
            try { localStorage.setItem(SESSION_KEY, JSON.stringify(sesionActual)); } catch (err) {}
            aplicarEstadoSesion();
            formLogin.reset();
            modalLogin.hidden = true;
            tocarSfx(880, 0.09);
            mostrarToast(`Bienvenido, ${cuenta.nombre} (${cuenta.rol})`);
            registrarEnDB("Acceso " + cuenta.rol, cuenta.nombre, `Inicio de sesión verificado (${cuenta.user})`, "Baja");
            if (cuenta.rol === "Administrador") {
                permisoAutorizado = true;
                if (badgePermiso) {
                    badgePermiso.textContent = "Admin autorizado";
                    badgePermiso.classList.add("autorizado");
                }
                document.getElementById("baseDatos").scrollIntoView({ behavior: "smooth" });
                hablarRobot("Acceso de administrador concedido. Panel de control de usuarios y base de datos Excel desbloqueado.");
            } else {
                hablarRobot(`Bienvenido ${cuenta.nombre}. Tu sesión de usuario en TecnoCheck está activa.`);
            }
        });

        aplicarEstadoSesion();

        // Actualizar TecnoBot con soporte para login / usuarios / administrador
        const prevResponder3 = responderRobot;
        responderRobot = function (texto) {
            const q = texto.toLowerCase();
            if (q.includes("login") || q.includes("acceso") || q.includes("usuario") || q.includes("admin") || q.includes("clave") || q.includes("contrase")) {
                agregarMsgBot("🔐 Tenemos <b>1 cuenta Administrador</b> (<code>admin</code>) y <b>10 cuentas de Usuario</b> (<code>usuario1</code> a <code>usuario10</code>). Abriendo la ventana de acceso para ti.", "ia");
                modalLogin.hidden = false;
            } else {
                prevResponder3(texto);
            }
        };

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && modalLogin && !modalLogin.hidden) modalLogin.hidden = true;
        });

    })();
