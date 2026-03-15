
const API_KEY = "bab6e2d16d956268d665c9417e61cab8";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");

const statusEl = document.getElementById("status");
const weatherBlock = document.getElementById("weather");
const cityEl = document.getElementById("weather-city");
const countryEl = document.getElementById("weather-country");
const tempEl = document.getElementById("weather-temp");
const descEl = document.getElementById("weather-desc");
const iconEl = document.getElementById("weather-icon");
const humidityEl = document.getElementById("weather-humidity");
const windEl = document.getElementById("weather-wind");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;
  fetchWeather(city);
});

async function fetchWeather(city) {
  weatherBlock.classList.add("weather--hidden");
  statusEl.textContent = "Загрузка погоды...";
  statusEl.style.color = "#ffffff";

  const url = `${API_URL}?q=${encodeURIComponent(
    city
  )}&appid=${API_KEY}&units=metric&lang=ru`;

  try {
    const res = await fetch(url);

    if (!res.ok) {
    
      console.log("HTTP error", res.status);

      if (res.status === 401) {
        throw new Error("Проблема с API‑ключом (401). Подождите активации или проверьте ключ.");
      }
      if (res.status === 404) {
        throw new Error("Город не найден. Проверьте написание.");
      }
      throw new Error("Ошибка сервера. Попробуйте позже.");
    }

    const data = await res.json();
    console.log("API data:", data);
    renderWeather(data);
  } catch (err) {
    statusEl.textContent = err.message || "Не удалось получить данные.";
    statusEl.style.color = "#ffdddd";
  }
}

function renderWeather(data) {
  const cityName = data.name;
  const country = data.sys.country;
  const temp = Math.round(data.main.temp);
  const desc = data.weather[0]?.description || "Нет описания";
  const humidity = data.main.humidity;
  const wind = data.wind.speed;
  const iconCode = data.weather[0]?.icon;

  cityEl.textContent = cityName;
  countryEl.textContent = country;
  tempEl.textContent = `${temp}°C`;
  descEl.textContent = desc;
  humidityEl.textContent = `${humidity}%`;
  windEl.textContent = `${wind} м/с`;

  if (iconCode) {
    iconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    iconEl.style.display = "block";
  } else {
    iconEl.style.display = "none";
  }

  statusEl.textContent = "";
  weatherBlock.classList.remove("weather--hidden");
}
