// ============================================================
//  WEATHER APP — script.js
//  Concepts used: fetch API, async/await, JSON, DOM updates,
//  error handling (try/catch), template literals, Date object
// ============================================================

// ===== Step 1: Your API key from openweathermap.org =====
const API_KEY = 'bf1812086a0ad2ea2917cafbf16aa28c';

// This is the base URL for the OpenWeatherMap API
// We pass city name + API key + units=metric (for Celsius)
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// ===== Step 2: Grab all elements we need from HTML =====
const cityInput     = document.getElementById('city-input');
const searchBtn     = document.getElementById('search-btn');
const weatherCard   = document.getElementById('weather-card');
const errorMsg      = document.getElementById('error-msg');
const loader        = document.getElementById('loader');

// Elements inside the weather card
const cityName      = document.getElementById('city-name');
const dateEl        = document.getElementById('date');
const weatherIcon   = document.getElementById('weather-icon');
const tempEl        = document.getElementById('temp');
const descEl        = document.getElementById('description');
const humidityEl    = document.getElementById('humidity');
const windEl        = document.getElementById('wind');
const visibilityEl  = document.getElementById('visibility');
const pressureEl    = document.getElementById('pressure');

// ===== Step 3: Helper — format today's date nicely =====
function getFormattedDate() {
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return now.toLocaleDateString('en-US', options);
  // Example output: "Monday, June 8, 2026"
}

// ===== Step 4: Show / hide UI states =====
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

// ===== Step 5: The main fetch function =====
// "async" means this function can use "await" inside it
async function getWeather(city) {

  // Don't search if input is empty
  if (!city.trim()) return;

  showLoader();

  try {
    // Build the full API URL
    // Example: https://api.openweathermap.org/data/2.5/weather?q=Pune&appid=xxx&units=metric
    const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;

    // "await" pauses here until the API responds
    // fetch() sends a GET request to the URL
    const response = await fetch(url);

    // If city not found, API returns status 404
    if (!response.ok) {
      showError();
      return;
    }

    // Convert the response to a JavaScript object (JSON → JS)
    const data = await response.json();

    // ===== Step 6: Extract data from the API response =====
    // The API returns a big object — we pick what we need

    const name        = data.name;                          // "Pune"
    const country     = data.sys.country;                   // "IN"
    const temp        = Math.round(data.main.temp);         // 32 (rounded)
    const description = data.weather[0].description;        // "broken clouds"
    const iconCode    = data.weather[0].icon;               // "04d"
    const humidity    = data.main.humidity;                 // 65
    const windSpeed   = Math.round(data.wind.speed * 3.6);  // convert m/s → km/h
    const visibility  = (data.visibility / 1000).toFixed(1); // convert m → km
    const pressure    = data.main.pressure;                 // 1012

    // Icon URL — OpenWeatherMap provides icons like this
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    // ===== Step 7: Update the HTML with real data =====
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

// ===== Step 8: Event Listeners =====

// When user clicks the search button
searchBtn.addEventListener('click', () => {
  getWeather(cityInput.value);
});

// When user presses Enter key in the input field
cityInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    getWeather(cityInput.value);
  }
});

// ===== Step 9: Load default city on page open =====
// Show Pune weather automatically when page loads
getWeather('Pune');
