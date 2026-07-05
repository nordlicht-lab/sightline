import { useCallback, useEffect, useMemo, useState } from 'react';
import DetailPanel from './components/DetailPanel';
import MapView from './components/MapView';
import { DEFAULT_CENTER } from './lib/constants';
import type { ViewMode } from './lib/constants';
import { fetchElevation } from './lib/elevation';
import { parseUrlState, writeUrlState } from './lib/urlState';
import { visibilityDistanceM } from './lib/visibility';

function App() {
  const urlState = useMemo(() => parseUrlState(), []);

  const [lat, setLat] = useState(urlState.lat ?? DEFAULT_CENTER[0]);
  const [lng, setLng] = useState(urlState.lng ?? DEFAULT_CENTER[1]);
  const [terrainElevation, setTerrainElevation] = useState<number | null>(null);
  const [elevationLoading, setElevationLoading] = useState(false);
  const [elevationError, setElevationError] = useState<string | null>(null);
  const [heightAdjustment, setHeightAdjustment] = useState(urlState.heightAdjustment ?? 0);
  const [viewerHeight, setViewerHeight] = useState(urlState.viewerHeight ?? 0);
  const [useRefraction, setUseRefraction] = useState(urlState.useRefraction ?? false);
  const [mode, setMode] = useState<ViewMode>(urlState.mode ?? 'visible-from');

  const totalHeight = (terrainElevation ?? 0) + heightAdjustment;

  const radiusM = useMemo(() => {
    const pinHeight = Math.max(0, totalHeight);
    const eyeHeight = Math.max(0, viewerHeight);

    if (mode === 'visible-from') {
      return visibilityDistanceM(eyeHeight, pinHeight, useRefraction);
    }
    return visibilityDistanceM(pinHeight, eyeHeight, useRefraction);
  }, [mode, totalHeight, viewerHeight, useRefraction]);

  const radiusKm = radiusM / 1000;

  const loadElevation = useCallback(async (latitude: number, longitude: number) => {
    setElevationLoading(true);
    setElevationError(null);
    try {
      const elevation = await fetchElevation(latitude, longitude);
      setTerrainElevation(elevation);
    } catch {
      setTerrainElevation(null);
      setElevationError('Could not load elevation. Adjust height manually.');
    } finally {
      setElevationLoading(false);
    }
  }, []);

  useEffect(() => {
    loadElevation(lat, lng);
  }, [lat, lng, loadElevation]);

  useEffect(() => {
    writeUrlState({
      lat,
      lng,
      heightAdjustment,
      viewerHeight,
      useRefraction,
      mode,
    });
  }, [lat, lng, heightAdjustment, viewerHeight, useRefraction, mode]);

  const handleLocationChange = useCallback((newLat: number, newLng: number) => {
    setLat(newLat);
    setLng(newLng);
  }, []);

  return (
    <div className="app">
      <DetailPanel
        lat={lat}
        lng={lng}
        terrainElevation={terrainElevation}
        elevationLoading={elevationLoading}
        elevationError={elevationError}
        heightAdjustment={heightAdjustment}
        onHeightAdjustmentChange={setHeightAdjustment}
        onResetHeightAdjustment={() => setHeightAdjustment(0)}
        viewerHeight={viewerHeight}
        onViewerHeightChange={setViewerHeight}
        useRefraction={useRefraction}
        onRefractionChange={setUseRefraction}
        mode={mode}
        onModeChange={setMode}
        totalHeight={totalHeight}
        radiusKm={radiusKm}
      />
      <main className="map-area">
        <MapView
          lat={lat}
          lng={lng}
          radiusM={radiusM}
          onLocationChange={handleLocationChange}
        />
      </main>
    </div>
  );
}

export default App;
