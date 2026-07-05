# Sightline

Calculate horizon visibility on a spherical Earth. Place a pin on the map, adjust heights, and see the radius from which a point can be viewed — or how far it can see outward.

**Live site:** https://nordlicht-lab.github.io/sightline/

## Features

- Interactive map (OpenStreetMap + Leaflet, no API key)
- Automatic terrain elevation lookup (Open-Meteo)
- Height adjustment for structures (towers, etc.)
- Two view modes: **Visible from** and **Can see**
- Viewer/target height presets (sea level, human eye, airplane, …)
- Optional atmospheric refraction (4/3 Earth-radius model)
- Shareable URLs with encoded state

## Development

```bash
npm install
npm run dev
```

## Deploy

GitHub Pages deploys automatically on push to `main` via GitHub Actions.

Manual build:

```bash
npm run build
```

Output is in `dist/`.

## Physics

Uses the standard geometric horizon formula on a sphere:

```
d = √(2Rh + h²)
```

For visibility between observer height `h₁` and target height `h₂`:

```
D = d(h₁) + d(h₂)
```

With atmospheric refraction enabled, Earth radius is multiplied by 4/3.

Assumes clear line of sight — no terrain or building obstructions.
