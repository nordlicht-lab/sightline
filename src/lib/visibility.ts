import { EARTH_RADIUS_M, REFRACTION_FACTOR } from './constants';

function effectiveRadius(useRefraction: boolean): number {
  return useRefraction ? EARTH_RADIUS_M * REFRACTION_FACTOR : EARTH_RADIUS_M;
}

/** Distance to the geometric horizon from a point at `heightM` above the surface. */
export function horizonDistanceM(heightM: number, useRefraction: boolean): number {
  if (heightM <= 0) return 0;
  const R = effectiveRadius(useRefraction);
  return Math.sqrt(2 * R * heightM + heightM * heightM);
}

/**
 * Maximum line-of-sight distance between an observer at `observerHeightM`
 * and a target at `targetHeightM`, both measured above local sea level.
 */
export function visibilityDistanceM(
  observerHeightM: number,
  targetHeightM: number,
  useRefraction: boolean,
): number {
  return (
    horizonDistanceM(observerHeightM, useRefraction) +
    horizonDistanceM(targetHeightM, useRefraction)
  );
}

export function formatDistance(km: number): string {
  if (km >= 100) return `${Math.round(km)} km`;
  if (km >= 10) return `${km.toFixed(1)} km`;
  if (km >= 1) return `${km.toFixed(2)} km`;
  return `${Math.round(km * 1000)} m`;
}
