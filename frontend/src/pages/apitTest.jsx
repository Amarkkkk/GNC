
import { useEffect, useState } from 'react';

import {
    MapContainer,
    ImageOverlay
} from 'react-leaflet';

import L from 'leaflet';

import 'leaflet/dist/leaflet.css';

import { getMapLayers } from '../services/campusAPI';

const MAP_WIDTH = 828;
const MAP_HEIGHT = 795;

const bounds = [
    [0, 0],
    [MAP_HEIGHT, MAP_WIDTH]
];

function CampusMap() {
    const [mapLayer, setMapLayer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMapLayer = async () => {
            try {
                const layers = await getMapLayers();

                const outdoorMap = layers.find(
                    layer => layer.map_image === '/maps/school.jpg'
                );

                if (!outdoorMap) {
                    throw new Error('Outdoor campus map not found.');
                }

                setMapLayer(outdoorMap);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMapLayer();
    }, []);

    if (loading) {
        return <p>Loading campus map...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div style={{ width: '100%', height: '600px' }}>
            <MapContainer
                crs={L.CRS.Simple}
                center={[MAP_HEIGHT / 2, MAP_WIDTH / 2]}
                zoom={-1}
                minZoom={-2}
                maxZoom={2}
                style={{
                    width: '100%',
                    height: '100%'
                }}
            >
                <ImageOverlay
                    url={mapLayer.map_image}
                    bounds={bounds}
                />
            </MapContainer>
        </div>
    );
}

export default CampusMap;
