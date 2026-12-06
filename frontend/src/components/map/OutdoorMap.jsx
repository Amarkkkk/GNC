
import {
  MapContainer,
  TileLayer,
  Popup,
  Marker,
  Circle,
  Polygon,
  useMap
} from "react-leaflet";

import { useEffect } from "react";

import "leaflet/dist/leaflet.css";

import { CAMPUS_BOUNDARY } from "../../config/campusGeoFence";

// --------------------------------------------------
// 1. FOLLOW USER LOCATION
// --------------------------------------------------

// This component automatically moves the map whenever
// the user's GPS location changes.

function FollowUser({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.panTo(
        [position.lat, position.lng],
        { animate: true }
      );
    }
  }, [position, map]);

  return null;
}

// --------------------------------------------------
// 2. OUTDOOR MAP COMPONENT
// --------------------------------------------------

export default function OutdoorMap({
  location,
  home,
  radius,
  simulationMode = false,
  onLocationChange,
  places = [],
  selectedDestination,
  onDestinationSelect
}) {

  // Use the user's current location as the initial map center.
  // If unavailable, use the first available destination.
  // Otherwise, use the first campus boundary point.
  const initialCenter = location
    ? [location.lat, location.lng]
    : places.length > 0
      ? [
          Number(places[0].latitude),
          Number(places[0].longitude)
        ]
      : [
          CAMPUS_BOUNDARY[0].lat,
          CAMPUS_BOUNDARY[0].lng
        ];

  return (
    <div className="h-full min-h-0 w-full">

      {/* ------------------------------------------
          3. MAP CONTAINER
          ------------------------------------------ */}

      <MapContainer
        center={initialCenter}
        zoom={18}
        style={{
          height: "100%",
          width: "100%"
        }}
      >

        {/* OpenStreetMap tiles used as the outdoor map */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* ------------------------------------------
            4. CAMPUS GEOFENCE POLYGON
            ------------------------------------------ */}

        {/* Draws the GNC campus boundary using the
            six GPS coordinates from campusGeoFence.js */}

        <Polygon
          positions={CAMPUS_BOUNDARY.map((point) => [
            point.lat,
            point.lng
          ])}
          pathOptions={{
            color: "blue",
            fillColor: "blue",
            fillOpacity: 0.15,
            weight: 3
          }}
        >
          <Popup>
            GNC Campus Boundary
          </Popup>
        </Polygon>

        {/* ------------------------------------------
            5. USER'S LIVE GPS LOCATION
            ------------------------------------------ */}

        {location && (
          <>
            <Marker
              position={[
                location.lat,
                location.lng
              ]}
              draggable={simulationMode}

              // Allow dragging the marker when testing
              // simulated GPS locations.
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
                  ? "Simulated GPS Location - Drag me!"
                  : "Your Current Location"}
                <br />
                Accuracy: {location.accuracy} meters
              </Popup>
            </Marker>

            {/* Automatically follow the user's movement */}
            {!simulationMode && (
              <FollowUser position={location} />
            )}

            {/* Show the estimated GPS accuracy area */}
            {!simulationMode &&
              location.accuracy > 0 && (
                <Circle
                  center={[
                    location.lat,
                    location.lng
                  ]}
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

        {/* ------------------------------------------
            6. OPTIONAL GEOFENCE CIRCLE
            ------------------------------------------ */}

        {/* Keep this if you still want to display
            an additional circular geofence.
            The polygon above represents the campus boundary. */}

        {home && radius && (
          <Circle
            center={[
              home.lat,
              home.lng
            ]}
            radius={radius}
            pathOptions={{
              color: "blue",
              fillColor: "blue",
              fillOpacity: 0.1
            }}
          />
        )}

        {/* ------------------------------------------
            7. DESTINATION MARKERS
            ------------------------------------------ */}

        {/* Display all places that have valid GPS coordinates.
            This includes building entrances and campus entrances. */}

        {places
          .filter((place) =>
            place.latitude !== null &&
            place.longitude !== null &&
            Number.isFinite(Number(place.latitude)) &&
            Number.isFinite(Number(place.longitude))
          )
          .map((place) => {

            const latitude = Number(place.latitude);
            const longitude = Number(place.longitude);

            const isSelected =
              selectedDestination?.id === place.id;

            return (
              <Marker
                key={place.id}
                position={[
                  latitude,
                  longitude
                ]}

                // Selecting a marker sets the destination
                // in the parent Navigation component.
                eventHandlers={{
                  click: () => {
                    onDestinationSelect?.(place);
                  }
                }}
              >
                <Popup>
                  <div>
                    <strong>
                      {place.place_name}
                    </strong>

                    <br />

                    Category: {place.category}

                    <br />

                    {place.description && (
                      <p>{place.description}</p>
                    )}

                    <button
                      onClick={() =>
                        onDestinationSelect?.(place)
                      }
                    >
                      {isSelected
                        ? "Selected Destination"
                        : "Select Destination"}
                    </button>
                  </div>
                </Popup>
              </Marker>
            );
          })}

        {/* ------------------------------------------
            8. SELECTED DESTINATION ARRIVAL RADIUS
            ------------------------------------------ */}

        {/* Draw a circle around the selected destination
            to visualize its arrival radius. */}

        {selectedDestination &&
          selectedDestination.latitude !== null &&
          selectedDestination.longitude !== null &&
          Number(selectedDestination.arrival_radius) > 0 && (
            <Circle
              center={[
                Number(selectedDestination.latitude),
                Number(selectedDestination.longitude)
              ]}
              radius={Number(
                selectedDestination.arrival_radius
              )}
              pathOptions={{
                color: "green",
                fillColor: "green",
                fillOpacity: 0.15,
                weight: 2
              }}
            />
          )}

      </MapContainer>

      {/* ------------------------------------------
          9. SELECTED DESTINATION INFORMATION
          ------------------------------------------ */}

      {/* Display the currently selected destination
          outside the map for easier visibility. */}

      {/* <div style={{ padding: "12px" }}>

        {selectedDestination ? (
          <div>
            <h3>Selected Destination</h3>

            <p>
              Name: {selectedDestination.place_name}
            </p>

            <p>
              Category: {selectedDestination.category}
            </p>

            <p>
              Arrival Radius:{" "}
              {selectedDestination.arrival_radius} meters
            </p>
          </div>
        ) : (
          <p>
            Select a building or entrance marker
            to choose your destination.
          </p>
        )}

      </div> */}

    </div>
  );
}
