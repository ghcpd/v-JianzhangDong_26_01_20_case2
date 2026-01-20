# Travel Planner UI (React + TypeScript)

Personal travel planning and itinerary organizer built with React, TypeScript, and Vite. Create trips, manage accommodations/transport/activities, and visualize the day-by-day plan.

## Real-world use case
Plan personal trips by capturing destinations, dates, accommodations, transport, and activities while seeing a clean itinerary timeline for each journey.

## Features
- Create a trip: destination, start/end dates, optional description.
- Manage trip details: add/edit/remove accommodations, transport, and activities with inline forms.
- Delete a trip: one-click delete with browser confirm dialog.
- Trip list & filters: keyword search, upcoming/past/all filter, sort by start date.
- Itinerary overview: day-by-day timeline showing travel days and planned items.

## How it is implemented
- **State management:** Local React state; seed data lives in `src/sampleData.ts`.
- **Types:** Strong typings in `src/types.ts` for trips and detail items.
- **Components:**
  - `src/components/TripForm.tsx` – create new trips with validation.
  - `src/components/TripFilters.tsx` – search/filter/sort controls.
  - `src/components/TripCard.tsx` – per-trip panel with detail CRUD, delete, and a timeline.
  - `src/components/Timeline.tsx` – daily breakdown grouped by date.
- **Date handling:** Lightweight formatting and comparisons via `dayjs`.
- **Styling:** `src/styles.css` uses a light travel-inspired palette (ocean blue accents), 8px spacing scale, and Manrope typography.

## Quick start (Windows)
1. Ensure Node.js 18+ and npm are installed.
2. Double-click `start.bat` (or run it in a PowerShell/Command Prompt). It will:
   - Install dependencies on first run (`npm install`).
   - Start the Vite dev server on `http://localhost:5173`.
   - Open your default browser automatically.

## Manual commands
- Install deps: `npm install`
- Start dev server: `npm run dev -- --host`
- Build for production: `npm run build`

## Layout & design notes
- Palette: light surfaces, soft background, ocean-blue accent, muted text for hierarchy.
- Typography: Manrope for headings/body; `.eyebrow` for small labels; `.muted` for helper text.
- Spacing: 8px base scale; panels/cards use subtle shadows and rounded corners.
- Responsiveness: two-column grid collapses to one column on narrow screens.

## Project structure
- `src/App.tsx` – page layout, filters, and trip list wiring.
- `src/components/*` – modular UI pieces (forms, cards, timeline).
- `src/styles.css` – global styles and design tokens.
- `start.bat` – one-click startup on Windows.

Enjoy planning your next trip!
