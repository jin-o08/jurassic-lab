import './style.css';
import { loadSpecimens } from './api';
import { DinoScene, hasDinoModel } from './scene';
import type { Specimen } from './types';

const MIN_ZOOM = 1;
const MAX_ZOOM = 1.6;
const ZOOM_STEP = 0.15;

const filtersEl = document.querySelector<HTMLDivElement>('#filters')!;
const gridEl = document.querySelector<HTMLDivElement>('#grid')!;
const statusEl = document.querySelector<HTMLParagraphElement>('#status')!;
const errorEl = document.querySelector<HTMLDivElement>('#error')!;
const retryEl = document.querySelector<HTMLButtonElement>('#retry')!;
const switchesEl = document.querySelector<HTMLDivElement>('#specimen-switches')!;
const threeHost = document.querySelector<HTMLDivElement>('#three-canvas-host')!;
const viewerImage = document.querySelector<HTMLImageElement>('#viewer-image')!;
const zoomIndicator = document.querySelector<HTMLSpanElement>('#zoom-indicator')!;
const stageLabel = document.querySelector<HTMLSpanElement>('#stage-specimen-label')!;
const specimenTitle = document.querySelector<HTMLHeadingElement>('#specimen-title')!;
const specimenSubtitle = document.querySelector<HTMLParagraphElement>('#specimen-subtitle')!;
const specimenEra = document.querySelector<HTMLSpanElement>('#specimen-era')!;
const specimenClade = document.querySelector<HTMLSpanElement>('#specimen-clade')!;
const metricLength = document.querySelector<HTMLElement>('#metric-length')!;
const metricMass = document.querySelector<HTMLElement>('#metric-mass')!;
const metricDiet = document.querySelector<HTMLElement>('#metric-diet')!;
const metricHabitat = document.querySelector<HTMLElement>('#metric-habitat')!;
const anatomyEl = document.querySelector<HTMLDivElement>('#specimen-anatomy')!;
const audioButton = document.querySelector<HTMLButtonElement>('#audio-guide-btn')!;
const audioPauseButton = document.querySelector<HTMLButtonElement>('#audio-pause-btn')!;
const audioStatus = document.querySelector<HTMLParagraphElement>('#audio-guide-status')!;
const zoomIn = document.querySelector<HTMLButtonElement>('#zoom-in')!;
const zoomOut = document.querySelector<HTMLButtonElement>('#zoom-out')!;
const zoomReset = document.querySelector<HTMLButtonElement>('#zoom-reset')!;
const languageToggle = document.querySelector<HTMLButtonElement>('#language-toggle')!;
const primaryNav = document.querySelector<HTMLElement>('#primary-nav')!;
let specimens: Specimen[] = [];
let currentId = 'spinosaurus';
let zoom = 1;
let dinoScene: DinoScene | null = null;
let audioUtterance: SpeechSynthesisUtterance | null = null;
type Language = 'pt' | 'en' | 'es';
let language: Language = 'pt';
let audioPaused = false;

const audioPauseLabels: Record<Language, { pause: string; resume: string }> = {
  pt: { pause: 'Pausar', resume: 'Continuar' },
  en: { pause: 'Pause', resume: 'Resume' },
  es: { pause: 'Pausar', resume: 'Continuar' },
};

const translations: Record<Language, Record<string, string>> = {
  pt: {
    '#language-toggle span': 'PT', '.skip-link': 'Ir para o conteúdo', '#primary-nav a[href="#especies"]': 'Espécies', '#primary-nav a[href="#interacao"]': 'Interações', '#primary-nav a[href="#sobre"]': 'Sobre',
    '.eyebrow': 'Museu e parque educacional', '#inicio h1': 'Vá na era dos dinossauros', '#inicio .lead': 'Conheça espécies reais, sua época e seu tamanho — e veja um dinossauro em movimento em 3D.', '#inicio .actions .btn-primary': 'Ver espécies', '#inicio .actions .btn-ghost': 'Conhecer o dino',
    '.trust li:nth-child(1) span': 'espécies no catálogo', '.trust li:nth-child(2) span': 'conteúdo educativo', '.trust li:nth-child(3) strong': 'Destaque', '#especies .section-head .eyebrow': 'Catálogo', '#especies h2': 'Espécies', '#especies .section-intro': 'Filtre por época e clique em uma espécie para abrir a ficha e o visualizador.', '#status': 'Carregando espécies...', '#error p': 'Não foi possível carregar o catálogo.', '#retry': 'Tentar novamente',
    '#interacao .section-head .eyebrow': 'Visualizador', '#interacao .section-head h2': 'Interação 3D', '#interacao .section-intro': 'Gire os modelos 3D realistas com o mouse ou toque e use os controles para ampliar.', '#anatomy-heading': 'Anatomia em destaque', '#audio-guide-btn': 'Ouvir áudio-guia', '#audio-guide-status': 'A narracao acompanha o idioma selecionado. A voz depende das opcoes do dispositivo.', '#zoom-out': 'Diminuir zoom', '#zoom-reset': 'Resetar', '#zoom-in': 'Aumentar zoom',
    '#sobre .section-head .eyebrow': 'Sobre', '#sobre h2': 'Sobre o Jurassic Lab', '.about-grid p:first-child': 'Projeto acadêmico de ADS (Análise e Desenvolvimento de Sistemas), na Estácio, para estudar TypeScript, Vite, Tailwind e Three.js.', '.footer-text': 'Museu e Parque Educacional de Paleontologia', '.footer-nav a[href="#especies"]': 'Espécies', '.footer-nav a[href="#interacao"]': 'Interações 3D', '.footer-nav a[href="#sobre"]': 'Sobre o acervo',
  },
  en: {
    '#language-toggle span': 'EN', '.skip-link': 'Skip to content', '#primary-nav a[href="#especies"]': 'Species', '#primary-nav a[href="#interacao"]': 'Interactions', '#primary-nav a[href="#sobre"]': 'About',
    '.eyebrow': 'Museum and educational park', '#inicio h1': 'Step into the age of dinosaurs', '#inicio .lead': 'Discover real species, their era and size — and watch a dinosaur move in 3D.', '#inicio .actions .btn-primary': 'View species', '#inicio .actions .btn-ghost': 'Meet the dinosaur',
    '.trust li:nth-child(1) span': 'species in the catalog', '.trust li:nth-child(2) span': 'educational content', '.trust li:nth-child(3) strong': 'Featured', '#especies .section-head .eyebrow': 'Catalog', '#especies h2': 'Species', '#especies .section-intro': 'Filter by era and select a species to open its profile and viewer.', '#status': 'Loading species...', '#error p': 'Could not load the catalog.', '#retry': 'Try again',
    '#interacao .section-head .eyebrow': 'Viewer', '#interacao .section-head h2': '3D Interaction', '#interacao .section-intro': 'Rotate realistic 3D models with your mouse or touch, and use the controls to zoom.', '#anatomy-heading': 'Featured anatomy', '#audio-guide-btn': 'Listen to audio guide', '#audio-guide-status': 'Narration follows the selected language. The available voice depends on your device.', '#zoom-out': 'Zoom out', '#zoom-reset': 'Reset', '#zoom-in': 'Zoom in',
    '#sobre .section-head .eyebrow': 'About', '#sobre h2': 'About Jurassic Lab', '.about-grid p:first-child': 'An academic Systems Analysis and Development project at Estácio, exploring TypeScript, Vite, Tailwind and Three.js.', '.footer-text': 'Paleontology Museum and Educational Park', '.footer-nav a[href="#especies"]': 'Species', '.footer-nav a[href="#interacao"]': '3D interactions', '.footer-nav a[href="#sobre"]': 'About the collection',
  },
  es: {
    '#language-toggle span': 'ES', '.skip-link': 'Ir al contenido', '#primary-nav a[href="#especies"]': 'Especies', '#primary-nav a[href="#interacao"]': 'Interacciones', '#primary-nav a[href="#sobre"]': 'Acerca de',
    '.eyebrow': 'Museo y parque educativo', '#inicio h1': 'Viaja a la era de los dinosaurios', '#inicio .lead': 'Conoce especies reales, su época y tamaño, y observa un dinosaurio en movimiento 3D.', '#inicio .actions .btn-primary': 'Ver especies', '#inicio .actions .btn-ghost': 'Conocer al dinosaurio',
    '.trust li:nth-child(1) span': 'especies en el catálogo', '.trust li:nth-child(2) span': 'contenido educativo', '.trust li:nth-child(3) strong': 'Destacado', '#especies .section-head .eyebrow': 'Catálogo', '#especies h2': 'Especies', '#especies .section-intro': 'Filtra por época y selecciona una especie para abrir su ficha y visor.', '#status': 'Cargando especies...', '#error p': 'No se pudo cargar el catálogo.', '#retry': 'Intentar de nuevo',
    '#interacao .section-head .eyebrow': 'Visor', '#interacao .section-head h2': 'Interacción 3D', '#interacao .section-intro': 'Gira los modelos 3D con el ratón o el tacto y usa los controles para ampliar.', '#anatomy-heading': 'Anatomía destacada', '#audio-guide-btn': 'Escuchar audioguía', '#audio-guide-status': 'La narracion sigue el idioma seleccionado. La voz disponible depende de tu dispositivo.', '#zoom-out': 'Alejar', '#zoom-reset': 'Restablecer', '#zoom-in': 'Acercar',
    '#sobre .section-head .eyebrow': 'Acerca de', '#sobre h2': 'Sobre Jurassic Lab', '.about-grid p:first-child': 'Proyecto académico de Análisis y Desarrollo de Sistemas en Estácio, para estudiar TypeScript, Vite, Tailwind y Three.js.', '.footer-text': 'Museo y Parque Educativo de Paleontología', '.footer-nav a[href="#especies"]': 'Especies', '.footer-nav a[href="#interacao"]': 'Interacciones 3D', '.footer-nav a[href="#sobre"]': 'Sobre la colección',
  },
};

function applyLanguage(): void {
  document.documentElement.lang = language === 'pt' ? 'pt-BR' : language;
  languageToggle.setAttribute('aria-label', language === 'pt' ? 'Mudar idioma' : language === 'en' ? 'Change language' : 'Cambiar idioma');
  languageToggle.title = languageToggle.getAttribute('aria-label')!;
  for (const [selector, value] of Object.entries(translations[language])) {
    document.querySelectorAll<HTMLElement>(selector).forEach((element) => { element.textContent = value; });
  }
  audioButton.textContent = translations[language]['#audio-guide-btn'];
  audioPauseButton.textContent = audioPauseLabels[language].pause;
  audioPauseButton.setAttribute('aria-label', audioPauseLabels[language].pause);
  audioStatus.textContent = translations[language]['#audio-guide-status'];
  zoomOut.textContent = '−';
  zoomIn.textContent = '+';
  const zoomLabels = language === 'pt' ? ['Diminuir zoom', 'Aumentar zoom', 'Resetar']
    : language === 'en' ? ['Zoom out', 'Zoom in', 'Reset'] : ['Alejar', 'Acercar', 'Restablecer'];
  zoomOut.setAttribute('aria-label', zoomLabels[0]);
  zoomIn.setAttribute('aria-label', zoomLabels[1]);
  zoomReset.textContent = zoomLabels[2];
  zoomReset.setAttribute('aria-label', zoomLabels[2]);
  document.querySelector('.stage')?.setAttribute('aria-label', language === 'pt' ? 'Palco de visualização' : language === 'en' ? 'Viewing stage' : 'Escenario de visualización');
  document.querySelector('.panel')?.setAttribute('aria-label', language === 'pt' ? 'Ficha científica do espécime' : language === 'en' ? 'Specimen scientific profile' : 'Ficha científica del espécimen');
  if (specimens.length) {
    renderFilters();
    renderGrid();
  }
}

function formatMetric(value: number, unit: string): string {
  return value.toLocaleString('pt-BR', { maximumFractionDigits: value < 1 ? 2 : 1 }) + ' ' + unit;
}

function useFallbackOnImageError(image: HTMLImageElement): void {
  image.addEventListener('error', () => {
    image.src = `${import.meta.env.BASE_URL}assets/fallback.svg`;
  }, { once: true });
}

function applyZoom(): void {
  viewerImage.style.transform = `scale(${zoom.toFixed(2)})`;
  dinoScene?.setZoom(zoom);
  zoomIndicator.textContent = `${Math.round(zoom * 100)}%`;
}

function setZoom(next: number): void {
  zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, next));
  applyZoom();
}

function renderAnatomy(specimen: Specimen): void {
  anatomyEl.replaceChildren();
  for (const feature of specimen.hotspots) {
    const paragraph = document.createElement('p');
    const title = document.createElement('strong');
    title.textContent = `${feature.title}: `;
    paragraph.append(title, document.createTextNode(feature.description));
    anatomyEl.append(paragraph);
  }
}

function stopAudioGuide(message?: string): void {
  if (!audioUtterance) return;
  window.speechSynthesis.cancel();
  audioUtterance = null;
  audioPaused = false;
  audioButton.textContent = translations[language]['#audio-guide-btn'];
  audioButton.setAttribute('aria-pressed', 'false');
  audioPauseButton.disabled = true;
  audioPauseButton.textContent = audioPauseLabels[language].pause;
  audioPauseButton.setAttribute('aria-label', audioPauseLabels[language].pause);
  audioPauseButton.setAttribute('aria-pressed', 'false');
  if (message) audioStatus.textContent = message;
}

function toggleAudioPause(): void {
  if (!audioUtterance || !('speechSynthesis' in window)) return;

  if (audioPaused) {
    window.speechSynthesis.resume();
    audioPaused = false;
    audioPauseButton.textContent = audioPauseLabels[language].pause;
    audioPauseButton.setAttribute('aria-label', audioPauseLabels[language].pause);
    audioPauseButton.setAttribute('aria-pressed', 'false');
    audioStatus.textContent = language === 'pt' ? 'Narracao retomada.' : language === 'en' ? 'Narration resumed.' : 'Narracion reanudada.';
    return;
  }

  window.speechSynthesis.pause();
  audioPaused = true;
  audioPauseButton.textContent = audioPauseLabels[language].resume;
  audioPauseButton.setAttribute('aria-label', audioPauseLabels[language].resume);
  audioPauseButton.setAttribute('aria-pressed', 'true');
  audioStatus.textContent = language === 'pt' ? 'Narracao pausada.' : language === 'en' ? 'Narration paused.' : 'Narracion pausada.';
}

function playAudioGuide(): void {
  if (!('speechSynthesis' in window)) {
    audioStatus.textContent = language === 'pt' ? 'Este navegador nao oferece narracao de voz.' : language === 'en' ? 'This browser does not support speech narration.' : 'Este navegador no admite narracion por voz.';
    return;
  }

  if (audioUtterance) {
    stopAudioGuide(language === 'pt' ? 'Narracao interrompida.' : language === 'en' ? 'Narration stopped.' : 'Narracion detenida.');
    return;
  }

  const specimen = specimens.find((item) => item.id === currentId);
  if (!specimen) return;
  const era = language === 'en'
    ? (specimen.era.startsWith('Jur') ? 'Jurassic' : specimen.era.startsWith('Tri') ? 'Triassic' : 'Cretaceous')
    : language === 'es'
      ? (specimen.era.startsWith('Jur') ? 'Jurasico' : specimen.era.startsWith('Tri') ? 'Triasico' : 'Cretacico')
      : specimen.era;
  const diet = specimen.diet.toLowerCase().startsWith('herb')
    ? (language === 'en' ? 'herbivore' : language === 'es' ? 'herbivoro' : specimen.diet)
    : specimen.diet.toLowerCase().startsWith('pisc')
      ? (language === 'en' ? 'fish-eater' : language === 'es' ? 'piscivoro' : specimen.diet)
      : (language === 'en' ? 'carnivore' : language === 'es' ? 'carnivoro' : specimen.diet);
  const text = language === 'en'
    ? `${specimen.scientificName}. This dinosaur lived during the ${era} period. It was about ${specimen.lengthM} meters long, with an estimated mass of ${specimen.massT} tonnes. It was a ${diet}.`
    : language === 'es'
      ? `${specimen.scientificName}. Este dinosaurio vivio durante el periodo ${era}. Media aproximadamente ${specimen.lengthM} metros y su masa estimada era de ${specimen.massT} toneladas. Era ${diet}.`
      : `${specimen.scientificName}, conhecido como ${specimen.name}. Viveu no periodo ${specimen.era}. ${specimen.subtitle} Media aproximadamente ${formatMetric(specimen.lengthM, 'metros')} e sua massa estimada era ${formatMetric(specimen.massT, 'toneladas')}. Alimentacao: ${specimen.diet}. Ambiente: ${specimen.habitat}. Anatomia em destaque: ${specimen.hotspots.map((feature) => `${feature.title}. ${feature.description}`).join(' ')}`;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = language === 'pt' ? 'pt-BR' : language === 'en' ? 'en-US' : 'es-ES';
  utterance.rate = 0.92;
  const languageCode = utterance.lang.toLowerCase().split('-')[0];
  const voices = window.speechSynthesis.getVoices();
  utterance.voice = voices.find((voice) => voice.lang.toLowerCase() === utterance.lang.toLowerCase())
    ?? voices.find((voice) => voice.lang.toLowerCase().startsWith(languageCode))
    ?? null;
  utterance.onend = () => {
    if (audioUtterance !== utterance) return;
    audioUtterance = null;
    audioPaused = false;
    audioButton.textContent = translations[language]['#audio-guide-btn'];
    audioButton.setAttribute('aria-pressed', 'false');
    audioPauseButton.disabled = true;
    audioPauseButton.textContent = audioPauseLabels[language].pause;
    audioPauseButton.setAttribute('aria-label', audioPauseLabels[language].pause);
    audioPauseButton.setAttribute('aria-pressed', 'false');
    audioStatus.textContent = language === 'pt' ? 'Audio-guia concluido.' : language === 'en' ? 'Audio guide finished.' : 'Audioguia finalizada.';
  };
  utterance.onerror = () => {
    if (audioUtterance !== utterance) return;
    audioUtterance = null;
    audioPaused = false;
    audioButton.textContent = translations[language]['#audio-guide-btn'];
    audioButton.setAttribute('aria-pressed', 'false');
    audioPauseButton.disabled = true;
    audioPauseButton.textContent = audioPauseLabels[language].pause;
    audioPauseButton.setAttribute('aria-label', audioPauseLabels[language].pause);
    audioPauseButton.setAttribute('aria-pressed', 'false');
    audioStatus.textContent = language === 'pt' ? 'Nao foi possivel reproduzir a narracao.' : language === 'en' ? 'Could not play the narration.' : 'No se pudo reproducir la narracion.';
  };

  audioUtterance = utterance;
  audioPaused = false;
  audioButton.textContent = language === 'pt' ? 'Parar audio-guia' : language === 'en' ? 'Stop audio guide' : 'Detener audioguia';
  audioButton.setAttribute('aria-pressed', 'true');
  audioPauseButton.disabled = false;
  audioPauseButton.textContent = audioPauseLabels[language].pause;
  audioPauseButton.setAttribute('aria-label', audioPauseLabels[language].pause);
  audioPauseButton.setAttribute('aria-pressed', 'false');
  audioStatus.textContent = language === 'pt' ? `Narrando a ficha de ${specimen.name}.` : language === 'en' ? `Narrating ${specimen.scientificName}.` : `Narrando la ficha de ${specimen.scientificName}.`;
  window.speechSynthesis.speak(utterance);
}

function renderFilters(): void {
  const eras = ['Todas', ...Array.from(new Set(specimens.map((item) => item.era)))];
  filtersEl.replaceChildren();

  for (const era of eras) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `chip${era === 'Todas' ? ' is-active' : ''}`;
    button.dataset.era = era;
    button.textContent = era;
    button.setAttribute('aria-pressed', String(era === 'Todas'));
    button.addEventListener('click', () => {
      filtersEl.querySelectorAll<HTMLButtonElement>('.chip').forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      renderGrid(era);
    });
    filtersEl.append(button);
  }
}

function createCard(specimen: Specimen, onSelect: (id: string) => void): HTMLElement {
  const article = document.createElement('article');
  article.className = 'card';

  const image = document.createElement('img');
  useFallbackOnImageError(image);
  image.src = specimen.image;
  image.alt = specimen.alt;
  if (specimen.image.includes('/assets/species/') || specimen.image.includes('-paleoart.')) {
    image.classList.add('species-render');
  }
  image.loading = 'lazy';
  image.width = 400;
  image.height = 300;

  const body = document.createElement('div');
  body.className = 'card-body';

  const title = document.createElement('h3');
  title.textContent = specimen.name;

  const meta = document.createElement('p');
  meta.className = 'meta';
  meta.textContent = `${specimen.era} · ${specimen.diet} · ${formatMetric(specimen.lengthM, 'm')}`;

  const description = document.createElement('p');
  description.textContent = specimen.subtitle;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn btn-ghost btn-sm';
  button.textContent = language === 'pt' ? 'Ver no visualizador' : language === 'en' ? 'View in viewer' : 'Ver en el visor';
  button.addEventListener('click', () => onSelect(specimen.id));

  body.append(title, meta, description, button);
  article.append(image, body);
  return article;
}

function renderGrid(era: string = 'Todas'): void {
  const visible = specimens.filter((item) => era === 'Todas' || item.era === era);
  gridEl.replaceChildren();

  if (visible.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = language === 'pt' ? 'Nenhuma espécie nessa época.' : language === 'en' ? 'No species from this era.' : 'No hay especies de esta época.';
    gridEl.append(empty);
    return;
  }

  for (const specimen of visible) {
    gridEl.append(createCard(specimen, (id) => {
      currentId = id;
      selectSpecimen(id);
      document.querySelector('#interacao')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
  }
}

function renderSwitches(): void {
  switchesEl.replaceChildren();

  for (const specimen of specimens) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'specimen-switch';
    button.dataset.id = specimen.id;
    button.setAttribute('aria-pressed', String(specimen.id === currentId));
    button.textContent = specimen.name;
    button.addEventListener('click', () => selectSpecimen(specimen.id));
    switchesEl.append(button);
  }
}

function selectSpecimen(id: string): void {
  const specimen = specimens.find((item) => item.id === id) ?? specimens[0];
  if (!specimen) return;

  stopAudioGuide(language === 'pt' ? 'Narracao anterior interrompida.' : language === 'en' ? 'Previous narration stopped.' : 'Narracion anterior detenida.');
  currentId = specimen.id;
  stageLabel.textContent = `${hasDinoModel(specimen.variant) ? 'Modelo 3D' : 'Reconstrução'}: ${specimen.scientificName}`;
  specimenTitle.textContent = specimen.scientificName;
  specimenSubtitle.textContent = specimen.subtitle;
  specimenEra.textContent = specimen.era;
  specimenClade.textContent = specimen.clade;
  metricLength.textContent = formatMetric(specimen.lengthM, 'm');
  metricMass.textContent = formatMetric(specimen.massT, 't');
  metricDiet.textContent = specimen.diet;
  metricHabitat.textContent = specimen.habitat;
  renderAnatomy(specimen);
  viewerImage.src = specimen.image;
  viewerImage.alt = specimen.alt;
  viewerImage.classList.toggle(
    'species-render',
    specimen.image.includes('/assets/species/') || specimen.image.includes('-paleoart.'),
  );

  if (hasDinoModel(specimen.variant)) {
    viewerImage.classList.add('hidden');
    threeHost.classList.remove('hidden');
    try {
      if (dinoScene) dinoScene.setVariant(specimen.variant);
      else dinoScene = new DinoScene(threeHost, specimen.variant, () => {
        dinoScene?.dispose();
        dinoScene = null;
        threeHost.classList.add('hidden');
        viewerImage.classList.remove('hidden');
      });
      dinoScene.setZoom(zoom);
    } catch (error) {
      console.error('WebGL indisponível; exibindo a imagem da espécie.', error);
      dinoScene?.dispose();
      dinoScene = null;
      threeHost.classList.add('hidden');
      viewerImage.classList.remove('hidden');
    }
  } else {
    dinoScene?.dispose();
    dinoScene = null;
    threeHost.classList.add('hidden');
    viewerImage.classList.remove('hidden');
  }

  zoom = 1;
  applyZoom();
  renderSwitches();
}

function bindViewer(): void {
  useFallbackOnImageError(viewerImage);
  zoomIn.addEventListener('click', () => setZoom(zoom + ZOOM_STEP));
  zoomOut.addEventListener('click', () => setZoom(zoom - ZOOM_STEP));
  zoomReset.addEventListener('click', () => setZoom(MIN_ZOOM));
  audioButton.addEventListener('click', playAudioGuide);
  audioPauseButton.addEventListener('click', toggleAudioPause);

}

async function loadCatalog(): Promise<void> {
  errorEl.classList.add('hidden');
  statusEl.textContent = language === 'pt' ? 'Carregando espécies...' : language === 'en' ? 'Loading species...' : 'Cargando especies...';

  const result = await loadSpecimens();
  specimens = result.specimens;
  currentId = specimens[0]?.id ?? currentId;

  renderFilters();
  renderGrid('Todas');
  selectSpecimen(currentId);

  statusEl.textContent = result.source === 'api'
    ? (language === 'pt' ? `${specimens.length} espécies carregadas via API.` : language === 'en' ? `${specimens.length} species loaded from the API.` : `${specimens.length} especies cargadas desde la API.`)
    : (language === 'pt' ? `${specimens.length} espécies carregadas em modo local.` : language === 'en' ? `${specimens.length} species loaded locally.` : `${specimens.length} especies cargadas en modo local.`);
}

bindViewer();
languageToggle.addEventListener('click', () => {
  stopAudioGuide();
  language = language === 'pt' ? 'en' : language === 'en' ? 'es' : 'pt';
  applyLanguage();
});
retryEl.addEventListener('click', () => { void loadCatalog(); });
void loadCatalog();
