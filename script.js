// OpenWeatherMap API Configuration
const API_KEY = '98d404b25d4aeb3519b5698ca0b69c5d'; // Free API key for demo
const API_BASE = 'https://api.openweathermap.org/data/2.5';
const GEO_API = 'https://api.openweathermap.org/geo/1.0';

// Page Navigation
function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show selected page
    const selectedPage = document.getElementById(pageName);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    const activeLink = document.querySelector(`[data-page="${pageName}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }

    // Initialize weather on first load
    if (pageName === 'weather' && document.getElementById('cityName').textContent === 'Loading...') {
        fetchWeatherData(40.7128, -74.0060, 'New York');
    }
}

// Navigation Links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.getAttribute('data-page');
        showPage(page);
    });
});

// ==================== VIDEO PLAYER ====================

const videoPlayer = document.getElementById('videoPlayer');
const videoLink = document.getElementById('videoLink');
const pasteBtn = document.getElementById('pasteBtn');
const playBtn = document.getElementById('playBtn');
const linkStatus = document.getElementById('linkStatus');
const playPauseBtn = document.getElementById('playPauseBtn');
const volumeBtn = document.getElementById('volumeBtn');
const volumeSlider = document.getElementById('volumeSlider');
const speedControl = document.getElementById('speedControl');
const progressBar = document.getElementById('progressBar');
const progress = document.getElementById('progress');
const timeDisplay = document.getElementById('timeDisplay');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const pipBtn = document.getElementById('pipBtn');

// Paste button functionality
if (pasteBtn) {
    pasteBtn.addEventListener('click', async () => {
        try {
            const text = await navigator.clipboard.readText();
            videoLink.value = text;
            updateLinkStatus('Link pasted successfully!', 'success');
        } catch (err) {
            updateLinkStatus('Unable to read clipboard', 'error');
        }
    });
}

// Play button functionality
if (playBtn) {
    playBtn.addEventListener('click', () => {
        const url = videoLink.value.trim();
        
        if (!url) {
            updateLinkStatus('Please paste a video link first', 'error');
            return;
        }

        if (!isValidVideoLink(url)) {
            updateLinkStatus('Invalid link format. Please use Douyin or Red Note links', 'error');
            return;
        }

        loadVideoFromLink(url);
    });
}

// Validate video link
function isValidVideoLink(url) {
    const douyinPattern = /v\.douyin\.com/i;
    const rednotePattern = /xhslink\.com/i;
    return douyinPattern.test(url) || rednotePattern.test(url);
}

// Load video from link
async function loadVideoFromLink(url) {
    try {
        updateLinkStatus('Loading video...', 'success');
        videoPlayer.src = url;
        videoPlayer.load();
        updateLinkStatus('Video loaded! Note: Some videos may have restrictions.', 'success');
    } catch (error) {
        updateLinkStatus('Error: ' + error.message, 'error');
    }
}

// Update link status
function updateLinkStatus(message, type) {
    if (!linkStatus) return;
    linkStatus.textContent = message;
    linkStatus.className = `link-status ${type}`;
}

// Video Player Controls
if (playPauseBtn) {
    playPauseBtn.addEventListener('click', () => {
        if (videoPlayer.paused) {
            videoPlayer.play();
            playPauseBtn.textContent = '⏸';
        } else {
            videoPlayer.pause();
            playPauseBtn.textContent = '▶';
        }
    });
}

if (videoPlayer) {
    videoPlayer.addEventListener('play', () => {
        if (playPauseBtn) playPauseBtn.textContent = '⏸';
    });

    videoPlayer.addEventListener('pause', () => {
        if (playPauseBtn) playPauseBtn.textContent = '▶';
    });
}

// Volume Control
if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => {
        videoPlayer.volume = e.target.value / 100;
        updateVolumeIcon();
    });
}

if (volumeBtn) {
    volumeBtn.addEventListener('click', () => {
        if (videoPlayer.volume > 0) {
            videoPlayer.volume = 0;
            if (volumeSlider) volumeSlider.value = 0;
            volumeBtn.textContent = '🔇';
        } else {
            videoPlayer.volume = 0.5;
            if (volumeSlider) volumeSlider.value = 50;
            updateVolumeIcon();
        }
    });
}

function updateVolumeIcon() {
    if (!volumeBtn) return;
    const volume = videoPlayer.volume;
    if (volume === 0) {
        volumeBtn.textContent = '🔇';
    } else if (volume < 0.5) {
        volumeBtn.textContent = '🔉';
    } else {
        volumeBtn.textContent = '🔊';
    }
}

// Speed Control
if (speedControl) {
    speedControl.addEventListener('change', (e) => {
        videoPlayer.playbackRate = e.target.value;
    });
}

// Progress Bar
if (progressBar) {
    progressBar.addEventListener('input', (e) => {
        const percentage = e.target.value;
        videoPlayer.currentTime = (percentage / 100) * videoPlayer.duration;
    });
}

if (videoPlayer) {
    videoPlayer.addEventListener('timeupdate', () => {
        if (videoPlayer.duration) {
            const percentage = (videoPlayer.currentTime / videoPlayer.duration) * 100;
            if (progressBar) progressBar.value = percentage;
            if (progress) progress.style.width = percentage + '%';
            if (timeDisplay) timeDisplay.textContent = formatTime(videoPlayer.currentTime) + ' / ' + formatTime(videoPlayer.duration);
        }
    });
}

function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

// Fullscreen
if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            videoPlayer.requestFullscreen().catch(err => console.error(err));
        }
    });
}

// Picture-in-Picture
if (pipBtn) {
    pipBtn.addEventListener('click', async () => {
        try {
            if (document.pictureInPictureElement) {
                await document.exitPictureInPicture();
            } else {
                await videoPlayer.requestPictureInPicture();
            }
        } catch (error) {
            updateLinkStatus('Picture-in-Picture not supported', 'error');
        }
    });
}

// ==================== WEATHER DASHBOARD ====================

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const searchStatus = document.getElementById('searchStatus');
const hourlyForecast = document.getElementById('hourlyForecast');
const dailyForecast = document.getElementById('dailyForecast');

// Weather Search Events
if (searchBtn) {
    searchBtn.addEventListener('click', () => searchWeather());
}

if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchWeather();
    });
}

if (locationBtn) {
    locationBtn.addEventListener('click', getUserLocation);
}

// Search Weather Function
async function searchWeather() {
    const query = searchInput.value.trim();
    
    if (!query) {
        showWeatherStatus('Please enter a city name', 'error');
        return;
    }

    showWeatherStatus('Searching...', 'success');

    try {
        const coordMatch = query.match(/^([\d.-]+)\s*,\s*([\d.-]+)$/);
        
        if (coordMatch) {
            const lat = parseFloat(coordMatch[1]);
            const lon = parseFloat(coordMatch[2]);
            fetchWeatherData(lat, lon);
        } else {
            const geoResponse = await fetch(`${GEO_API}/direct?q=${query}&limit=1&appid=${API_KEY}`);
            const geoData = await geoResponse.json();

            if (geoData.length === 0) {
                showWeatherStatus('City not found', 'error');
                return;
            }

            const { lat, lon, name } = geoData[0];
            fetchWeatherData(lat, lon, name);
        }
    } catch (error) {
        showWeatherStatus('Error: ' + error.message, 'error');
    }
}

// Get User Location
function getUserLocation() {
    if (!navigator.geolocation) {
        showWeatherStatus('Geolocation not supported', 'error');
        return;
    }

    showWeatherStatus('Getting location...', 'success');
    locationBtn.disabled = true;

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            fetchWeatherData(latitude, longitude);
            locationBtn.disabled = false;
        },
        (error) => {
            showWeatherStatus('Unable to get location', 'error');
            locationBtn.disabled = false;
        }
    );
}

// Fetch Weather Data
async function fetchWeatherData(lat, lon, cityName = null) {
    try {
        const currentResponse = await fetch(
            `${API_BASE}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );
        const currentData = await currentResponse.json();

        if (currentResponse.status !== 200) {
            throw new Error(currentData.message);
        }

        const forecastResponse = await fetch(
            `${API_BASE}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );
        const forecastData = await forecastResponse.json();

        displayCurrentWeather(currentData);
        displayHourlyForecast(forecastData);
        displayDailyForecast(forecastData);
        searchInput.value = '';
        showWeatherStatus(`Weather loaded for ${currentData.name}!`, 'success');
    } catch (error) {
        showWeatherStatus('Error: ' + error.message, 'error');
    }
}

// Display Current Weather
function displayCurrentWeather(data) {
    const { name, sys, main, weather, wind, clouds, visibility } = data;
    const icon = `https://openweathermap.org/img/wn/${weather[0].icon}@4x.png`;

    document.getElementById('cityName').textContent = `${name}, ${sys.country}`;
    document.getElementById('weatherDescription').textContent = weather[0].main;
    document.getElementById('weatherCoords').textContent = `Lat: ${data.coord.lat.toFixed(2)}°, Lon: ${data.coord.lon.toFixed(2)}°`;
    document.getElementById('currentTemp').textContent = Math.round(main.temp) + '°';
    document.getElementById('feelsLike').textContent = Math.round(main.feels_like) + '°';
    document.getElementById('humidity').textContent = main.humidity + '%';
    document.getElementById('pressure').textContent = main.pressure + ' mb';
    document.getElementById('windSpeed').textContent = wind.speed + ' m/s';
    document.getElementById('visibility').textContent = (visibility / 1000).toFixed(1) + ' km';
    document.getElementById('weatherIcon').src = icon;
    document.getElementById('uvIndex').textContent = 'N/A';

    const windDir = getWindDirection(wind.deg);
    document.getElementById('windDirection').textContent = windDir + ' (' + wind.deg + '°)';
    document.getElementById('sunrise').textContent = new Date(sys.sunrise * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('sunset').textContent = new Date(sys.sunset * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('cloudCoverage').textContent = clouds.all + '%';

    const precipitation = data.rain ? (data.rain['1h'] || 0) : 0;
    document.getElementById('precipitation').textContent = precipitation.toFixed(1) + ' mm';

    const dewPoint = calculateDewPoint(main.temp, main.humidity);
    document.getElementById('dewPoint').textContent = Math.round(dewPoint) + '°';
}

// Display Hourly Forecast
function displayHourlyForecast(data) {
    hourlyForecast.innerHTML = '';
    const hourlyData = data.list.slice(0, 8);

    hourlyData.forEach((item) => {
        const time = new Date(item.dt * 1000);
        const icon = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;
        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="forecast-time">${time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>
            <img src="${icon}" alt="Weather" class="forecast-icon">
            <div class="forecast-temp">${Math.round(item.main.temp)}°</div>
            <div class="forecast-desc">${item.weather[0].main}</div>
            <div class="forecast-details">
                <div class="forecast-detail"><span>💧</span><span>${item.main.humidity}%</span></div>
                <div class="forecast-detail"><span>💨</span><span>${item.wind.speed} m/s</span></div>
            </div>
        `;
        hourlyForecast.appendChild(card);
    });
}

// Display Daily Forecast
function displayDailyForecast(data) {
    dailyForecast.innerHTML = '';
    const dailyData = {};

    data.list.forEach((item) => {
        const date = new Date(item.dt * 1000).toLocaleDateString();
        if (!dailyData[date]) dailyData[date] = [];
        dailyData[date].push(item);
    });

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
                <div class="forecast-detail"><span>💧</span><span>${mainWeather.main.humidity}%</span></div>
                <div class="forecast-detail"><span>💨</span><span>${mainWeather.wind.speed} m/s</span></div>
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
    return (b * alpha) / (a - alpha);
}

function showWeatherStatus(message, type) {
    if (!searchStatus) return;
    searchStatus.textContent = message;
    searchStatus.className = `search-status ${type}`;
}

// Initialize
window.addEventListener('load', () => {
    showPage('home');
    if (volumeBtn) updateVolumeIcon();
});
