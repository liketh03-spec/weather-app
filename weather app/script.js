const API_KEY = "8b5abf4f0b4a1c631828f793f5c30360"; // Paste your API key here

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const weatherCard = document.getElementById("weatherCard");
  const errorMsg = document.getElementById("errorMsg");

  if (!city) return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      weatherCard.style.display = "none";
      errorMsg.style.display = "block";
      return;
    }

    // Show data
    errorMsg.style.display = "none";
    weatherCard.style.display = "block";

    document.getElementById("cityName").textContent =
      `${data.name}, ${data.sys.country}`;
    document.getElementById("temperature").textContent =
      `${Math.round(data.main.temp)}°C`;
    document.getElementById("description").textContent =
      data.weather[0].description;
    document.getElementById("humidity").textContent =
      `${data.main.humidity}%`;
    document.getElementById("wind").textContent =
      `${data.wind.speed} km/h`;
    document.getElementById("weatherIcon").src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  } catch (error) {
    errorMsg.style.display = "block";
    weatherCard.style.display = "none";
  }
}

// Search on pressing Enter key
document.getElementById("cityInput")
  .addEventListener("keypress", function(e) {
    if (e.key === "Enter") getWeather();
});