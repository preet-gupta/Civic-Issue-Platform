import L from 'leaflet';
import { MapContainer, Marker, Popup, TileLayer, useMapEvents } from 'react-leaflet';
import { DEFAULT_MAP_CENTER } from '../../utils/constants';

// Custom SVG pin avoids Vite's broken default Leaflet marker image path issue
const civicPinIcon = L.divIcon({
  className: '',
  html: `<div style="display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:9999px;background:#0f766e;border:3px solid #ffffff;box-shadow:0 4px 12px rgba(15,23,42,0.35);">
    <div style="width:8px;height:8px;border-radius:9999px;background:#ffffff;"></div>
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -18],
});

function LocationClickHandler({ onSelect }) {
  useMapEvents({
    click(e) {
      onSelect(Number(e.latlng.lat.toFixed(5)), Number(e.latlng.lng.toFixed(5)));
    },
  });
  return null;
}

export default function IssueMap({
  lat = DEFAULT_MAP_CENTER[0],
  lng = DEFAULT_MAP_CENTER[1],
  label = 'Pinned location',
  interactive = false,
  onLocationChange,
  heightClass = 'h-64',
}) {
  const position = [lat, lng];

  return (
    <div className={`overflow-hidden rounded-xl border border-slate-200 ${heightClass}`}>
      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom={interactive}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {interactive && onLocationChange && (
          <LocationClickHandler onSelect={onLocationChange} />
        )}
        <Marker position={position} icon={civicPinIcon}>
          <Popup>
            <div className="text-xs font-medium text-slate-800">{label}</div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
