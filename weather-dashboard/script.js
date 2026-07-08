// OpenWeatherMap API Configuration
const API_KEY = 'demo'; // Replace with your actual API key from https://openweathermap.org/api
const API_BASE = 'https://api.openweathermap.org/data/2.5';
const GEO_API = 'https://api.openweathermap.org/geo/1.0';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const searchStatus = document.getElementById('searchStatus');
const currentWeatherCard = document.getElementById('currentWeatherCard');
const hourlyForecast = document.getElementById('hourlyForecast');
const dailyForecast = document.getElementById('dailyForecast');

// Event Listeners
searchBtn.addEventListener('click', () => searchWeather());
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchWeather();
});
locationBtn.addEventListener('click', getUserLocation);

// Default city on load
window.addEventListener('DOMContentLoaded', () => {
    fetchWeatherData(40.7128, -74.0060, 'New York'); // Default: New York
});

// Search Weather Function
async function searchWeather() {
    const query = searchInput.value.trim();
    
    if (!query) {
        showStatus('Please enter a city name or coordinates', 'error');
        return;
    }

    showStatus('Searching...', 'success');

    try {
        // Check if input is coordinates (lat,lon format)
        const coordMatch = query.match(/^([\d.-]+)\s*,\s*([\d.-]+)$/);
        
        if (coordMatch) {
            const lat = parseFloat(coordMatch[1]);
            const lon = parseFloat(coordMatch[2]);
            fetchWeatherData(lat, lon);
        } else {
            // Search by city name
            const geoResponse = await fetch(`${GEO_API}/direct?q=${query}&limit=1&appid=${API_KEY}`);
            const geoData = await geoResponse.json();

            if (geoData.length === 0) {
                showStatus('City not found. Please try another search.', 'error');
                return;
            }

            const { lat, lon, name } = geoData[0];
            fetchWeatherData(lat, lon, name);
        }
    } catch (error) {
        showStatus('Error searching for city: ' + error.message, 'error');
    }
}

// Get User's Location
function getUserLocation() {
    if (!navigator.geolocation) {
        showStatus('Geolocation is not supported by your browser', 'error');
        return;
    }

    showStatus('Getting your location...', 'success');
    locationBtn.disabled = true;
    locationBtn.textContent = '⏳ Locating...';

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            fetchWeatherData(latitude, longitude);
            locationBtn.disabled = false;
            locationBtn.textContent = '📍 My Location';
        },
        (error) => {
            showStatus('Unable to get your location: ' + error.message, 'error');
            locationBtn.disabled = false;
            locationBtn.textContent = '📍 My Location';
        }
    );
}

// Fetch Weather Data
async function fetchWeatherData(lat, lon, cityName = null) {
    try {
        // Fetch current weather
        const currentResponse = await fetch(
            `${API_BASE}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );
        const currentData = await currentResponse.json();

        if (currentResponse.status !== 200) {
            throw new Error(currentData.message || 'Failed to fetch weather data');
        }

        // Fetch 5-day forecast
        const forecastResponse = await fetch(
            `${API_BASE}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );
        const forecastData = await forecastResponse.json();

        // Fetch One Call API for additional data (if available)
        const oneCallResponse = await fetch(
            `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        ).catch(() => null);
        const oneCallData = oneCallResponse ? await oneCallResponse.json() : null;

        // Update UI
        displayCurrentWeather(currentData, oneCallData);
        displayHourlyForecast(forecastData);
        displayDailyForecast(forecastData);
        searchInput.value = '';
        showStatus(`Successfully loaded weather for ${currentData.name}!`, 'success');
    } catch (error) {
        showStatus('Error: ' + error.message, 'error');
        console.error('Weather fetch error:', error);
    }
}

// Display Current Weather
function displayCurrentWeather(data, oneCallData = null) {
    const { name, sys, main, weather, wind, clouds, visibility } = data;
    const icon = `https://openweathermap.org/img/wn/${weather[0].icon}@4x.png`;

    document.getElementById('cityName').textContent = `${name}, ${sys.country}`;
    document.getElementById('weatherDescription').textContent = weather[0].main + ' - ' + weather[0].description;
    document.getElementById('weatherCoords').textContent = `Lat: ${data.coord.lat.toFixed(2)}°, Lon: ${data.coord.lon.toFixed(2)}°`;
    document.getElementById('currentTemp').textContent = Math.round(main.temp) + '°';
    document.getElementById('feelsLike').textContent = Math.round(main.feels_like) + '°';
    document.getElementById('humidity').textContent = main.humidity + '%';
    document.getElementById('pressure').textContent = main.pressure + ' mb';
    document.getElementById('windSpeed').textContent = wind.speed + ' m/s';
    document.getElementById('visibility').textContent = (visibility / 1000).toFixed(1) + ' km';
    document.getElementById('weatherIcon').src = icon;

    // Wind direction
    const windDir = getWindDirection(wind.deg);
    document.getElementById('windDirection').textContent = windDir + ' (' + wind.deg + '°)';

    // Time conversion
    document.getElementById('sunrise').textContent = new Date(sys.sunrise * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('sunset').textContent = new Date(sys.sunset * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    // Cloud coverage
    document.getElementById('cloudCoverage').textContent = clouds.all + '%';

    // Precipitation (if available)
    const precipitation = data.rain ? (data.rain['1h'] || 0) : 0;
    document.getElementById('precipitation').textContent = precipitation.toFixed(1) + ' mm';

    // UV Index and Dew Point (from OneCall API)
    if (oneCallData) {
        document.getElementById('uvIndex').textContent = oneCallData.current.uvi.toFixed(1);
        document.getElementById('dewPoint').textContent = Math.round(oneCallData.current.dew_point) + '°';
    } else {
        // Fallback calculation for dew point
        const dewPoint = calculateDewPoint(main.temp, main.humidity);
        document.getElementById('dewPoint').textContent = Math.round(dewPoint) + '°';
        document.getElementById('uvIndex').textContent = 'N/A';
    }
}

// Display Hourly Forecast
function displayHourlyForecast(data) {
    hourlyForecast.innerHTML = '';
    const hourlyData = data.list.slice(0, 8); // Next 8 hours (every 3 hours)

    hourlyData.forEach((item) => {
        const time = new Date(item.dt * 1000);
        const icon = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;
        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="forecast-time">${time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>
            <img src="${icon}" alt="Weather" class="forecast-icon">
            <div class="forecast-temp">${Math.round(item.main.temp)}°</div>
            <div class="forecast-desc">${item.weather[0].description}</div>
            <div class="forecast-details">
                <div class="forecast-detail">
                    <span>💧</span>
                    <span>${item.main.humidity}%</span>
                </div>
                <div class="forecast-detail">
                    <span>💨</span>
                    <span>${item.wind.speed} m/s</span>
                </div>
            </div>
        `;
        hourlyForecast.appendChild(card);
    });
}

// Display Daily Forecast
function displayDailyForecast(data) {
    dailyForecast.innerHTML = '';
    const dailyData = {};

    // Group by day
    data.list.forEach((item) => {
        const date = new Date(item.dt * 1000).toLocaleDateString();
        if (!dailyData[date]) {
            dailyData[date] = [];
        }
        dailyData[date].push(item);
    });

    // Display each day
    Object.entries(dailyData).slice(0, 5).forEach(([date, items]) => {
        const temps = items.map(item => item.main.temp);
        const minTemp = Math.round(Math.min(...temps));
        const maxTemp = Math.round(Math.max(...temps));
        const midIndex = Math.floor(items.length / 2);
        const mainWeather = items[midIndex];
        const icon = `https://openweathermap.org/img/wn/${mainWeather.weather[0].icon}@2x.png`;

        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="forecast-time">${new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</div>
            <img src="${icon}" alt="Weather" class="forecast-icon">
            <div class="forecast-temp">${maxTemp}° / ${minTemp}°</div>
            <div class="forecast-desc">${mainWeather.weather[0].main}</div>
            <div class="forecast-details">
                <div class="forecast-detail">
                    <span>💧</span>
                    <span>${mainWeather.main.humidity}%</span>
                </div>
                <div class="forecast-detail">
                    <span>💨</span>
                    <span>${mainWeather.wind.speed} m/s</span>
                </div>
            </div>
        `;
        dailyForecast.appendChild(card);
    });
}

// Helper Functions
function getWindDirection(degrees) {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
}

function calculateDewPoint(temp, humidity) {
    const a = 17.27;
    const b = 237.7;
    const alpha = ((a * temp) / (b + temp)) + Math.log(humidity / 100);
    const dewPoint = (b * alpha) / (a - alpha);
    return dewPoint;
}

function showStatus(message, type) {
    searchStatus.textContent = message;
    searchStatus.className = `search-status ${type}`;
    setTimeout(() => {
        searchStatus.className = 'search-status';
    }, 5000);
}

// Auto-hide status messages
function updateTime() {
    const now = new Date();
    // Update timestamp if needed
}

// Update time display periodically
setInterval(updateTime, 60000);