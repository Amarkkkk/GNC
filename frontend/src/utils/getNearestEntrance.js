
// Calculate the distance between two GPS coordinates in meters.
function calculateDistance(lat1, lng1, lat2, lng2) {
  const earthRadius = 6371000;

  const toRadians = (degrees) => (degrees * Math.PI) / 180;

  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadius * c;
}

// Find the closest campus entrance to the user's current location.
export default function getNearestEntrance(location, places) {
  if (!location || !places?.length) return null;

  // Only consider places categorized as entrances with valid GPS coordinates.
  const entrances = places.filter(
    (place) =>
      place.category?.toLowerCase() === "entrance" &&
      Number.isFinite(Number(place.latitude)) &&
      Number.isFinite(Number(place.longitude))
  );

  if (entrances.length === 0) return null;

  // Calculate each entrance's distance from the user.
  const entrancesWithDistance = entrances.map((entrance) => ({
    ...entrance,
    distance: calculateDistance(
      location.lat,
      location.lng,
      Number(entrance.latitude),
      Number(entrance.longitude)
    )
  }));

  // Return the entrance with the shortest distance.
  return entrancesWithDistance.reduce((nearest, current) =>
    current.distance < nearest.distance ? current : nearest
  );
}
