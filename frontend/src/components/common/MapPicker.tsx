/**
 * Interactive Leaflet map for picking a temple's latitude/longitude.
 */
import { useCallback, useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";
import { GeoSearchControl, OpenStreetMapProvider } from "leaflet-geosearch";

// Fix for default Leaflet marker icons not loading
const markerIcon = L.icon({
  iconUrl: markerIconPng,
  shadowUrl: markerShadowPng,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

interface MapPickerProps {
  latitude: number;
  longitude: number;
  onChange: (lat: number, lng: number) => void;
  onAddressFound?: (address: any) => void;
  height?: number;
}

function SearchControl({ 
  onSelect, 
  onAddressFound 
}: { 
  onSelect: (lat: number, lng: number) => void;
  onAddressFound?: (address: any) => void;
}) {
  const map = useMapEvents({});

  useEffect(() => {
    const provider = new OpenStreetMapProvider();

    const searchControl = new (GeoSearchControl as any)({
      provider,
    });

    map.addControl(searchControl);

    map.on("geosearch/showlocation", (result: any) => {
      const { x, y } = result.location;

      map.setView([y, x], 16);
      onSelect(y, x);

      if (onAddressFound) {
        onAddressFound(result.location);
      }
    });

    return () => {
      map.removeControl(searchControl);
    };
  }, [map, onSelect, onAddressFound]);

  return null;
}

function MapContent({ 
  position, 
  onSelect 
}: { 
  position: [number, number], 
  onSelect: (lat: number, lng: number) => void 
}) {
  useMapEvents({
    click(event) {
      onSelect(event.latlng.lat, event.latlng.lng);
    },
  });

  return (
    <Marker
      position={position}
      icon={markerIcon}
      draggable
      eventHandlers={{
        dragend: (event) => {
          const marker = event.target as L.Marker;
          const { lat, lng } = marker.getLatLng();
          onSelect(lat, lng);
        },
      }}
    />
  );
}

export function MapPicker({ latitude, longitude, onChange, onAddressFound, height = 320 }: MapPickerProps) {
  const [position, setPosition] = useState<[number, number]>([latitude || 20.5937, longitude || 78.9629]);

  const handleSelect = useCallback((lat: number, lng: number) => {
    setPosition([lat, lng]);
    onChange(lat, lng);
  }, [onChange]);

  return (
    <div style={{ height }} className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700">
      <MapContainer center={position} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <SearchControl
          onSelect={handleSelect}
          onAddressFound={onAddressFound}
        />
        <MapContent
          position={position}
          onSelect={handleSelect}
        />
      </MapContainer>
    </div>
  );
}