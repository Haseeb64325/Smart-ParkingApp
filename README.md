# SmartPark - Modern Parking & Live Monitoring Dashboard

A parking operations dashboard built with React, TypeScript, Vite and Tailwind CSS. It shows live bay occupancy, records vehicle entries and exits, calculates parking fees, and presents activity and revenue reports. It opens with an animated intro video with music.

The app runs fully in the browser with built-in demo data. No backend or API key is needed.

## Features

- Opening intro video with music (skippable)
- Dashboard with occupancy, entries/exits today and a zone-based parking map
- Live Monitoring of bays (mark bays available or under maintenance)
- Vehicle Management: record entry, check out, search plates, movement details
- Reports & Analytics: peak hours, average stay, utilization
- Revenue & Payments: fee calculator per vehicle type, receipts, CSV export
- Notifications, Staff Management, Settings
- Light and dark theme, responsive layout with mobile bottom navigation
- Data is saved in the browser (localStorage); Settings has a reset button

## Run in GitHub Codespaces

1. Open the repository on GitHub, press **Code > Codespaces > Create codespace on main**.
2. Wait for the setup. It installs packages and starts the app automatically.
3. Open the **Ports** tab and click the globe icon next to port **3000**.

If it does not start by itself, run this in the terminal:

```bash
npm install
npm run dev
```

## Run on your computer

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server on port 3000 |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Type-check with TypeScript |

## Project structure

```
public/intro.mp4        Opening video
src/
  main.tsx              Entry point (shows the intro first)
  App.tsx               App shell, state, navigation
  types.ts              Shared types
  models/               OOP domain layer (see OOP_DESIGN.md)
    ParkingSpaceModel.ts  Bay: occupy(), release(), toggleAvailability()
    VehicleMovementModel.ts  Parking session and fee calculation
    Vehicle.ts          Abstract Vehicle and Sedan, SUV, EV, Van, Truck
    ParkingLot.ts       Coordinates bays and sessions
  components/           Views, modals, navigation, IntroSplash
  data/mockData.ts      Demo data and fee helpers
```

## Object-oriented design

The business logic uses classes with encapsulation, abstraction, inheritance and polymorphism. Different vehicle types pay different hourly rates. Details are in [OOP_DESIGN.md](OOP_DESIGN.md).

## Deploy

Run `npm run build` and upload the `dist/` folder to any static host such as Netlify, Vercel or GitHub Pages.

## Notes

- To change the intro video, replace `public/intro.mp4`.
- If a browser blocks sound on autoplay, the intro plays muted and shows a **Tap for sound** button.
