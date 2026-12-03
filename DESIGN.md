# DESIGN.md — Warm Brutalist / Android Editorial

## Mundo

Brutalismo cálido y editorial: papel, tinta y un solo acento naranja. La página se siente impresa, no como un SaaS. La foto real y la mascota Androidify son los dos objetos del mundo; el resto es tipografía, reglas de 1 px y espacio.

## Paleta

| Token | Hex | Uso |
|---|---|---|
| paper | `#F3EEE4` | Fondo principal |
| paper-2 | `#E9E1D3` | Bandas y superficies |
| ink | `#11100E` | Texto, bordes, botones |
| flame | `#FF4D00` | Acento, hover, foco, liquid |
| olive | `#3E5C3A` | Acento secundario, profundidad |
| sand | `#D9D0C2` | Texto secundario, líneas suaves |

Sin azul, sin violeta, sin degradados de texto. El naranja no se usa para párrafos pequeños: solo para bloques, botones grandes, subrayados y acentos.

## Tipografía

- **Archivo Black** — titulares, wordmark, números de sección. Mayúsculas, tracking cerrado, line-height 0.85.
- **Instrument Serif Italic** — una frase editorial por sección, no párrafos completos.
- **Public Sans** — cuerpo y UI.
- **IBM Plex Mono** — etiquetas, metadatos, índices, botones pequeños.

Escala: hero `clamp(4.2rem, 12vw, 10.5rem)`, secciones `clamp(2.6rem, 6vw, 5.5rem)`, cuerpo 17–19 px, labels 11–12 px.

## Grilla y bordes

- Ancho máximo 1440 px, 12 columnas, gutter 24 px, márgenes 24/48 px.
- Bordes de 1 px en ink; radios 0–2 px. Sin sombras difusas.
- Líneas horizontales de sección; números y labels alineados al borde.
- Cada sección ocupa al menos una pantalla en desktop; el hero ocupa la primera completa.

## Secciones

1. **Header** fijo, papel sólido, borde inferior. Wordmark ZYRDEV, índice 01–04, estado disponible.
2. **Hero** a dos columnas: tipografía enorme a la izquierda; marco líquido con la foto real a la derecha. Un bloque naranja desplazado y una etiqueta vertical.
3. **Ticker** de stack en mono, borde arriba/abajo.
4. **Trabajo** (01): cuatro filas tipográficas; al abrir, panel con rol, stack, descripción, bullets y enlaces.
5. **Trayectoria** (02): experiencia y educación en dos columnas tipo índice, con años en mono.
6. **Sobre mí** (03): declaración serif, relato café → sistemas → servidor, skills en seis bloques, Androidify como sello.
7. **Contacto** (04): titular enorme, correo como enlace principal, LinkedIn/GitHub, ubicación y disponibilidad.
8. **Footer**: créditos, año, volver arriba.

## Movimiento

- **Entrada del hero:** impresión tipográfica en una sola secuencia: las líneas suben tras una máscara y el bloque naranja se imprime detrás de “Romero”. La foto conserva el encuadre de la versión 1 y su movimiento vive en el efecto de profundidad, no en un zoom de entrada.
- **Liquid field:** canvas WebGL con ruido de dominio en naranja/oliva detrás de la foto; se pausa fuera de pantalla y con `prefers-reduced-motion`.
- **Profundidad de la foto:** `<img-auto-parallax>` se monta siempre, con `trigger="hover"`, `idle="sway"`, `strength="0.07"` y `src-depth` precompilado. La animación se controla con `data-motion` en `<html>` y un botón de pausa global; no se apaga por la preferencia del sistema. Fallback a `<img>` si no hay WebGPU.
- **Revelado editorial:** títulos, notas, filas de proyectos y columnas usan `animation-timeline: view()` para aparecer pieza por pieza al entrar en pantalla; nunca se oculta una sección completa.
- **Hover de proyecto:** el fondo de la fila se vuelve naranja, el halo sigue el puntero con variables CSS, el índice y el título se desplazan y la flecha se rellena.
- **Expansión de proyecto:** `document.startViewTransition` con `flushSync`; solo el panel se anima con clip-path. La transición raíz se desactiva para evitar texto fantasma.
- **Parallax de scroll:** el bloque naranja de la foto se desplaza con view timeline; el texto de lectura no.
- **Navegación:** barra de progreso de lectura en el borde inferior del header y estado activo por `IntersectionObserver`.
- **Ticker:** bucle de 28 s, se pausa al hover, fuera de pantalla y con reduced motion.
- **Focus:** anillo de 3 px con `flame-ink` sobre papel y naranja sobre tinta, visible, sin quitarlo.

## Prohibiciones

- Glassmorphism, blur decorativo, tarjetas redondeadas, pills, gradientes azules, texto degradado.
- Métricas o clientes inventados; testimonios; “+3 años”; “Ingeniero” antes de graduarse.
- Fade-in de cada sección al hacer scroll; parallax en párrafos; scroll-jacking.
- Más de un canvas WebGL activo; el liquid field se pausa al salir de pantalla.
- Captions debajo de imágenes; créditos van en una línea del footer.

## Accesibilidad

- Contraste mínimo AA; naranja solo con tinta o en bloques grandes.
- Skip link, landmarks, headings en orden, `aria-expanded`/`aria-controls` en proyectos y menú.
- **Control de movimiento:** el movimiento está encendido por defecto; el botón “Pausar movimiento” del footer apaga todas las animaciones (`data-motion="off"`) y las reanuda. La preferencia `prefers-reduced-motion` no apaga la identidad por sí sola; el control visible es la vía de pausa.
- Todos los enlaces y botones con nombre accesible y foco visible.
