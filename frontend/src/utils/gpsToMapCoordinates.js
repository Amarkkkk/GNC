
/*
    GPS TO CUSTOM MAP COORDINATES

    GPS coordinates:
    latitude and longitude

    Custom map coordinates:
    x and y

    We use known campus locations as calibration points.
*/

// Known GPS and X/Y coordinates from your database
const calibrationPoints = [

    {
        lat: 14.9659740,
        lng: 120.6347560,
        x: 616,
        y: 781
    },
    {
        lat: 14.9677367,
        lng: 120.6352407,
        x: 25,
        y: 55
    },
    {
        lat: 14.9662164,
        lng: 120.6346899,
        x: 488,
        y: 719
    },
    {
        lat: 14.9666563,
        lng: 120.6350650,
        x: 466,
        y: 518
    },
    {
        lat: 14.9673418,
        lng: 120.6350099,
        x: 200,
        y: 323
    },
    {
        lat: 14.9672178,
        lng: 120.6354565,
        x: 452,
        y: 217
    },
    {
        lat: 14.9665508,
        lng: 120.6357335,
        x: 788,
        y: 371
    },
    {
        lat: 14.9659486,
        lng: 120.6351936,
        x: 759,
        y: 709
    },
    {
        lat: 14.9673726,
        lng: 120.6355893,
        x: 471,
        y: 118
    },
    {
        lat: 14.9673597,
        lng: 120.6356698,
        x: 541,
        y: 118
    },
    {
        lat: 14.9669985,
        lng: 120.6354221,
        x: 548,
        y: 333
    },
    {
        lat: 14.9674173,
        lng: 120.6357201,
        x: 541,
        y: 73
    },
    {
        lat: 14.9667154,
        lng: 120.6351888,
        x: 559,
        y: 436
    },
    {
        lat: 14.9658827,
        lng: 120.6349192,
        x: 734,
        y: 767
    }

];

// Solve a 3x3 system of linear equations
function solve3x3(matrix, values) {

    const a = matrix.map((row, i) => [...row, values[i]]);

    for (let i = 0; i < 3; i++) {

        let pivot = i;

        for (let j = i + 1; j < 3; j++) {
            if (Math.abs(a[j][i]) > Math.abs(a[pivot][i])) {
                pivot = j;
            }
        }

        [a[i], a[pivot]] = [a[pivot], a[i]];

        if (Math.abs(a[i][i]) < 1e-12) {
            throw new Error("Unable to calculate map calibration.");
        }

        const divisor = a[i][i];

        for (let j = i; j < 4; j++) {
            a[i][j] /= divisor;
        }

        for (let k = 0; k < 3; k++) {

            if (k === i) continue;

            const factor = a[k][i];

            for (let j = i; j < 4; j++) {
                a[k][j] -= factor * a[i][j];
            }
        }
    }

    return a.map(row => row[3]);
}

// Fit an affine transformation using all calibration points
function calculateCalibration() {

    const originLat =
        calibrationPoints.reduce((sum, p) => sum + p.lat, 0)
        / calibrationPoints.length;

    const originLng =
        calibrationPoints.reduce((sum, p) => sum + p.lng, 0)
        / calibrationPoints.length;

    const matrix = [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0]
    ];

    const xValues = [0, 0, 0];
    const yValues = [0, 0, 0];

    calibrationPoints.forEach(point => {

        const lat = point.lat - originLat;
        const lng = point.lng - originLng;

        const row = [lat, lng, 1];

        for (let i = 0; i < 3; i++) {

            for (let j = 0; j < 3; j++) {
                matrix[i][j] += row[i] * row[j];
            }

            xValues[i] += row[i] * point.x;
            yValues[i] += row[i] * point.y;
        }

    });

    return {
        originLat,
        originLng,
        xCoefficients: solve3x3(matrix, xValues),
        yCoefficients: solve3x3(matrix, yValues)
    };
}

const calibration = calculateCalibration();

// Convert current GPS coordinates into custom map X/Y
export default function gpsToMapCoordinates(lat, lng) {

    const adjustedLat = lat - calibration.originLat;
    const adjustedLng = lng - calibration.originLng;

    const [a, b, c] = calibration.xCoefficients;
    const [d, e, f] = calibration.yCoefficients;

    return {
        x: a * adjustedLat + b * adjustedLng + c,
        y: d * adjustedLat + e * adjustedLng + f
    };
}
