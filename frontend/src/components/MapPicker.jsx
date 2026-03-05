import { MapContainer, Marker, TileLayer, useMapEvents } from 'react-leaflet';

function LocationSelector({ isInteractive, onSelect }) {
  useMapEvents({
    click(event) {
      if (!isInteractive) return;
      onSelect({ lat: event.latlng.lat, lng: event.latlng.lng });
    },
  });

  return null;
}

function MapPicker({
  latitude,
  longitude,
  isInteractive = true,
  onSelect,
}) {
  const position = [latitude, longitude];

  return (
    <div className="map-frame">
      <MapContainer center={position} zoom={12} className="map-surface" scrollWheelZoom={isInteractive}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker
          draggable={isInteractive}
          position={position}
          eventHandlers={{
            dragend: (event) => {
              if (!isInteractive) return;
              const marker = event.target;
              const nextPosition = marker.getLatLng();
              onSelect({ lat: nextPosition.lat, lng: nextPosition.lng });
            },
          }}
        />
        <LocationSelector isInteractive={isInteractive} onSelect={onSelect} />
      </MapContainer>
    </div>
  );
}

export default MapPicker;
