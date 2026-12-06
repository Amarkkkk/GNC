import {useEffect, useState} from 'react';

export default function useLiveLocation() {
    const [location, setLocation] = useState(null);
    const [error, setError] = useState(() =>
        typeof navigator === "undefined" || !navigator.geolocation
            ? "Geolocation is not supported by your browser"
            : null
    );

    useEffect(() => {
        if (!navigator.geolocation) return;

        const watchId = navigator.geolocation.watchPosition(
            (position) => {
                const newLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                    accuracy: position.coords.accuracy,
                    speed: position.coords.speed,
                    heading: position.coords.heading
                };

                setLocation(newLocation);
                setError(null);
            },
            (error) => {
                setError(error.message);
            },
            {
                enableHighAccuracy: true,
                maximumAge: 1000,
                timeout: 15000
            }
        );
        return () => {
            navigator.geolocation.clearWatch(watchId);
        };
    }, []);
    return {location, error};
}