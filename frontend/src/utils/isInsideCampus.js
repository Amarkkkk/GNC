
export default function isInsideCampus(location, boundary) {
  if (!location || !boundary || boundary.length < 3) {
    return false;
  }

  const { lat, lng } = location;
  let inside = false;

  for (
    let i = 0, j = boundary.length - 1;
    i < boundary.length;
    j = i++
  ) {
    const xi = boundary[i].lng;
    const yi = boundary[i].lat;

    const xj = boundary[j].lng;
    const yj = boundary[j].lat;

    const intersects =
      (yi > lat) !== (yj > lat) &&
      lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;

    if (intersects) {
      inside = !inside;
    }
  }

  return inside;
}
