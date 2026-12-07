# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite + TypeScript — MathJax v3 para LaTeX (CDN), marked para Markdown → HTML, Computer Modern Unicode para tipografía (CDN), Vanilla CSS con custom properties.

## Users

Estudiantes universitarios de matemáticas. Estudian en laptop o teléfono, en sesiones de lectura profunda o repaso previo a examen.

## Product Purpose

Sitio de estudio de Análisis Matemático I. Presenta teoría rigurosa (teoría de conjuntos, cardinalidad, conjunto de Cantor, convergencia puntual y uniforme, criterio M de Weierstrass, teorema de Dini) y ejercicios resueltos. El éxito es que un estudiante pueda encontrar, leer y comprender cualquier sección con notación matemática correcta y legible.

## Product Principles

1. **Fidelidad matemática primero** — cada fórmula, demostración y símbolo debe renderizar exactamente como está escrito.
2. **Profundidad navegable** — del índice a cualquier teorema o ejercicio en dos clics o menos. Los badges Teoría/Ejercicios del índice son enlaces directos a su pestaña.
3. **Lectura sin fricción** — la interfaz retrocede detrás de las matemáticas; sin ruido visual, sin marketing.
4. **Funciona en cualquier lugar** — responsive, rápido en móvil, sin login.

## Operating Mode

**Read** — el visitante comprende algo; la interfaz estructura la comprensión y luego hace que la experiencia de lectura valga la pena quedarse. No es una app de productividad ni un dashboard. Es un documento premium navegable.

## Theme System

Dos temas persistentes con toggle en el header (🌙/☀️), guardados en `localStorage`, respetando `prefers-color-scheme` como default. Sin label de texto — solo ícono.

### Light (default) — papel cálido
- Background: `hsl(42, 30%, 97%)`
- Text: `hsl(42, 12%, 12%)`
- Accent: `hsl(215, 55%, 38%)`
- Ejercicios (verde): `hsl(160, 40%, 28%)` sobre `hsl(160, 25%, 92%)`

### Dark — Tokyo Night
- Background: `#1a1b26`
- Surface: `#24283b`
- Text primary: `#c0caf5`
- Text secondary: `#a9b1d6`
- Text muted: `#565f89`
- Accent blue: `#7aa2f7`
- Accent purple: `#bb9af7`
- Ejercicios (verde): `hsl(166, 55%, 68%)` sobre `rgba(115, 218, 202, 0.12)`
- Border: `#292e42`
- Proof/theorem backgrounds: `#1f2335`

## Typography

- **Serif principal**: Computer Modern Unicode (CDN `dreampulse/computer-modern-web-font`). Inamovible.
- **Base**: 1.125rem, line-height 1.78 — optimizado para lectura de matemáticas densas.
- **Columna de lectura**: usa el ancho disponible del panel de contenido (`--content-max: 96ch`). En escritorio llega hasta el borde derecho, sin franjas muertas; en móvil la prosa ajusta a la siguiente línea.
- **Índice lateral**: ancho máximo 280 px, ajustable con el divisor. El contenido recupera el resto del ancho.
- **Fórmulas anchas**: en display, scroll horizontal dentro de su propio bloque. En inline y en móvil, `fitMathToViewport()` reduce solo las fórmulas que no caben (mínimos 0.55 dentro de prosa y 0.4 si el bloque es solo la fórmula) en vez de desplazar la página. Nunca se recorta ni desborda la página.
- **Ritmo vertical uniforme**: las fórmulas display no añaden más aire que un párrafo; los separadores `---` y los encabezados de subsección usan un solo paso de espaciado, no dos. El documento se lee como un LaTeX compilado compacto, sin huecos huérfanos alrededor de las fórmulas ni antes de los títulos. El ajuste vive en el CSS global y aplica a teoría y ejercicios por igual.
- El diseño debe parecerse a un documento LaTeX compilado, no a un blog.

## Visual Identity

- **Paleta**: solo las dos paletas definidas arriba. Sin colores arbitrarios externos.
- **Estilo general**: vintage, elegante y matemático. Evoca un gabinete de estudio del siglo XIX — pergamino, retratos formales, tipografía de libro — con la precisión técnica de un documento LaTeX moderno.
- **Home — carrusel hero**: los 8 retratos de matemáticos (`public/home/mathematicians/`) se muestran en una marquesina CSS infinita al inicio de la página, **por encima del título**. Filtro sepia sutil para armonizar con la paleta del sitio. Los retratos están duplicados en el DOM para loop infinito sin cortes. Se pausa al hover; se desactiva con `prefers-reduced-motion`. Las imágenes ya incluyen nombre y fechas como texto sobreimpuesto.
- **Home — fondo manuscrito**: `background_home.webp` como fondo visible (opacity ~35%) fijo detrás de todo el contenido. No es una marca de agua sutil: el pergamino debe verse y sentirse. Solo en la home (condicionado por `.page-home`).
- **Home — tema fijo cálido**: la home page **siempre** muestra la paleta cálida beige/crema envejecida, incluso si el toggle de tema está en dark. El toggle en la home solo guarda la preferencia para las secciones de lectura. Las custom properties se fuerzan a sus valores light dentro de `.page-home` vía override de `[data-theme="dark"]`.
- **Secciones (lectura)**: Sin fotografías ni imágenes decorativas. Las únicas imágenes son las del contenido matemático (diagramas, gráficas de funciones). El fondo es sólido para lectura concentrada. Aquí sí aplica el toggle dark/light completo.
- **Sin gradientes llamativos**. Gradientes solo si son sutiles y sirven a la jerarquía (el fade lateral de la marquesina usa `mask-image` con gradiente, no un degradado visible).
- **Sin sombras pesadas**. `--shadow-sm` y `--shadow-md` son el límite.
- **Animaciones**: marquesina CSS infinita en la home (pausa al hover, desactivada con `prefers-reduced-motion`). Reveal staggered del índice. En secciones, solo fade-in y expand de demostraciones. Nada decorativo puro. El feedback de interacción en controles — contorno en su color, realce breve al pasar el cursor y respuesta al pulsar — sí es funcional y permitido.

## Constraints

- Renderizar LaTeX: display math, inline math, aligned, matrices, cases, `\mathbb`, `\blacksquare`, `\checkmark`, `\xleftrightarrow`, etc.
- Layout de lectura: columna al ancho disponible (`--content-max: 96ch`), demostraciones a todo el ancho, scroll horizontal solo para fórmulas display que no quepan, ajuste de fórmulas inline al ancho móvil, índice lateral ≤ 280 px.
- Contenido en español. UI en español.
- Build estático compatible con Vercel free tier.
- Contenido crece: nuevas secciones y ejercicios se agregan durante el semestre sin reestructurar.
- Las imágenes del markdown cargan desde `SECCION_x/` (paths relativos resueltos en `section-loader.ts`).
