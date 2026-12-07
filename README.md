# Análisis Matemático I

Sitio de estudio de Análisis Matemático I. Presenta teoría y ejercicios resueltos con notación matemática completa, renderizada con MathJax.

---

## Stack

| Capa | Tecnología |
|---|---|
| Build | Vite 6 + TypeScript 5 |
| Renderizador LaTeX | MathJax v3 (CDN, `tex-chtml.js`) |
| Parser Markdown | marked 15 (npm) |
| Tipografía | Computer Modern Unicode (CDN `dreampulse/computer-modern-web-font`) |
| Estilos | Vanilla CSS con custom properties |
| Deploy | Vercel free tier (estático) |

---

## Estructura del proyecto

```
index.html                      ← Home: título + índice de las 11 secciones
seccion.html                    ← Página de sección (?id=N&tab=teoria|ejercicios)
vercel.json                     ← Rutas y rewrites para Vercel
public/
└── norma.webp                  ← Favicon del sitio (Vite lo sirve en /norma.webp)
src/
├── main.ts                     ← Lógica del Home (renderIndex)
├── seccion.ts                  ← Orquestador de sección: URL, tabs, MathJax, sidebar
├── data/
│   └── sections.ts             ← Registro de las 11 secciones (id, título, paths)
├── components/
│   ├── theme.ts                ← Toggle light/dark, localStorage, prefers-color-scheme
│   ├── section-loader.ts       ← Pipeline: extractMath → marked → restoreMath → fixPaths → wrapProofs
│   ├── navigation.ts           ← Índice: enlaces, heading activo, scroll del sidebar
│   ├── sidebar.ts              ← Ancho ajustable, colapso y drawer móvil
│   ├── image-parallax.ts       ← Fade-in y parallax sutil en imágenes de contenido
│   └── progress.ts             ← Barra de progreso de lectura (scroll %)
└── styles/
    ├── main.css                ← Reset, custom properties, temas, reduced motion
    ├── typography.css          ← CMU fonts, headings, body, listas, blockquotes, código
    ├── math.css                ← MathJax overrides, theorem headings, proof blocks
    ├── sections.css            ← Home, layout, sidebar, resizer, tabs, nav, footer
    └── responsive.css          ← Drawer móvil, math scroll, print
```

---

## Contenido

```
SECCION_x/
├── teoria/       ← .md con teoría + imágenes .webp
└── ejercicios/   ← .md con ejercicios + imágenes .webp
```

| Sección | Título | Estado |
|---|---|---|
| 1 | Conjuntos | ✅ teoría + ejercicios |
| 2 | Convergencia puntual y uniforme | ✅ teoría + ejercicios |
| 3 | Teorema de Weierstrass | ✅ teoría + ejercicios |
| 4 | Espacios métricos | ✅ teoría + ejercicios |
| 5 | Sucesiones | ✅ teoría + ejercicios |
| 6 | Topología de espacios métricos | ✅ teoría + ejercicios |
| 7 | Compacidad | ✅ teoría + ejercicios |
| 8 | Completitud | ✅ teoría (sin ejercicios aún) |
| 9–11 | — | ⬜ pendiente |

Cada `.md` de `teoria/` o `ejercicios/` es la versión vigente: el contenido se edita in situ, sin carpeta `update/`.

---

## Funcionalidades

### Lectura y contenido

- **Temas**: Light (papel cálido) y Dark (Tokyo Night), toggle 🌙/☀️ persistente en `localStorage`, respeta `prefers-color-scheme`, sin flash al cargar.
- **Pipeline de contenido**: el Markdown se carga vía fetch, se protege el LaTeX antes de parsear con marked, se restaura después (escapando `&`, `<`, `>` para que el LaTeX no rompa el HTML) y MathJax tipografía todo cuando el bundle del CDN está listo (`MathJax.startup.promise`).
- **Imágenes**: todas en WebP (1400 px, calidad 85), sin respaldo PNG, con `loading="lazy"` + `decoding="async"`. El espaciado vertical lo fija el CSS (24 px) y `normalizeImageSpacing()` descarta los `<br>` que rodeen figuras, de modo que el Markdown nuevo no necesita ajustes manuales.
- **Detección de fallback HTML**: si un servidor devuelve `index.html` con estado 200 para un archivo inexistente, el loader lo rechaza y muestra el error de carga en lugar de inyectar el HTML del sitio.
- **Demostraciones colapsables**: los bloques largos se envuelven en `<details>`; los cortos se muestran directamente.
- **Barra de progreso** de lectura en la parte superior.
- **Parallax sutil** en imágenes (factor 0.3, fade-in en viewport).
- **Navegación prev/next** entre secciones: botones en header y enlaces en footer.
- **Impresión**: oculta header, sidebar, tabs, footer y progreso; el contenido pasa a una sola columna.

### Índice lateral

- **Escritorio**: sidebar `sticky` bajo el header, con scroll independiente del documento.
- **Enlace activo**: se calcula con `IntersectionObserver` sobre los `h1`–`h4`. El sidebar solo se desplaza si el enlace activo queda fuera de su área visible.
- **Divisor arrastrable**: al pasar el mouse por el borde derecho aparece un acento; arrastrar ajusta el ancho entre **160 y 380 px** (máximo efectivo: 45 % del viewport).
- **Persistencia del ancho**: se guarda en `localStorage`.
- **Teclado sobre el divisor**: `←`/`→` ajustan 8 px; con `Shift`, 32 px; `Home` restablece el ancho por defecto.
- **Doble clic** sobre el divisor: restablece el ancho por defecto (220 px; 280 px en pantallas ≥1400 px).
- **Colapso en escritorio**: el botón ☰ oculta/muestra el índice, persiste en `localStorage`.
- **Drawer móvil**: ancho de 280 px, overlay, bloqueo del scroll de fondo, cierre con Escape, overlay o al elegir un apartado.
- **Accesibilidad**: `aria-controls`, `aria-expanded`, `aria-hidden`, `inert`, `aria-current="location"`, `role="separator"` con `aria-valuemin/max/now` en el divisor.
- **Movimiento reducido**: si el sistema pide `prefers-reduced-motion`, se desactivan scroll suave, transiciones y animaciones.

---

## Desarrollo local

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc && vite build → dist/
npm run preview    # sirve dist/ en http://localhost:4173
```

El build copia automáticamente `SECCION_1`–`SECCION_11` a `dist/` mediante el plugin `copy-sections` de `vite.config.ts`.

---

## Deploy

- Vercel free tier, salida estática `dist/`.
- `vercel.json` conserva el rewrite de `/seccion` → `/seccion.html`.
- Antes de hacer push: `npm run build` sin errores.

---

## Referencias internas

- `AGENTS.md` — reglas del proyecto.
- `PRODUCT.md` — propósito, temas, tipografía y constraints de diseño.

Los cambios de contenido se localizan con `git diff` (o con la ubicación que indique el usuario). No hay carpeta `docs/` ni registro paralelo de cambios.
