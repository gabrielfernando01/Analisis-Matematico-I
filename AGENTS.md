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

1. **No reescribir contenido matemático.** Los archivos `.md` contienen demostraciones, teoremas y ejercicios. El agente integra los cambios que haya hecho el usuario, pero no reformula, reordena ni corrige por iniciativa propia. Los cambios se localizan con `git diff` o con la ubicación que indique el usuario; no hace falta releer todo el contenido.

2. **No agregar identidad.** Ningún nombre de profesor, autor ni etiqueta de audiencia en la UI.

3. **Respetar LaTeX.** Las alineaciones `\begin{aligned}`, `\begin{array}`, `\begin{gathered}` son intencionales. No simplificar ni reescribir entornos matemáticos.

4. **Interfaz en español.** Todo texto de la UI en español. Sin mezcla de idiomas.

5. **Tipografía inamovible.** Computer Modern Unicode es la fuente principal. No sustituir por otra serif ni por sans-serif del sistema.

6. **Edición in situ.** `SECCION_N/` es la única fuente del contenido: se edita directamente sobre el `.md` de `teoria/` o `ejercicios/`. No existen carpetas espejo ni versiones paralelas del contenido (nada de `update/`, `secciones_markdown/` ni copias en otras rutas). `dist/` es la salida de `vite build`: está en `.gitignore`, se regenera en cada build y nunca se edita ni se versiona. Los `.html`/`.py` de autoría no son fuente ni se sirven. Las imágenes viven junto al `.md` que las referencia; no se duplican en otras carpetas.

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

---

## Reglas de layout

16. **La columna de lectura usa el ancho disponible.** `#content-body` define `--content-max: 96ch`. No volver a `82ch` ni añadir topes que dejen una franja muerta a la derecha. En móvil la prosa ajusta a la siguiente línea.

17. **Las demostraciones desplegables ocupan todo el ancho.** `.proof-block` no lleva `max-width`; `.proof-content` usa `padding` lateral de `var(--sp-md)` (16 px) y `min-width: 0`. Ese `min-width: 0` es obligatorio: sin él, el grid item se estira al ancho de la fórmula más ancha y el recuadro se corta.

18. **Las fórmulas display anchas hacen scroll horizontal.** Todo `mjx-container[display="true"]` tiene `overflow-x: auto` y scrollbar visible. MathJax fija un `min-width` inline con el ancho natural de la fórmula: hay que neutralizarlo con `min-width: 0 !important`, o la fórmula desborda su párrafo y se recorta. Si no cabe, se recorre dentro de su contenedor; nunca debe recortarse ni desbordar la página. La prosa, en cambio, envuelve.

19. **El índice lateral tiene un máximo de 280 px.** Debe coincidir en `MAX_WIDTH` de `src/components/sidebar.ts`, el `max-width` de `#sidebar-shell` en `src/styles/sections.css` y el `aria-valuemax` de `seccion.html`. No aumentarlo sin comprobar que el contenido conserva ancho suficiente.

20. **Los valores por defecto son globales.** Los ajustes de dimensiones se aplican a todo el contenido, incluido el que se agregue después. `#content-body` expone `data-section` con el id de la sección solo para excepciones puntuales y justificadas; no volver a encerrar las reglas generales en `[data-section="N"]`.

21. **Las fórmulas inline se ajustan al ancho en móvil.** MathJax v3 no parte las fórmulas inline: una expresión más ancha que la pantalla empujaría toda la página a la derecha. `fitMathToViewport()` (`src/components/math-fit.ts`) reduce el `font-size` solo de las fórmulas que no caben, después del tipografiado y al redimensionar o rotar; en escritorio restaura el tamaño original. No sustituir esto por barras de scroll inline ni por `display:inline-block` con `overflow`. Mínimos de escala: `0.55` para una fórmula dentro de prosa y `0.4` cuando el bloque es únicamente la fórmula. Si ni así cabe, se conserva el comportamiento por defecto (por debajo de 360 px puede quedar alguna fórmula extrema). El MathML accesible (`mjx-assistive-mml`) lleva `max-width: 100%` y `overflow: hidden` para que su caja oculta no sume ancho. En móvil la prosa de teoría deja de justificarse: cuando una fórmula pasa a su propia línea, la justificación abre huecos enormes.

22. **El ritmo vertical de fórmulas y separadores es único y global.** Una fórmula display no añade más aire que un párrafo: `margin: var(--sp-md) 0` y `padding: var(--sp-2xs) 0` en `src/styles/math.css`, replicado en el override móvil de `src/styles/responsive.css`. Los separadores `---` usan `margin: var(--sp-xl) 0`; los `h2`, `margin-top: var(--sp-xl)` y `margin-bottom: var(--sp-md)`, definidos en `src/styles/typography.css` y con el `margin-top` móvil igualado en `responsive.css`. Ajustar el aire de todo el contenido se hace en esas hojas, nunca en el `.md` ni con reglas por sección tipo `[data-section="N"]`.

23. **Los `\\` de nivel superior se resuelven en el loader.** MathJax v3 (CHTML) no dibuja un salto de línea cuando `\\` está fuera de un entorno multilínea. `src/components/section-loader.ts` detecta los `\\` de nivel superior en los bloques `$$...$$` y los envuelve en `\begin{gathered}...\end{gathered}` antes de restaurarlos, de modo que el contenido puede seguir escribiendo `\\[0.4em]` sin envolverlo a mano. No se envuelven bloques con `\tag` (prohibido dentro de `gathered`) ni con `&` de nivel superior. Los entornos que ya trae la fórmula (`aligned`, `array`, `gathered`, `cases`) se respetan tal cual; no editarlos en el `.md`.

