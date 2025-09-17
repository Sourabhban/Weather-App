require("dotenv").config();
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

// the browser calls this route, so the API key stays on the server
app.get("/api/weather", async (req, res) => {
  const city = req.query.city;
  if (!city) {
    return res.status(400).json({ message: "City is required" });
  }

  const params = new URLSearchParams({
    q: city,
    units: "metric",
    appid: process.env.WEATHER_API_KEY || "",
  });

  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?${params}`);
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({ message: "Could not get the weather data" });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
