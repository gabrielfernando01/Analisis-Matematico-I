# AGENTS.md

## Estructura de contenido

```
SECCION_x/
├── teoria/       ← .md con teoría + imágenes .webp
└── ejercicios/   ← .md con ejercicios + imágenes .webp
```

Secciones 1–9 tienen contenido. Secciones 10–11 son marcadores vacíos.

---

## Reglas duras

1. **No modificar contenido matemático.** Los archivos `.md` contienen demostraciones, teoremas y ejercicios. Solo leer y renderizar; nunca reescribir, reformatear ni corregir su contenido, salvo las erratas puntuales registradas en `docs/ERRATAS.md` (ver regla 6).

2. **No agregar identidad.** Ningún nombre de profesor, autor ni etiqueta de audiencia en la UI.

3. **Respetar LaTeX.** Las alineaciones `\begin{aligned}`, `\begin{array}`, `\begin{gathered}` son intencionales. No simplificar ni reescribir entornos matemáticos.

4. **Interfaz en español.** Todo texto de la UI en español. Sin mezcla de idiomas.

5. **Tipografía inamovible.** Computer Modern Unicode es la fuente principal. No sustituir por otra serif ni por sans-serif del sistema.

6. **Edición in situ.** `SECCION_N/` es la única fuente del contenido: se edita directamente sobre el `.md` de `teoria/` o `ejercicios/`. No existen carpetas espejo ni versiones paralelas del contenido (nada de `update/`, `secciones_markdown/` ni copias en otras rutas). `dist/` es la salida de `vite build`: está en `.gitignore`, se regenera en cada build y nunca se edita ni se versiona. Los `.html`/`.py` de autoría no son fuente ni se sirven. Las erratas puntuales se aplican según `docs/ERRATAS.md`. Las imágenes viven junto al `.md` que las referencia; no se duplican en otras carpetas.

7. **Responsive obligatorio.** El sitio debe funcionar idénticamente en desktop y Android. Ningún cambio de layout puede romper el modo móvil.

8. **Deploy en Vercel free tier** desde el repo `gabrielfernando01/Analisis-Matematico-I`. La build debe pasar `tsc && vite build` sin errores antes de cualquier push.

9. **MathJax es inamovible.** El renderizador LaTeX es MathJax v3 (CDN). No sustituir por KaTeX ni otro renderizador.

---

## Reglas de renderizado

Fallos ya corregidos; no reintroducirlos. Aplican a **todo** contenido nuevo, incluido el que llegue como captura de pantalla.

10. **El LaTeX reinsertado debe escaparse.** `src/components/section-loader.ts` extrae las fórmulas antes de `marked` y las restaura después. Al restaurar hay que escapar `&` → `&amp;`, `<` → `&lt;`, `>` → `&gt;`. Sin esto, `$\|x-x_0\|<r\}$` produce una etiqueta HTML falsa (`<r\}`), corta el nodo de texto, MathJax pierde el delimitador de cierre y además se come el `</p>`. Nunca insertar LaTeX crudo en el HTML.

11. **`\empty` → `\emptyset`.** `\empty` es un primitivo de TeX, no un símbolo: MathJax lo pinta en rojo. La normalización vive en el macro `macros: { empty: '\\emptyset' }` de `seccion.html`. Si una captura trae `\empty`, se resuelve con ese macro, **nunca** editando el `.md`.

12. **Esperar a MathJax antes de tipografiar.** El bundle del CDN se carga con `async`; `window.MathJax` existe desde la config pero `typesetPromise` no. Hay que esperar `MathJax.startup.promise` (helper `typesetMath()` en `src/seccion.ts`). Comprobar solo `window.MathJax?.typesetPromise` deja la página entera en LaTeX crudo.

13. **Solo imágenes WebP, sin respaldo ni duplicados.** Ninguna imagen `.png` en el repo ni en `public/`. Cualquier imagen nueva (o captura que comparta el usuario) se convierte a WebP con `convert entrada.png -resize '1400x>' -quality 85 -define webp:method=6 salida.webp`, se **borra el original** y se actualiza la referencia (`src="..."` o `![...](...)`) en el `.md`. La imagen vive junto al `.md` que la referencia (`teoria/` o `ejercicios/`); no se guarda una segunda copia en otra carpeta. 1400 px cubre retina en móvil full-bleed; no bajar de ahí sin motivo.

14. **Imágenes ligeras por defecto.** `addSemanticClasses()` añade `loading="lazy"` y `decoding="async"` a todo `<img>`. No quitar esos atributos.

15. **El espacio de las figuras lo decide el CSS, no el `.md`.** Ninguna imagen depende de `<br>` para separarse del texto: `normalizeImageSpacing()` en `src/components/section-loader.ts` elimina, tras inyectar el HTML, los `<br>` adyacentes a bloques que contienen una imagen. El margen vertical global es `var(--sp-lg)` (24 px) en `src/styles/math.css`, replicado en el override móvil de `src/styles/responsive.css`. Para cambiar el aire de todas las figuras se ajusta ese margen; **no** se añaden `<br>` ni reglas por sección en los `.md`, y el contenido nuevo queda normalizado automáticamente.

