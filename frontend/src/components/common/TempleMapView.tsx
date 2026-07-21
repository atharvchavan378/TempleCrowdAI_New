/**
 * Read-only Leaflet map showing a temple's location with a popup and a
 * "Get Directions" link that opens Google Maps navigation.
 */

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";
import { FiNavigation } from "react-icons/fi";

const markerIcon = L.icon({
  iconUrl: markerIconPng,
  shadowUrl: markerShadowPng,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

interface TempleMapViewProps {
  latitude: number;
  longitude: number;
  templeName: string;
  address: string;
  height?: number;
}

export function TempleMapView({ latitude, longitude, templeName, address, height = 320 }: TempleMapViewProps) {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

  return (
    <div>
      <div
        style={{ height }}
        className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700"
      >
        <MapContainer center={[latitude, longitude]} zoom={15} style={{ height: "100%", width: "100%" }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[latitude, longitude]} icon={markerIcon}>
            <Popup>
              <strong>{templeName}</strong>
              <br />
              {address}
            </Popup>
          </Marker>
        </MapContainer>
      </div>
      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-700 transition-colors"
      >
        <FiNavigation size={16} />
        Get Directions
      </a>
    </div>
  );
}
