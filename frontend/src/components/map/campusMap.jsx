import { MapContainer, ImageOverlay, CircleMarker, Tooltip } from "react-leaflet";

import L from "leaflet";

import { MAP_HEIGHT, MAP_WIDTH } from "../../config/mapConfig";

import "leaflet/dist/leaflet.css"
import CoordinatePicker from "../general/coordinatePicker";
import { useState } from "react";

import schoolImage from "/maps/school.jpg";

function CampusMap(){

    const [selectedPoint, setSelectedPoint] = useState(null);

    const mapBounds = [
        [0, 0],
        [MAP_HEIGHT, MAP_WIDTH]
    ];

    return (
        <div>
            <h2>gnc picker</h2>

            <MapContainer
                crs={L.CRS.Simple}
                center={[
                    MAP_HEIGHT/2,
                    MAP_WIDTH/2
                ]}
                zoom={-1}
                minZoom={-2}
                maxZoom={2}
                style={{
                    width: "600px",
                    height: "600px"
                }}
            >
                <ImageOverlay 
                    url={schoolImage}
                    bounds={mapBounds}
                />
                {/** detect map clicks */}
                <CoordinatePicker 
                    onCoordinateSelect={setSelectedPoint}
                />

                {/** display seleceted point */}
                { selectedPoint && (
                    <CircleMarker
                        center={[
                            MAP_HEIGHT - selectedPoint.y,
                            selectedPoint.x
                        ]}
                        radius={8}
                        pathOptions={{
                            color: "blue",
                            fillColor: "blue",
                            fillOpacity: 1
                        }}
                    >
                        <Tooltip>
                            X: {selectedPoint.x},
                            Y: {selectedPoint.y}
                        </Tooltip>
                    </CircleMarker>
                )
                }
            </MapContainer>
            {/**Display coordinates */}
            {selectedPoint &&(
                <div>
                    <h3>Selected Coordinates</h3>
                    <p>X: {selectedPoint.x}</p>
                    <p>Y: {selectedPoint.y}</p>
                </div>
            )}
        </div>
    );
}

export default CampusMap;