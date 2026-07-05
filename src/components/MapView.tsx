import { useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Circle,
  useMapEvents,
  useMap,
} from 'react-leaflet';
import L from 'leaflet';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

const pinIcon = new L.Icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface MapViewProps {
  lat: number;
  lng: number;
  radiusM: number;
  onLocationChange: (lat: number, lng: number) => void;
}

function MapClickHandler({ onLocationChange }: { onLocationChange: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onLocationChange(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function circleBounds(lat: number, lng: number, radiusM: number): L.LatLngBounds {
  const latDelta = (radiusM / 6378137) * (180 / Math.PI);
  const lngDelta = latDelta / Math.cos((lat * Math.PI) / 180);
  return L.latLngBounds(
    [lat - latDelta, lng - lngDelta],
    [lat + latDelta, lng + lngDelta],
  );
}

function RecenterOnPin({ lat, lng, radiusM }: { lat: number; lng: number; radiusM: number }) {
  const map = useMap();

  useEffect(() => {
    if (radiusM > 0) {
      map.fitBounds(circleBounds(lat, lng, radiusM), { padding: [48, 48], maxZoom: 12 });
    } else {
      map.setView([lat, lng], map.getZoom(), { animate: true });
    }
  }, [lat, lng, map]); // radius intentionally excluded — avoid jarring refits while adjusting height

  return null;
}

export default function MapView({ lat, lng, radiusM, onLocationChange }: MapViewProps) {
  return (
    <MapContainer
      center={[lat, lng]}
      zoom={8}
      className="map-container"
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapClickHandler onLocationChange={onLocationChange} />
      <Marker position={[lat, lng]} icon={pinIcon} />
      <RecenterOnPin lat={lat} lng={lng} radiusM={radiusM} />
      {radiusM > 0 && (
        <Circle
          center={[lat, lng]}
          radius={radiusM}
          pathOptions={{
            color: '#5B7C99',
            fillColor: '#5B7C99',
            fillOpacity: 0.08,
            weight: 2,
          }}
        />
      )}
    </MapContainer>
  );
}
