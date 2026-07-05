import type { ViewMode } from './constants';

export interface AppState {
  lat: number;
  lng: number;
  heightAdjustment: number;
  viewerHeight: number;
  useRefraction: boolean;
  mode: ViewMode;
}

export function parseUrlState(): Partial<AppState> {
  const params = new URLSearchParams(window.location.search);
  const result: Partial<AppState> = {};

  const lat = params.get('lat');
  const lng = params.get('lng');
  if (lat !== null && lng !== null) {
    const latN = parseFloat(lat);
    const lngN = parseFloat(lng);
    if (!Number.isNaN(latN) && !Number.isNaN(lngN)) {
      result.lat = latN;
      result.lng = lngN;
    }
  }

  const adj = params.get('adj');
  if (adj !== null) {
    const n = parseFloat(adj);
    if (!Number.isNaN(n)) result.heightAdjustment = n;
  }

  const vh = params.get('vh');
  if (vh !== null) {
    const n = parseFloat(vh);
    if (!Number.isNaN(n) && n >= 0) result.viewerHeight = n;
  }

  const ref = params.get('ref');
  if (ref === '1') result.useRefraction = true;
  if (ref === '0') result.useRefraction = false;

  const mode = params.get('mode');
  if (mode === 'visible-from' || mode === 'can-see') result.mode = mode;

  return result;
}

export function writeUrlState(state: AppState): void {
  const params = new URLSearchParams();
  params.set('lat', state.lat.toFixed(5));
  params.set('lng', state.lng.toFixed(5));
  if (state.heightAdjustment !== 0) {
    params.set('adj', String(state.heightAdjustment));
  }
  if (state.viewerHeight !== 0) {
    params.set('vh', String(state.viewerHeight));
  }
  if (state.useRefraction) {
    params.set('ref', '1');
  }
  if (state.mode !== 'visible-from') {
    params.set('mode', state.mode);
  }

  const query = params.toString();
  const url = query ? `${window.location.pathname}?${query}` : window.location.pathname;
  window.history.replaceState(null, '', url);
}
