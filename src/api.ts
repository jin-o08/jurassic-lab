import { SPECIMENS } from './data';
import type { Specimen } from './types';

const API_URL = import.meta.env.VITE_API_URL ?? '/api/specimens';
const TIMEOUT_MS = 4000;

export interface SpecimenListResponse {
  specimens: Specimen[];
}

export interface LoadResult {
  specimens: Specimen[];
  source: 'api' | 'local';
}

function isSpecimen(value: unknown): value is Specimen {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Partial<Specimen>;
  return typeof candidate.id === 'string'
    && typeof candidate.name === 'string'
    && typeof candidate.image === 'string'
    && Array.isArray(candidate.hotspots);
}

export async function loadSpecimens(): Promise<LoadResult> {
  try {
    const response = await fetch(API_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) throw new Error('HTTP ' + response.status);

    const data: unknown = await response.json();
    const raw = Array.isArray(data) ? data : (data as SpecimenListResponse | null)?.specimens;
    if (!Array.isArray(raw) || raw.length === 0 || !raw.every(isSpecimen)) {
      throw new Error('Formato inesperado da API');
    }

    return { specimens: raw, source: 'api' };
  } catch (error) {
    console.warn('API indisponível; usando catálogo local.', error);
    return { specimens: SPECIMENS, source: 'local' };
  }
}