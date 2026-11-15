
import {
  MapContainer,
  TileLayer,
  Popup,
  Marker,
  Circle,
  useMap
} from "react-leaflet";

import { useEffect } from "react";

// Automatically center the map on the user's position
function FollowUser({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.panTo(
        [position.lat, position.lng],
        { animate: true }
      );
    }
  }, [position?.lat, position?.lng, map]);

  return null;
}

export default function OutdoorMap({
  location,
  home,
  radius,
  simulationMode = false,
  onLocationChange
}) {
  return (
    <MapContainer
      center={
        location
          ? [location.lat, location.lng]
          : [14.5995, 120.9842]
      }
      zoom={18}
      style={{ height: "600px", width: "100%" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url=""
      />

      {location && (
        <>
          <Marker
            position={[location.lat, location.lng]}
            draggable={simulationMode}
            eventHandlers={{
              dragend: (event) => {
                const marker = event.target;
                const newPosition = marker.getLatLng();

                if (onLocationChange) {
                  onLocationChange({
                    ...location,
                    lat: newPosition.lat,
                    lng: newPosition.lng
                  });
                }
              }
            }}
          >
            <Popup>
              {simulationMode
                ? "Simulated location - Drag me!"
                : "Your live GPS location"}
            </Popup>
          </Marker>

          {/* Follow current location */}
          <FollowUser position={location} />

          {/* GPS accuracy indicator */}
          {!simulationMode && location.accuracy && (
            <Circle
              center={[location.lat, location.lng]}
              radius={location.accuracy}
              pathOptions={{
                color: "orange",
                fillColor: "orange",
                fillOpacity: 0.12
              }}
            />
          )}
        </>
      )}

      {/* Geofence boundary */}
      {home && (
        <Circle
          center={[home.lat, home.lng]}
          radius={radius}
          pathOptions={{
            color: "blue",
            fillColor: "blue",
            fillOpacity: 0.1
          }}
        />
      )}
    </MapContainer>
  );
}
