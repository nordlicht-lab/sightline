export const EARTH_RADIUS_M = 6_371_000;

/** Standard atmospheric refraction factor (4/3 Earth radius model). */
export const REFRACTION_FACTOR = 4 / 3;

export type ViewMode = 'visible-from' | 'can-see';

export const VIEWER_HEIGHT_PRESETS = [
  { label: 'Sea level', value: 0 },
  { label: 'Human eye (1.8 m)', value: 1.8 },
  { label: 'Building roof (30 m)', value: 30 },
  { label: 'Airplane (10,000 m)', value: 10_000 },
] as const;

export const DEFAULT_CENTER: [number, number] = [38.4689, -28.3997];
export const DEFAULT_ZOOM = 8;
