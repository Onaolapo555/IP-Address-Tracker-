import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";

// CRITICAL: Leaflet styles must be loaded or the layout breaks completely
import "leaflet/dist/leaflet.css";

// FIX: Fixes the default blue pin marker graphic pathing error in React bundlers
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// Component to handle smooth panning/scrolling to new locations when coordinates update
function RecenterMap({ lat, lng }) {
  const map = useMap();

  useEffect(() => {
    if (lat && lng) {
      map.setView([lat, lng], 13, { animate: true });
    }
  }, [lat, lng, map]);

  return null;
}

export default function MapView({ lat, lng }) {
  const position = [lat || 51.505, lng || -0.09];

  return (
    <div className="w-full h-full min-h-125" style={{ isolation: 'isolate' }}>
      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom={true} 
        dragging={true}        
        className="w-full h-full"
        style={{ height: "100%", width: "100%" }} 
      >
        {/* CHANGED: Swapped tile URL to CartoDB Light (Positron) for a clean light mode look */}
        <TileLayer
  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
/>
        
        <RecenterMap lat={lat} lng={lng} />
        {lat && lng && <Marker position={[lat, lng]} />}
      </MapContainer>
    </div>
  );
}