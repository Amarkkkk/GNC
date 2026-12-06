import gpsToMapCoordinates from "./gpsToMapCoordinates";

// --------------------------------------------------
// VOICE NAVIGATION HELPERS
// --------------------------------------------------

export function calculateTurnDirection(previous, current, next) {

    const vector1 = {
        x: current.x - previous.x,
        y: current.y - previous.y
    };

    const vector2 = {
        x: next.x - current.x,
        y: next.y - current.y
    };

    const cross =
        vector1.x * vector2.y -
        vector1.y * vector2.x;

    const dot =
        vector1.x * vector2.x +
        vector1.y * vector2.y;

    const angle = Math.abs(
        Math.atan2(cross, dot) * (180 / Math.PI)
    );

    // Ignore minor direction changes.
    if (angle < 35) return null;

    // Ignore U-turns for now.
    if (angle > 150) return null;

    // Canvas/map coordinates have Y increasing downward.
    return cross > 0 ? "right" : "left";
}


// Estimate how many custom-map pixels represent one meter.
//
// Uses the existing GPS-to-map calibration.
// No GPS coordinates need to be added to map_nodes.
export function estimatePixelsPerMeter(lat, lng) {

    const base = gpsToMapCoordinates(lat, lng);

    const latitudeOffset = 10 / 111320;

    const longitudeOffset =
        10 / (111320 * Math.cos(lat * Math.PI / 180));

    const north = gpsToMapCoordinates(
        lat + latitudeOffset,
        lng
    );

    const east = gpsToMapCoordinates(
        lat,
        lng + longitudeOffset
    );

    const northPixels = Math.hypot(
        north.x - base.x,
        north.y - base.y
    );

    const eastPixels = Math.hypot(
        east.x - base.x,
        east.y - base.y
    );

    return (northPixels + eastPixels) / 20;
}


// Calculate distance between two custom-map positions.
export function calculateMapDistance(point1, point2) {

    return Math.hypot(
        point2.x - point1.x,
        point2.y - point1.y
    );
}