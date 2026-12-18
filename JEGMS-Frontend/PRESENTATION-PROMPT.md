# Prompt for an AI coding assistant — JEGMS frontend only

Act as a senior frontend developer, UI/UX designer and GIS dashboard specialist. Build a professional, responsive, fully interactive FRONTEND-ONLY prototype of the **Jubaland Environmental GIS Mapping System (JEGMS)** for a presentation to the Honourable Minister, Director General and officials of the Ministry of Environment and Climate Change, Jubaland State of Somalia.

The platform should help the Ministry demonstrate how it could collect, manage, map, monitor and analyse environmental information across Lower Juba, Middle Juba and Gedo.

## Required system structure

The system must include all of the following:
1. An administrative dashboard.
2. An interactive map of Jubaland.
3. A geographical database interface.
4. Environmental data collection.
5. A reporting system and analytics.
6. User accounts for Ministry officials (frontend demonstration only; no real authentication).
7. A facility for entering GPS coordinates, selecting photographs and submitting field reports.

## Technology

Use React, TypeScript, Tailwind CSS or equivalent polished CSS, React Router, Leaflet/React Leaflet for GIS, Recharts for analytics, and Lucide icons. Use reusable components and a clean folder structure.

## Visual direction

Create an official government-grade interface: forest-green primary colour, white/light-grey surfaces, restrained green accents, clear typography, professional cards and tables, and a desktop-first layout that also works on tablets and phones. It must look polished on a large projector. Avoid playful graphics and excessive animation.

## Dashboard

Show sample cards for mapped records, water/natural resources, environmental incidents and active projects. Include regional comparisons, recent field reports, incident categories, recent activity and a prominent GIS overview. Clearly label all sample values as demonstration data.

## GIS map

Show an interactive map covering the three Jubaland regions: Lower Juba, Middle Juba and Gedo. Include toggleable layers for forests/vegetation, rivers and water sources, drought observations, flood-risk observations, land degradation, pollution and waste-disposal observations, plus environmental projects. Include zoom, pan, region filtering, map search, clickable markers/popups, coordinates and a clear legend. Use an appropriate tile provider. Do not invent authoritative administrative boundaries or claim that sample coordinates are verified. Clearly mark demonstration locations as illustrative.

## Geographical database

Provide searchable and filterable records for forests, rivers, water points, natural resources and protected areas. Show resource type, region, district, status and coordinates. Include a frontend-only add-resource form and a view-on-map workflow.

## Environmental data collection and incidents

Allow a field officer to submit a report with title, category, region, district, description, severity, date and GPS latitude/longitude. Include a photograph file selector and show the selected filename or local preview. Support drought, flooding, deforestation, land degradation, pollution and illegal waste disposal. Submitted entries should update the prototype UI using local state. Do not claim files are uploaded to a server.

## Reporting and analytics

Provide environmental statistics, regional comparisons, drought/flood/forest/pollution reporting and project progress. Use readable charts and tables. Add a frontend-only CSV export and print-friendly reports.

## Ministry officials and user accounts

Provide a user-management screen showing example Ministry roles such as Administrator, GIS Officer, Environmental Field Officer and Planning/Analyst. Include a clear note that these are demo profiles. Do not implement real passwords, authentication, authorization or account creation against a server.

## Environmental projects

Show sample projects for tree planting, forest conservation, water resource management, land restoration and environmental protection, with region, status and progress. Mark sample projects as illustrative.

## Navigation

Include Dashboard, GIS Map, Geographical Database, Environmental Data Collection, Environmental Incidents, Environmental Projects, Reports & Analytics, User Management and Settings. Include Ministry/system identity, profile placeholder, notifications, search and collapsible navigation.

## Frontend-only constraints

Do not build a backend, database server, API, real authentication, server-side permissions or cloud file storage. Use mock data and frontend state. Make buttons, forms, navigation, search, filters, map layers and CSV export work. Do not show controls that do nothing. Clearly disclose that data is local demonstration data and is not connected to a live Ministry system.

## Completion criteria

Implement all screens, not just the dashboard. Ensure the project runs locally, all routes and controls work, the map loads, the layout is responsive, and TypeScript/build errors are fixed. Provide clear setup instructions. The result must be suitable for a live Ministry presentation while honestly representing its prototype limitations.
