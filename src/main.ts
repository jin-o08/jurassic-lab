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
const audioStatus = document.querySelector<HTMLParagraphElement>('#audio-guide-status')!;
const zoomIn = document.querySelector<HTMLButtonElement>('#zoom-in')!;
const zoomOut = document.querySelector<HTMLButtonElement>('#zoom-out')!;
const zoomReset = document.querySelector<HTMLButtonElement>('#zoom-reset')!;
const menuToggle = document.querySelector<HTMLButtonElement>('#menu-toggle')!;
const primaryNav = document.querySelector<HTMLElement>('#primary-nav')!;
let specimens: Specimen[] = [];
let currentId = 'spinosaurus';
let zoom = 1;
let dinoScene: DinoScene | null = null;
let audioUtterance: SpeechSynthesisUtterance | null = null;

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
  audioButton.textContent = 'Ouvir áudio-guia';
  audioButton.setAttribute('aria-pressed', 'false');
  if (message) audioStatus.textContent = message;
}

function playAudioGuide(): void {
  if (!('speechSynthesis' in window)) {
    audioStatus.textContent = 'Este navegador não oferece narração de voz.';
    return;
  }

  if (audioUtterance) {
    stopAudioGuide('Narração interrompida.');
    return;
  }

  const specimen = specimens.find((item) => item.id === currentId);
  if (!specimen) return;

  const anatomy = specimen.hotspots
    .map((feature) => `${feature.title}. ${feature.description}`)
    .join(' ');
  const text = `${specimen.scientificName}, conhecido como ${specimen.name}. Viveu no período ${specimen.era}. ${specimen.subtitle} Media aproximadamente ${formatMetric(specimen.lengthM, 'metros')} e sua massa estimada era ${formatMetric(specimen.massT, 'toneladas')}. Alimentação: ${specimen.diet}. Ambiente: ${specimen.habitat}. Anatomia em destaque: ${anatomy}`;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'pt-BR';
  utterance.rate = 0.92;
  utterance.onend = () => {
    if (audioUtterance !== utterance) return;
    audioUtterance = null;
    audioButton.textContent = 'Ouvir áudio-guia';
    audioButton.setAttribute('aria-pressed', 'false');
    audioStatus.textContent = 'Áudio-guia concluído.';
  };
  utterance.onerror = () => {
    if (audioUtterance !== utterance) return;
    audioUtterance = null;
    audioButton.textContent = 'Ouvir áudio-guia';
    audioButton.setAttribute('aria-pressed', 'false');
    audioStatus.textContent = 'Não foi possível reproduzir a narração.';
  };

  audioUtterance = utterance;
  audioButton.textContent = 'Parar áudio-guia';
  audioButton.setAttribute('aria-pressed', 'true');
  audioStatus.textContent = `Narrando a ficha de ${specimen.name}.`;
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
  button.textContent = 'Ver no visualizador';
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
    empty.textContent = 'Nenhuma espécie nessa época.';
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

  stopAudioGuide('A narração anterior foi interrompida.');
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

}

function bindMenu(): void {
  menuToggle.addEventListener('click', () => {
    const open = primaryNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
    });
  });
}

async function loadCatalog(): Promise<void> {
  errorEl.classList.add('hidden');
  statusEl.textContent = 'Carregando espécies...';

  const result = await loadSpecimens();
  specimens = result.specimens;
  currentId = specimens[0]?.id ?? currentId;

  renderFilters();
  renderGrid('Todas');
  selectSpecimen(currentId);

  statusEl.textContent = result.source === 'api'
    ? `${specimens.length} espécies carregadas via API.`
    : `${specimens.length} espécies carregadas em modo local.`;
}

bindMenu();
bindViewer();
retryEl.addEventListener('click', () => { void loadCatalog(); });
void loadCatalog();
