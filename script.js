const apiKey = "5c879ce4702241d9803125111261101";

function setWeatherBackground(condition, isDay) {
  condition = condition.toLowerCase();
  const rainLayer = document.getElementById("rain");
  rainLayer.style.display = "none";

  if (condition.includes("rain") || condition.includes("drizzle")) {
    document.body.style.background =
      "linear-gradient(to bottom, #2c3e50, #000000)";
    rainLayer.style.display = "block";   //  rain effect
  }
  else if (!isDay) {
    document.body.style.background =
      "linear-gradient(to bottom, #0f2027, #203a43, #2c5364)";
  }
  else if (condition.includes("cloud")) {
    document.body.style.background =
      "linear-gradient(to bottom, #757f9a, #d7dde8)";
  }
  else {
    //  bright day
    document.body.style.background =
      "linear-gradient(to bottom,#FFE082,#FFC107)";
  }
}

function loadWeather(city) {
  fetch(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("location").innerText =
        `${data.location.name}, ${data.location.country}`;

      document.getElementById("temp").innerText =
        `${Math.round(data.current.temp_c)}°`;

      document.getElementById("condition").innerText =
        data.current.condition.text;

      document.getElementById("feels").innerText =
        `Feels like ${Math.round(data.current.feelslike_c)}°`;

      document.getElementById("wind").innerText =
        `${data.current.wind_kph} km/h`;

      document.getElementById("pressure").innerText =
        `${data.current.pressure_mb} mb`;

      document.getElementById("humidity").innerText =
        `${data.current.humidity}%`;

      document.getElementById("cloud").innerText =
        `${data.current.cloud}%`;

      document.getElementById("visibility").innerText =
        `${data.current.vis_km} km`;

      document.getElementById("day").innerText =
        data.current.is_day ? "Day" : "Night";

      setWeatherBackground(
        data.current.condition.text,
        data.current.is_day
      );
    })
    .catch(() => alert("City not found"));
}

// default 
loadWeather("London");

// user input
document.getElementById("cityInput").addEventListener("keypress", e => {
  if (e.key === "Enter") {
    loadWeather(e.target.value);
  }
});
