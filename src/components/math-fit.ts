/**
 * Ajuste de fórmulas en pantallas estrechas.
 *
 * MathJax v3 no parte las fórmulas inline: una expresión más ancha que la
 * pantalla empuja toda la página a la derecha. En vez de añadir una barra de
 * scroll (que el diseño no usa), se reduce solo la fórmula que no cabe, con
 * un mínimo para no volverla ilegible. El texto y la página conservan así el
 * ancho disponible.
 */

const MOBILE_QUERY = '(max-width: 768px)';
/** Mínimo para una fórmula dentro de un párrafo con texto. */
const MIN_SCALE_PROSE = 0.55;
/** Mínimo cuando el bloque es solo la fórmula: no hay texto con el que
 *  comparar el tamaño y el bloque completo cabe en la pantalla. */
const MIN_SCALE_SOLO = 0.4;
const TOLERANCE = 1;

/** Guarda el `font-size` original de cada elemento ajustado. */
const originalFont = new WeakMap<HTMLElement, string>();

/** Primer ancestro que participa en el flujo de bloques. */
function blockAncestor(el: HTMLElement): HTMLElement | null {
  let node = el.parentElement;
  while (node) {
    const display = getComputedStyle(node).display;
    if (display !== 'inline' && display !== 'contents') return node;
    node = node.parentElement;
  }
  return null;
}

function normalizedText(el: HTMLElement): string {
  return (el.textContent ?? '').replace(/\s+/g, ' ').trim();
}

/** ¿El bloque que contiene la fórmula es únicamente esa fórmula? */
function isFormulaOnly(el: HTMLElement): boolean {
  const block = blockAncestor(el);
  if (!block) return false;
  const math = normalizedText(el);
  return math !== '' && normalizedText(block) === math;
}

/** Ancho disponible del bloque que contiene al elemento. */
function availableWidth(el: HTMLElement): number {
  const block = blockAncestor(el);
  if (!block) return document.documentElement.clientWidth;
  const style = getComputedStyle(block);
  const padding =
    parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
  return block.clientWidth - padding;
}

function restore(el: HTMLElement): void {
  const original = originalFont.get(el);
  if (original !== undefined) {
    el.style.fontSize = original;
    originalFont.delete(el);
  }
}

/**
 * Reduce el elemento lo justo para que quepa en `available`.
 * Si necesitara bajar de `minScale`, se deja como está: encogerlo más
 * perjudicaría la lectura.
 */
function scaleToFit(
  el: HTMLElement,
  available: number,
  minScale: number
): void {
  restore(el);

  let width = el.getBoundingClientRect().width;
  if (width <= available + TOLERANCE) return;

  const ratio = available / width;
  if (ratio < minScale) return;

  const base = parseFloat(getComputedStyle(el).fontSize);
  if (!Number.isFinite(base)) return;

  originalFont.set(el, el.style.fontSize);
  let size = base * ratio;
  el.style.fontSize = `${size.toFixed(2)}px`;

  // En las tablas el ancho no escala de forma exactamente lineal por el
  // padding y los bordes de las celdas: se afina con un par de pasadas.
  for (let i = 0; i < 3; i++) {
    width = el.getBoundingClientRect().width;
    if (width <= available + TOLERANCE) break;
    size *= (available / width) * 0.99;
    el.style.fontSize = `${size.toFixed(2)}px`;
  }
}

/**
 * Ajusta las fórmulas inline y las tablas anchas del contenido.
 * En escritorio restaura cualquier ajuste previo.
 */
export function fitMathToViewport(root: HTMLElement): void {
  const inline = Array.from(
    root.querySelectorAll<HTMLElement>('mjx-container:not([display="true"])')
  );
  const tables = Array.from(root.querySelectorAll<HTMLTableElement>('table'));

  if (!window.matchMedia(MOBILE_QUERY).matches) {
    inline.forEach(restore);
    tables.forEach(restore);
    return;
  }

  // Las tablas se ajustan como un todo; las fórmulas de su interior heredan
  // el tamaño y no se procesan por separado.
  tables.forEach((table) =>
    scaleToFit(table, availableWidth(table), MIN_SCALE_PROSE)
  );
  inline.forEach((el) => {
    if (el.closest('table')) return;
    const minScale = isFormulaOnly(el) ? MIN_SCALE_SOLO : MIN_SCALE_PROSE;
    scaleToFit(el, availableWidth(el), minScale);
  });
}
