const API_KEY = 'bf1812086a0ad2ea2917cafbf16aa28c';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput     = document.getElementById('city-input');
const searchBtn     = document.getElementById('search-btn');
const weatherCard   = document.getElementById('weather-card');
const errorMsg      = document.getElementById('error-msg');
const loader        = document.getElementById('loader');

const cityName      = document.getElementById('city-name');
const dateEl        = document.getElementById('date');
const weatherIcon   = document.getElementById('weather-icon');
const tempEl        = document.getElementById('temp');
const descEl        = document.getElementById('description');
const humidityEl    = document.getElementById('humidity');
const windEl        = document.getElementById('wind');
const visibilityEl  = document.getElementById('visibility');
const pressureEl    = document.getElementById('pressure');
function getFormattedDate() {
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return now.toLocaleDateString('en-US', options);
}

function showLoader() {
  loader.classList.add('show');
  weatherCard.classList.remove('show');
  errorMsg.classList.remove('show');
}

function showError() {
  loader.classList.remove('show');
  weatherCard.classList.remove('show');
  errorMsg.classList.add('show');
}

function showWeather() {
  loader.classList.remove('show');
  errorMsg.classList.remove('show');
  weatherCard.classList.add('show');
}

async function getWeather(city) {

  if (!city.trim()) return;

  showLoader();

  try {
    
    const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);

    if (!response.ok) {
      showError();
      return;
    }

    const data = await response.json();


    const name        = data.name;                          // "Pune"
    const country     = data.sys.country;                   // "IN"
    const temp        = Math.round(data.main.temp);         // 32 (rounded)
    const description = data.weather[0].description;        // "broken clouds"
    const iconCode    = data.weather[0].icon;               // "04d"
    const humidity    = data.main.humidity;                 // 65
    const windSpeed   = Math.round(data.wind.speed * 3.6);  // convert m/s → km/h
    const visibility  = (data.visibility / 1000).toFixed(1); // convert m → km
    const pressure    = data.main.pressure;              
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    cityName.textContent     = `${name}, ${country}`;
    dateEl.textContent       = getFormattedDate();
    weatherIcon.src          = iconUrl;
    weatherIcon.alt          = description;
    tempEl.textContent       = temp;
    descEl.textContent       = description;
    humidityEl.textContent   = `${humidity}%`;
    windEl.textContent       = `${windSpeed} km/h`;
    visibilityEl.textContent = `${visibility} km`;
    pressureEl.textContent   = `${pressure} hPa`;

    showWeather();

  } catch (error) {
    // If something goes wrong (no internet, etc.) we catch it here
    console.error('Error fetching weather:', error);
    showError();
  }
}

searchBtn.addEventListener('click', () => {
  getWeather(cityInput.value);
});

cityInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    getWeather(cityInput.value);
  }
});

getWeather('Pune');
