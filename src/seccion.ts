import './styles/main.css';
import { sections, getSectionById, getAdjacentSections } from './data/sections';
import type { Section, SectionContent } from './data/sections';
import { loadSection, extractHeadings, wrapProofs, normalizeImageSpacing } from './components/section-loader';
import { initSidebar } from './components/navigation';
import { initSidebarChrome } from './components/sidebar';
import { initParallax } from './components/image-parallax';
import { initProgress } from './components/progress';
import { initTheme } from './components/theme';
import { fitMathToViewport } from './components/math-fit';

// ── State ──────────────────────────────────────

let currentSection: Section | null = null;
let currentTab: 'teoria' | 'ejercicios' = 'teoria';

// ── DOM refs ───────────────────────────────────

const navTitle     = document.getElementById('nav-title')!;
const navPrev      = document.getElementById('nav-prev') as HTMLButtonElement;
const navNext      = document.getElementById('nav-next') as HTMLButtonElement;
const tabTeoria    = document.getElementById('tab-teoria') as HTMLButtonElement;
const tabEjercicios = document.getElementById('tab-ejercicios') as HTMLButtonElement;
const contentBody  = document.getElementById('content-body')!;
const footerPrev   = document.getElementById('footer-prev') as HTMLAnchorElement;
const footerNext   = document.getElementById('footer-next') as HTMLAnchorElement;

// ── URL Parsing ────────────────────────────────

function parseURL(): { id: number; tab: 'teoria' | 'ejercicios' } {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id') || '1', 10);
  const tab = params.get('tab') === 'ejercicios' ? 'ejercicios' : 'teoria';
  return { id, tab };
}

function updateURL(id: number, tab: string): void {
  const url = new URL(window.location.href);
  url.searchParams.set('id', String(id));
  url.searchParams.set('tab', tab);
  window.history.replaceState(null, '', url.toString());
}

// ── Navigation ─────────────────────────────────

function setupNavigation(section: Section): void {
  navTitle.textContent = `§\u2009${section.id} — ${section.title}`;
  document.title = `${section.title} — Análisis Matemático I`;

  const meta = document.querySelector('meta[name="description"]');
  if (meta && section.description) {
    meta.setAttribute('content', `${section.title}: ${section.description}`);
  }

  const { prev, next } = getAdjacentSections(section.id);

  // Top nav buttons
  navPrev.disabled = !prev;
  navNext.disabled = !next;

  navPrev.onclick = () => {
    if (prev) window.location.href = `/seccion.html?id=${prev.id}&tab=teoria`;
  };
  navNext.onclick = () => {
    if (next) window.location.href = `/seccion.html?id=${next.id}&tab=teoria`;
  };

  // Footer nav links
  if (prev) {
    footerPrev.href = `/seccion.html?id=${prev.id}&tab=teoria`;
    footerPrev.textContent = `← §\u2009${prev.id} ${prev.title}`;
    footerPrev.classList.remove('hidden');
  } else {
    footerPrev.classList.add('hidden');
  }

  if (next) {
    footerNext.href = `/seccion.html?id=${next.id}&tab=teoria`;
    footerNext.textContent = `§\u2009${next.id} ${next.title} →`;
    footerNext.classList.remove('hidden');
  } else {
    footerNext.classList.add('hidden');
  }
}

// ── Tabs ───────────────────────────────────────

function setupTabs(section: Section): void {
  // Enable/disable tabs based on available content
  tabTeoria.disabled = !section.teoria;
  tabEjercicios.disabled = !section.ejercicios;

  function setActive(tab: 'teoria' | 'ejercicios'): void {
    currentTab = tab;
    tabTeoria.classList.toggle('active', tab === 'teoria');
    tabEjercicios.classList.toggle('active', tab === 'ejercicios');
    updateURL(section.id, tab);
    loadContent(section, tab);
  }

  tabTeoria.onclick = () => { if (section.teoria) setActive('teoria'); };
  tabEjercicios.onclick = () => { if (section.ejercicios) setActive('ejercicios'); };
}

// ── MathJax ────────────────────────────────────
// El bundle de MathJax (~1 MB) se carga con `async` desde el CDN. Si el
// contenido llega antes de que termine, `window.MathJax` ya existe (es el
// objeto de configuración) pero `typesetPromise` todavía no, y sin esta espera
// toda la página se queda mostrando el LaTeX en crudo.

const MATHJAX_TIMEOUT_MS = 20000;

function waitForMathJax(): Promise<any> {
  const current = (window as any).MathJax;
  if (current?.startup?.promise) {
    return current.startup.promise.then(() => current);
  }

  return new Promise((resolve) => {
    const started = Date.now();
    const timer = window.setInterval(() => {
      const mj = (window as any).MathJax;
      if (mj?.startup?.promise) {
        window.clearInterval(timer);
        mj.startup.promise.then(() => resolve(mj));
      } else if (Date.now() - started > MATHJAX_TIMEOUT_MS) {
        window.clearInterval(timer);
        resolve(null);
      }
    }, 50);
  });
}

async function typesetMath(el: HTMLElement): Promise<void> {
  const mj = await waitForMathJax();
  if (!mj?.typesetPromise) return;
  try {
    await mj.typesetPromise([el]);
  } catch (err) {
    console.error('MathJax no pudo tipografiar el contenido:', err);
  }
}

// ── Content Loading ────────────────────────────

async function loadContent(section: Section, tab: 'teoria' | 'ejercicios'): Promise<void> {
  const content: SectionContent | null = tab === 'teoria' ? section.teoria : section.ejercicios;

  // La prosa de teoría va justificada; las fórmulas conservan la alineación
  // propia de MathJax (entornos aligned/array con &).
  contentBody.classList.toggle('content-teoria', tab === 'teoria');
  // Permite ajustes de layout por sección sin afectar al resto del curso.
  contentBody.dataset.section = String(section.id);

  if (!content) {
    contentBody.innerHTML = `
      <div class="content-error">
        <strong>Contenido no disponible</strong>
        Esta sección aún no tiene ${tab === 'teoria' ? 'teoría' : 'ejercicios'}.
      </div>`;
    return;
  }

  contentBody.innerHTML = '<div class="content-loading">Cargando contenido…</div>';

  try {
    // El contenido se edita in situ: cada .md de teoria/ o ejercicios/
    // es la versión vigente. No hay capa update/ que consultar.
    const html = await loadSection(content.path, content.filename);

    contentBody.innerHTML = html;

    // El espacio de las figuras lo decide el CSS: se descartan los <br>
    // que el .md traiga alrededor de las imágenes.
    normalizeImageSpacing(contentBody);

    // Wrap proof blocks (long ones become collapsible <details>)
    // Must run before MathJax so \blacksquare is still plain text.
    wrapProofs(contentBody);

    // Force re-trigger fade-in animation
    contentBody.style.animation = 'none';
    contentBody.offsetHeight; // reflow
    contentBody.style.animation = '';

    // Typeset math with MathJax (espera a que el bundle del CDN esté listo)
    await typesetMath(contentBody);

    // En móvil, reduce solo las fórmulas inline que no caben en el ancho
    // disponible (MathJax v3 no las puede partir).
    fitMathToViewport(contentBody);

    // Build sidebar from headings
    const headings = extractHeadings(contentBody);
    initSidebar(headings);

    // Init parallax for images
    initParallax(contentBody);

    // Scroll to top of content
    window.scrollTo({ top: 0 });

  } catch (err) {
    contentBody.innerHTML = `
      <div class="content-error">
        <strong>Error al cargar el contenido</strong>
        No se pudo cargar el archivo. Verifica tu conexión e inténtalo de nuevo.
      </div>`;
    console.error('Error loading section content:', err);
  }
}

// ── Boot ───────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  const { id, tab } = parseURL();
  const section = getSectionById(id);

  if (!section) {
    window.location.href = '/';
    return;
  }

  currentSection = section;
  currentTab = tab;

  setupNavigation(section);
  setupTabs(section);
  initSidebarChrome();
  initProgress();

  // Reajustar las fórmulas al cambiar el ancho de la ventana (rotación,
  // redimensionado) y al desplegar una demostración.
  let fitTimer: number | undefined;
  window.addEventListener('resize', () => {
    window.clearTimeout(fitTimer);
    fitTimer = window.setTimeout(() => fitMathToViewport(contentBody), 150);
  });
  contentBody.addEventListener(
    'toggle',
    (event) => {
      if ((event.target as HTMLElement).classList.contains('proof-block')) {
        fitMathToViewport(contentBody);
      }
    },
    true
  );

  // Load initial content
  const initialTab = tab === 'ejercicios' && section.ejercicios ? 'ejercicios' :
                     section.teoria ? 'teoria' :
                     section.ejercicios ? 'ejercicios' : 'teoria';
  
  tabTeoria.classList.toggle('active', initialTab === 'teoria');
  tabEjercicios.classList.toggle('active', initialTab === 'ejercicios');
  currentTab = initialTab;
  updateURL(section.id, initialTab);
  loadContent(section, initialTab);
});
