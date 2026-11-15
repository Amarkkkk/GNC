import {useState} from "react";

import {MapContainer, ImageOverlay, Marker, Polyline, useMapEvents} from "react-leaflet";

import * as L from "leaflet";

import "leaflet/dist/leaflet.css";

import {mapNodes} from "../../data/mapData";

// image dimensions

const MAP_WIDTH = 1000;
const MAP_HEIGHT = 700;

// Convert image coordinates into Leaflet coordinates.
// Leaflet's vertical axis is reversed compared with image pixels.
function toLeafletPosition(node){
    return [
        MAP_HEIGHT - node.y,
        node.x
    ];
}

//create different marker appearances.
function createIcon(type){
    const colors = {
        entrance: "#16a34a",
        corridor: "#64748b",
        intersection: "#f59e0b",
        office: "#2563eb",
        classroom: "#9333ea",
        stairs: "#ea580c"
    };

    const color = colors[type] || "#2563eb";

    return L.divIcon({
        className: "",
        html: `
        <div style="
            width: 15px;
            height: 15px;
            background: ${color};
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 0 5px #555;
        "></div>
        `,
        iconSize: [21, 21],
        iconAnchor: [10, 10]
    });
}

// detect clicks on map to get coordinates
function CoordinateCapture({onMapClick}) {
    useMapEvents({
        click(event){
            const x = Math.round(event.latlng.lng);
            const y = Math.round(MAP_HEIGHT - event.latlng.lat);

            onMapClick({x, y});
        }
    });

    return null;
}

export default function SchoolMap({
    route, destination, onMapClick
}) {
    // convert rute nodes to leaflet position
    const routePositions = route ? route.map(toLeafletPosition) : [];

    return (
        <div className="map-wrapper">
            <MapContainer
                crs = {L.CRS.Simple}
                center = {[350, 350]}
                zoom = {-1}
                minZoom = {-2}
                maxZoom = {2}
                style = {{width: "100%", height: "600px"}}
            >
                {/*display the school image as the map background */}
                <ImageOverlay
                    url = "/maps/gnc-placeholder.svg"
                    bounds = {[[0, 0], [MAP_HEIGHT, MAP_WIDTH]]}
                    />
                {/* Capture X and Y coordinates. */}
                <CoordinateCapture onMapClick={onMapClick} />

                {/* Display all navigation nodes. */}
                {mapNodes.map(node => (
                    <Marker
                        key = {node.id}
                        position = {toLeafletPosition(node)}
                        icon = {createIcon(node.type)}
                    >
                         {/* Display location information. */}
                        <></>
                    </Marker>
                ))}
                {/* Highlight the selected destination. */}
                {destination && (
                    <Marker
                        position = {toLeafletPosition(destination)}
                        icon = {createIcon("office")}
                    />
                )}

                {/* Draw the shortest navigation route. */}

                {route && (
                    <Polyline
                        positions = {routePositions}
                        pathOptions = {{color: "#2563eb", weight: 6, opacity: 0.85}}
                    />
                )}
            </MapContainer>
        </div>
    );
}