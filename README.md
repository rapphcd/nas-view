
<img src="logo.png" alt="NAS-view logo" height="150px" align="right">

# NAS-view

See how your NAS is doing from a single dashboard.

## Overview

I built NAS-view to monitor my NAS from the local network. The Angular dashboard displays data collected by an Express API on the host being monitored. Access is protected by a single administrator account with a bcrypt password hash and a cookie-based session. The app uses an in-memory session store and requires no database.

## Features

- Hostname, uptime, operating system, CPU model, total RAM, disk capacities, and IPv4 addresses.
- Live CPU load, available memory, CPU temperature, and usage of the first filesystem returned by the host.
- A zoomable CPU temperature chart. The dashboard requests temperature and resource readings every second.
- Cards for running Docker containers and pm2 processes showing CPU usage, memory, image version, and uptime.
- Light and dark themes.

## Installation

Use Node.js 24.15 or later in the 24.x line and npm. Run the backend on the machine you want to monitor.

1. Clone the repository and install dependencies.

   ```bash
   git clone https://github.com/rapphcd/nas-view.git
   cd nas-view
   npm --prefix backend ci
   npm --prefix frontend ci
   ```

2. From the repository root, generate a bcrypt hash for your admin password and a random session secret. The password prompt hides your input in Bash and Zsh.

   ```bash
   stty -echo
   IFS= read -r nas_view_password
   stty echo
   printf '\n'
   printf '%s' "$nas_view_password" | node -e 'const fs = require("node:fs"); const bcrypt = require("./backend/node_modules/bcrypt"); console.log(bcrypt.hashSync(fs.readFileSync(0, "utf8"), 12));'
   unset nas_view_password
   node -e 'console.log(require("node:crypto").randomBytes(32).toString("hex"))'
   ```

3. Create `backend/.env` and replace the placeholders with the generated hash and secret. Use `USERNAME`, which is the variable read by the API.

   ```dotenv
   USERNAME=nasadmin
   PASSWORD='paste-your-bcrypt-hash-here'
   SESSION_SECRET=paste-your-random-secret-here
   SESSION_DURATION=3600000
   CORS_ORIGIN=http://localhost:4200
   PORT=8080
   ```

4. Start the API and frontend in separate terminals, each starting at the repository root.

   ```bash
   cd backend
   npm run dev
   ```

   ```bash
   cd frontend
   npm start
   ```

## How to use ?

- Open [http://localhost:4200/login](http://localhost:4200/login) and sign in with the username and the original password. A successful login opens `/nasview`.
- Check uptime and resource readings at the top. Use the temperature chart to inspect recent changes and the service cards to see individual container metrics.
- Use the header controls to switch themes or sign out.

## Settings

### Backend

| Environment variable | Purpose | Default |
| --- | --- | --- |
| `USERNAME` | Single administrator username | Required |
| `PASSWORD` | Bcrypt hash of the administrator password | Required |
| `SESSION_SECRET` | Secret used to sign the session cookie | Set a random value |
| `SESSION_DURATION` | Session cookie lifetime in milliseconds | `60000` |
| `CORS_ORIGIN` | Frontend origin allowed to send requests with credentials | `http://localhost:4200` |
| `PORT` | Express listening port | `8080` |

### Frontend

| Environment variable | Purpose | Default | File |
| --- | --- | --- | --- |
| `API_URL` | Backend express API url | `http://localhost:8080` | `src/app/utils/environements.ts` |


## Tech Stack

- **Frontend** — Angular, TypeScript, RxJS, Tailwind CSS, daisyUI, and CanvasJS.
- **Backend** — Node.js, Express, TypeScript, and systeminformation, with Dockerode and PM2 integrations.

## Dependencies

Versions below are the ranges declared in the package manifests. The lockfiles pin the versions installed by `npm ci`.

| Component | Dependencies |
| --- | --- |
| Frontend | Angular `^22.3.0`, Angular CDK `^22.3.2`, RxJS `~7.8.0`, tslib `^2.3.0`, CanvasJS Angular Charts `^1.2.0` |
| Frontend tooling | TypeScript `~6.0.2`, Tailwind CSS and its PostCSS plugin `^4.3.5`, daisyUI `^5.8.3`, PostCSS `^8.5.34`, Prettier `^3.8.1`, Vitest `^5.0.0`, jsdom `^31.0.0` |
| Backend | Express `^5.3.0`, express-session `^1.19.0`, bcrypt `^6.0.0`, cors `^2.8.6`, dotenv `^18.0.10`, systeminformation `^5.33.32`, Dockerode `^5.0.1`, PM2 `^7.1.4`, undici-types `^8.9.0` |
| Backend tooling | TypeScript `^7.0.2`, tsx `^4.23.15`, nodemon `^3.1.14` |

---

[@rapphcd](https://github.com/rapphcd)
