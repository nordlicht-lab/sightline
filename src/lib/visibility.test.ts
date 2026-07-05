import { describe, expect, it } from 'vitest';
import { horizonDistanceM, visibilityDistanceM } from './visibility';

describe('visibility', () => {
  it('returns 0 horizon for zero or negative height', () => {
    expect(horizonDistanceM(0, false)).toBe(0);
    expect(horizonDistanceM(-5, false)).toBe(0);
  });

  it('computes geometric horizon for human eye height', () => {
    const d = horizonDistanceM(1.8, false);
    expect(d).toBeGreaterThan(4000);
    expect(d).toBeLessThan(5500);
  });

  it('extends horizon with refraction', () => {
    const geom = horizonDistanceM(100, false);
    const refr = horizonDistanceM(100, true);
    expect(refr).toBeGreaterThan(geom);
    expect(refr / geom).toBeCloseTo(Math.sqrt(4 / 3), 2);
  });

  it('computes two-point visibility for Pico-like mountain from sea level', () => {
    const d = visibilityDistanceM(0, 2351, false);
    const dKm = d / 1000;
    expect(dKm).toBeGreaterThan(170);
    expect(dKm).toBeLessThan(185);
  });

  it('extends visibility when viewer is at airplane altitude', () => {
    const sea = visibilityDistanceM(0, 2351, false);
    const plane = visibilityDistanceM(10_000, 2351, false);
    expect(plane).toBeGreaterThan(sea);
  });
});
