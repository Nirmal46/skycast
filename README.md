# SkyCast — Multi-Page Weather App

A responsive React weather dashboard demonstrating client-side routing, asynchronous REST API requests, and persistent browser preferences.

## Features

- Three client-side routes: Weather (`/`), About (`/about`), and Contact (`/contact`).
- Shared responsive navigation using React Router.
- Loads Kathmandu weather on initial mount and fetches again when the selected city changes.
- Six selectable cities: Kathmandu, London, Tokyo, New York, Sydney, and Dubai.
- Current temperature, apparent temperature, humidity, wind speed, and readable conditions.
- Celsius/Fahrenheit and dark/light preferences persisted in Local Storage.
- Accessible form labels, status messaging, and mobile-friendly layout.

## API choice

SkyCast uses the [Open-Meteo Forecast API](https://open-meteo.com/en/docs). It returns current weather values using latitude and longitude and does not require an API key for this educational project. City coordinates are stored in `src/services/weatherApi.js`; the API request is made with the browser's `fetch` function. The API response is checked before it is rendered.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- Internet connection to retrieve live weather and load the optional Google Font

## Local setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

Create a production build:

```bash
npm run build
npm run preview
```

## Environment variables

No environment variables or API keys are required. Do not add a private API key to client-side source code if you later switch to a provider that requires one; use a backend proxy for secrets.

## Project structure

```text
src/
  components/       Shared Navbar and WeatherCard
  context/          Preferences context and Local Storage sync
  pages/            Home, About, Contact route views
  services/         City list and Open-Meteo API functions
  App.jsx           Route configuration and shared shell
  main.jsx          React entry point and providers
  styles.css        Responsive design and theme variables
```

## Notes

The Contact page is a front-end demonstration. It validates the required fields and displays a confirmation, but it does not send or store messages on a server. Weather requests are cancelled when the selected city changes or the component unmounts, preventing stale requests from updating the view.
# skycast
