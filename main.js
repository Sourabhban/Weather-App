async function getWeatherData(city) {
  if (!city) {
    document.getElementById("weatherResult").innerHTML = "Please enter a city or enable location services.";
    document.getElementById("weatherResult").classList.add("show");
    document.getElementById("aiSummary").classList.remove("show");
    return;
  }
  try {
    const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
    const data = await response.json();
    if (Number(data.cod) === 404) {
      document.getElementById("weatherResult").innerHTML = "City not found!";
      document.getElementById("weatherResult").classList.add("show");
      document.getElementById("aiSummary").classList.remove("show");
      return;
    }
    if (!response.ok) throw new Error(data.message);
    const weatherInfo = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>🌡 Temp: ${data.main.temp}°C</p>
      <p>☁️ Condition: ${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>💨 Wind: ${data.wind.speed} m/s</p>
    `;
    document.getElementById("weatherResult").innerHTML = weatherInfo;
    document.getElementById("weatherResult").classList.add("show");
    const aiSummary = generateFallbackAdvice(data);
    document.getElementById("aiSummary").innerHTML = `<p>🤖 ${aiSummary}</p>`;
    document.getElementById("aiSummary").classList.add("show");
  } catch {
    document.getElementById("weatherResult").innerHTML = "⚠️ Error fetching weather data";
    document.getElementById("weatherResult").classList.add("show");
    document.getElementById("aiSummary").classList.remove("show");
  }
}

document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("city-input").value.trim();
  getWeatherData(city);
});

document.getElementById("geoLocationBtn").addEventListener("click", () => {
  if (!navigator.geolocation) {
    document.getElementById("weatherResult").innerHTML = "Geolocation is not supported by your browser.";
    document.getElementById("weatherResult").classList.add("show");
    document.getElementById("aiSummary").classList.remove("show");
    return;
  }

  navigator.geolocation.getCurrentPosition(async (position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
      const data = await response.json();
      const city = data.address?.city || data.address?.town || data.address?.village || data.address?.county;
      if (city) {
        document.getElementById("city-input").value = city;
        getWeatherData(city);
      } else {
        document.getElementById("weatherResult").innerHTML = "Could not determine city from your location.";
        document.getElementById("weatherResult").classList.add("show");
        document.getElementById("aiSummary").classList.remove("show");
      }
    } catch {
      document.getElementById("weatherResult").innerHTML = "Error getting city from location.";
      document.getElementById("weatherResult").classList.add("show");
      document.getElementById("aiSummary").classList.remove("show");
    }
  }, () => {
    document.getElementById("weatherResult").innerHTML = "Geolocation failed or permission denied. Please enter a city manually.";
    document.getElementById("weatherResult").classList.add("show");
    document.getElementById("aiSummary").classList.remove("show");
  });
});


function generateFallbackAdvice(weatherData) {
  const temp = weatherData.main.temp;
  const condition = weatherData.weather[0].main.toLowerCase();
  const description = weatherData.weather[0].description.toLowerCase();

  if (condition.includes("clear") && temp > 30) {
    return "☀️ It's scorching hot and clear! Stay indoors, seek shade, and hydrate constantly. Lightest clothing is a must. Avoid strenuous activities.";
  } else if (condition.includes("clear") && temp > 20) {
    return "☀️ Expect a bright and cheerful day with clear skies overhead. Perfect for outdoor activities—sunglasses and light, breathable clothes will keep you comfortable. Remember to stay hydrated!";
  } else if (condition.includes("clear") && temp > 10) {
    return "☀️ A pleasant day with clear skies. Ideal for outdoor activities like a walk in the park. A light jacket might be nice in the evening. Don't forget your sunscreen!";
  } else if (condition.includes("clear") && temp <= 10) {
    return "☀️ Clear skies but a bit chilly. A warm jacket and a hot drink would be perfect for enjoying the outdoors, perhaps a brisk walk. Watch out for slippery spots in the morning.";
  } else if (condition.includes("clouds") && temp > 25) {
    return "☁️ Overcast but warm. Light clothing is suitable, perhaps a short-sleeved shirt. Good for a relaxed day outdoors, but keep an eye on the sky for any changes. Stay cool and hydrated.";
  } else if (condition.includes("clouds") && temp >= 15) {
    return "☁️ Clouds hover with a touch of humidity in the air. A light outfit will do, and it’s a great chance for indoor reading, yoga, or a calm café break. Consider bringing a light jacket for cooler breezes.";
  } else if (condition.includes("clouds") && temp < 15) {
    return "☁️ Cloudy and cool. A sweater or a light jacket would be comfortable. Perfect for a cozy day indoors with a warm beverage. Be mindful of changing weather conditions.";
  } else if (condition.includes("rain") && temp > 15) {
    return "🌧 Light rain showers with gentle winds today. Carry an umbrella and opt for a cozy waterproof jacket — maybe pair it with a café stop for comfort. Drive carefully, roads might be slick.";
  } else if (condition.includes("rain") && temp <= 15) {
    return "🌧 Cold and rainy. Definitely grab a heavy waterproof coat and warm layers. A good day for indoor activities like reading or watching a movie. Be aware of reduced visibility while driving.";
  } else if (condition.includes("drizzle")) {
    return "☔ Light drizzle expected. A small umbrella or a water-resistant jacket should be enough. Roads might be a bit slick, so drive carefully.";
  } else if (condition.includes("thunderstorm")) {
    return "⛈️ Thunderstorms are in the forecast! It's best to stay indoors and avoid open areas. Unplug electronics and be prepared for power outages.";
  } else if (condition.includes("snow") || temp < 0) {
    return "❄️ A crisp winter day with fresh snowfall awaits. Bundle up with a thick coat, scarf, and gloves — or enjoy the magic with a short walk in the snow. Be cautious of icy conditions on roads and sidewalks.";
  } else if (condition.includes("mist") || condition.includes("fog") || condition.includes("haze")) {
    return "🌫️ Misty or foggy conditions. Visibility will be low, so drive with extra caution and use your fog lights. A light jacket might be useful.";
  } else if (condition.includes("sand") || condition.includes("dust") || condition.includes("ash")) {
    return "🌪️ Expect sand, dust, or ash in the air. It's advisable to stay indoors if possible, especially if you have respiratory issues. Protect your eyes and wear a mask if you must go out.";
  } else if (condition.includes("squall") || condition.includes("tornado")) {
    return "🚨 Severe weather alert! Squalls or tornadoes are possible. Seek immediate shelter and stay informed with local weather updates. This is not a day to be outdoors.";
  } else {
    return "🌤 The weather is mild today. Dress comfortably and enjoy your day indoors or outdoors! A good day for anything you fancy. Always check local advisories.";
  }
}
