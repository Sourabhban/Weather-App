# Weather App

Shows the current weather for a city, or for your current location.

## Features

- Search by city name
- Get the weather for your location using the browser's geolocation
- Temperature, condition, humidity and wind speed
- A short suggestion based on the temperature and condition, for example to carry an umbrella

## Tech used

HTML, CSS, JavaScript (async/await), Node.js, Express

APIs:

- OpenWeatherMap for the weather data
- OpenStreetMap Nominatim to get the city name from the coordinates

## How to run

1. Install the packages with `npm install`.
2. Copy `.env.example` to `.env` and add your API key from https://openweathermap.org/api as `WEATHER_API_KEY`.
3. Run `npm start` and open http://localhost:3000

The API key is only used in `server.js`. The page calls `/api/weather` on this server, so the key is not visible in the
browser.
