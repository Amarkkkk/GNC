import process from 'node:process';

const apiUrl = process.env.VITE_API_URL;

if (!apiUrl) {
    console.error('Set VITE_API_URL in Netlify to the public backend URL ending in /api.');
    process.exit(1);
}

try {
    const parsedUrl = new URL(apiUrl);
    const apiPath = parsedUrl.pathname.replace(/\/+$/, '');

    if (parsedUrl.protocol !== 'https:' || !apiPath.endsWith('/api')) {
        throw new Error();
    }
} catch {
    console.error('VITE_API_URL must be an HTTPS URL ending in /api.');
    process.exit(1);
}
