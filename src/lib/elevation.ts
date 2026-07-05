export async function fetchElevation(lat: number, lng: number): Promise<number> {
  const url = `https://api.open-meteo.com/v1/elevation?latitude=${lat}&longitude=${lng}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch elevation');
  }
  const data = (await response.json()) as { elevation: number[] };
  const elevation = data.elevation?.[0];
  if (elevation === undefined || Number.isNaN(elevation)) {
    throw new Error('Invalid elevation response');
  }
  return Math.round(elevation);
}
