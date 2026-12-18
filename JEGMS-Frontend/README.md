# JEGMS — Jubaland Environmental GIS Mapping System

A frontend-only React + TypeScript prototype for demonstrating the proposed Ministry environmental GIS platform.

## Run locally in VS Code

1. Install Node.js (LTS) if it is not already installed: https://nodejs.org/
2. Extract this folder and open `JEGMS-Frontend` in VS Code.
3. Open **Terminal → New Terminal**.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

## Included frontend modules

- Administrative dashboard with sample indicators and charts
- Interactive Jubaland map using Leaflet and OpenStreetMap tiles
- Geographical database interface with resource registration
- Environmental data collection and incident reporting forms
- GPS coordinate fields and photograph selection/preview workflow
- Environmental incident register, search and CSV export
- Environmental project monitoring cards
- Reports and analytics
- Ministry user-management demonstration screen and role examples
- Settings and prototype information

## Important limitations

- This is a frontend demonstration only. There is no backend, live database, real login, server-side authorization, or secure file storage.
- The user-management page shows example roles only. It does not create real Ministry accounts.
- Form submissions update local React state for the current browser session. They are not sent to a server or guaranteed to persist after refresh.
- Photo selection is local to the browser; files are not uploaded.
- Map tiles require an internet connection.
- Map marker positions, environmental incidents, project details, statistics and records are illustrative sample data. They are not verified official Ministry data or authoritative administrative boundaries. Replace them with verified GIS datasets before operational use.

## Main technologies

React, TypeScript, Vite, Leaflet, React Leaflet, Recharts and Lucide React.
