import type { ViewMode } from '../lib/constants';
import { VIEWER_HEIGHT_PRESETS } from '../lib/constants';
import { formatDistance } from '../lib/visibility';

interface DetailPanelProps {
  lat: number;
  lng: number;
  terrainElevation: number | null;
  elevationLoading: boolean;
  elevationError: string | null;
  heightAdjustment: number;
  onHeightAdjustmentChange: (value: number) => void;
  onResetHeightAdjustment: () => void;
  viewerHeight: number;
  onViewerHeightChange: (value: number) => void;
  useRefraction: boolean;
  onRefractionChange: (value: boolean) => void;
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  totalHeight: number;
  radiusKm: number;
}

function NumberInput({
  id,
  label,
  value,
  onChange,
  unit,
  min = 0,
  step = 1,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  unit: string;
  min?: number;
  step?: number;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input-row">
        <input
          id={id}
          type="number"
          value={Number.isFinite(value) ? value : 0}
          min={min}
          step={step}
          onChange={(e) => {
            const n = parseFloat(e.target.value);
            onChange(Number.isNaN(n) ? 0 : n);
          }}
        />
        <span className="unit">{unit}</span>
      </div>
    </div>
  );
}

export default function DetailPanel({
  lat,
  lng,
  terrainElevation,
  elevationLoading,
  elevationError,
  heightAdjustment,
  onHeightAdjustmentChange,
  onResetHeightAdjustment,
  viewerHeight,
  onViewerHeightChange,
  useRefraction,
  onRefractionChange,
  mode,
  onModeChange,
  totalHeight,
  radiusKm,
}: DetailPanelProps) {
  const viewerLabel =
    mode === 'visible-from'
      ? 'Viewer eye height'
      : 'Target height at horizon';

  const viewerHint =
    mode === 'visible-from'
      ? 'Height of the observer looking toward the pin.'
      : 'Height of objects the pin can see at the circle edge.';

  return (
    <aside className="detail-panel">
      <header className="panel-header">
        <h1>Sightline</h1>
        <p className="subtitle">Horizon visibility on a spherical Earth</p>
      </header>

      <section className="panel-section">
        <h2>Location</h2>
        <p className="coords">
          {lat.toFixed(4)}° {lat >= 0 ? 'N' : 'S'},{' '}
          {Math.abs(lng).toFixed(4)}° {lng >= 0 ? 'E' : 'W'}
        </p>
        <p className="hint">Click the map to move the pin.</p>
      </section>

      <section className="panel-section">
        <h2>Pin height</h2>
        <div className="stat-row">
          <span className="stat-label">Terrain elevation</span>
          <span className="stat-value">
            {elevationLoading && 'Loading…'}
            {!elevationLoading && elevationError && '—'}
            {!elevationLoading && !elevationError && terrainElevation !== null && (
              <>{terrainElevation.toLocaleString()} m</>
            )}
          </span>
        </div>
        {elevationError && <p className="error-text">{elevationError}</p>}

        <NumberInput
          id="height-adj"
          label="Height adjustment"
          value={heightAdjustment}
          onChange={onHeightAdjustmentChange}
          unit="m"
          step={1}
        />
        <p className="hint">Add structure height (e.g. tower) on top of terrain.</p>
        <button type="button" className="btn-secondary" onClick={onResetHeightAdjustment}>
          Reset adjustment
        </button>

        <div className="stat-row highlight">
          <span className="stat-label">Total pin height</span>
          <span className="stat-value">{totalHeight.toLocaleString()} m</span>
        </div>
      </section>

      <section className="panel-section">
        <h2>View mode</h2>
        <div className="mode-toggle">
          <button
            type="button"
            className={mode === 'visible-from' ? 'active' : ''}
            onClick={() => onModeChange('visible-from')}
          >
            Visible from
          </button>
          <button
            type="button"
            className={mode === 'can-see' ? 'active' : ''}
            onClick={() => onModeChange('can-see')}
          >
            Can see
          </button>
        </div>
        <p className="hint mode-hint">
          {mode === 'visible-from'
            ? 'Shows where the pin can be seen from, at the chosen viewer height.'
            : 'Shows how far the pin can see outward, to targets at the chosen height.'}
        </p>
      </section>

      <section className="panel-section">
        <h2>{viewerLabel}</h2>
        <NumberInput
          id="viewer-height"
          label="Custom height"
          value={viewerHeight}
          onChange={onViewerHeightChange}
          unit="m"
          step={0.1}
        />
        <p className="hint">{viewerHint}</p>
        <div className="presets">
          {VIEWER_HEIGHT_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className={viewerHeight === preset.value ? 'preset active' : 'preset'}
              onClick={() => onViewerHeightChange(preset.value)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </section>

      <section className="panel-section">
        <label className="toggle-row">
          <input
            type="checkbox"
            checked={useRefraction}
            onChange={(e) => onRefractionChange(e.target.checked)}
          />
          <span>Atmospheric refraction</span>
        </label>
        <p className="hint">Extends visibility by ~14% using the 4/3 Earth-radius model.</p>
      </section>

      <section className="panel-section result">
        <h2>Visibility radius</h2>
        <p className="radius-value">{formatDistance(radiusKm)}</p>
        <p className="hint disclaimer">
          Assumes clear line of sight over curved Earth. Terrain, buildings, and weather may
          block actual views.
        </p>
      </section>
    </aside>
  );
}
