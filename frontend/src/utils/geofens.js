
export function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371000;

    const toRad = (value) => value * Math.PI / 180;

    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) ** 2;

    return R * 2 * Math.atan2(
        Math.sqrt(a),
        Math.sqrt(1 - a)
    );
}

export function checkGeofence(current, home, radius) {
    if (!current || !home) {
        return "not-configured";
    }

    const distance = calculateDistance(
        home.lat,
        home.lng,
        current.lat,
        current.lng
    );

    // Only confirm inside if the entire
    // estimated accuracy radius is within the boundary.
    if (distance + current.accuracy <= radius) {
        return "inside";
    }

    // Only confirm outside if the estimated
    // accuracy radius is beyond the boundary.
    if (distance - current.accuracy > radius) {
        return "outside";
    }

    return "uncertain";
}
