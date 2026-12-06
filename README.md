# GNC

## Open the system on a phone

Start the backend and frontend in separate terminals:

```powershell
cd backend
npm run dev
```

```powershell
cd frontend
npm run dev
```

The backend needs PostgreSQL running and its connection values configured in
`backend/.env`. Vite prints a Network URL when it starts; open that URL on a
phone connected to the same Wi-Fi and use **Share QR** to display a code for
the current system address. The development server proxies `/api` requests to
the local backend.

Mobile browsers require HTTPS to grant GPS access. Use the deployed HTTPS
address for live navigation; a local HTTP Network URL can open the site but
cannot provide device GPS.

The backend initializes approximate Goseco Hall entrance connections on
startup: Entrance 1 maps to the southwest first-floor stairs and Entrance 2 to
the northwest stairs. Replace these with surveyed doorway nodes when available.

## Deploying to Netlify and a Node API host

The repository includes `netlify.toml`; Netlify builds the React app from
`frontend` and publishes `frontend/dist`. In the Netlify site environment,
set `VITE_API_URL` to the public backend URL ending in `/api`, for example
`https://your-api-host.example.com/api`. This value is included at build time.
The Netlify build checks that this variable is set to an HTTPS API URL.

Deploy `backend` as a Node service on a host that can reach PostgreSQL. Use
Node.js 20.19 or newer, install with `npm ci`, and start with `npm start`.
Create an empty PostgreSQL database on your database provider before deploying;
the application connects to an existing database and does not create one.

Set these backend environment variables in the hosting dashboard:

- `NODE_ENV=production`
- `DATABASE_URL` (recommended), or `DB_NAME`, `DB_USER`, `DB_PASSWORD`,
  `DB_HOST`, and optionally `DB_PORT`
- `DB_SSL=true` if your database provider requires verified TLS
- `CORS_ORIGINS` to the exact Netlify site origin, without a trailing slash.
  Separate multiple allowed origins with commas.
- `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, and `ADMIN_JWT_SECRET` for admin
  login. Generate the password hash locally with `node generateAdminHash.js`.

Run the database setup commands from the `backend` directory, with those
environment variables configured:

```sh
npm run db:migrate
npm run db:seed
```

Run these against a new, empty database before the first start. The seeder is
tracked so later deployments do not insert the same campus data again. Do not
run the initial migration against a database that already contains tables
without first backing it up and preparing a migration baseline.

The API host must allow requests from the Netlify origin configured in
`CORS_ORIGINS`; the backend will refuse to start in production if it is empty.
The frontend and backend must both use HTTPS for device geolocation to work
reliably. See `backend/.env.example` and
`frontend/.env.example` for local configuration examples; keep real `.env`
files and secrets out of source control.
