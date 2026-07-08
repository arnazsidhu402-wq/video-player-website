// Configuration
const API_KEY = '98d404b25d4aeb3519b5698ca0b69c5d';
const WEATHER_API = 'https://api.openweathermap.org/data/2.5';
const GEO_API = 'https://api.openweathermap.org/geo/1.0';

// Video proxy services
const VIDEO_PROXIES = [
    'https://cors-anywhere.herokuapp.com/',
    'https://api.codetabs.com/v1/proxy?quest='
];

// Page Navigation
function showPage(pageName) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    const selectedPage = document.getElementById(pageName);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    const activeLink = document.querySelector(`[data-page="${pageName}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.getAttribute('data-page');
        showPage(page);
    });
});

// ==================== VIDEO PLAYER ====================

const videoPlayer = document.getElementById('videoPlayer');
const videoUrl = document.getElementById('videoUrl');
const loadBtn = document.getElementById('loadBtn');
const videoStatus = document.getElementById('videoStatus');
const videoInfo = document.getElementById('videoInfo');

// Load Video
if (loadBtn) {
    loadBtn.addEventListener('click', loadVideo);
    videoUrl.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') loadVideo();
    });
}

async function loadVideo() {
    const url = videoUrl.value.trim();
    
    if (!url) {
        showVideoStatus('Please enter a video URL', 'error');
        return;
    }

    if (!isValidUrl(url)) {
        showVideoStatus('Please enter a valid URL', 'error');
        return;
    }

    showVideoStatus('Loading video...', 'loading');
    loadBtn.disabled = true;

    try {
        // Try direct load first
        await tryLoadVideo(url);
        showVideoStatus('Video loaded successfully!', 'success');
        videoInfo.style.display = 'block';
        updateVideoInfo();
    } catch (error) {
        // Try with CORS proxy
        await tryLoadWithProxy(url);
    }

    loadBtn.disabled = false;
}

async function tryLoadVideo(url) {
    return new Promise((resolve, reject) => {
        const video = videoPlayer;
        video.crossOrigin = 'anonymous';
        
        const onCanPlay = () => {
            video.removeEventListener('canplay', onCanPlay);
            video.removeEventListener('error', onError);
            resolve();
        };
        
        const onError = () => {
            video.removeEventListener('canplay', onCanPlay);
            video.removeEventListener('error', onError);
            reject(new Error('Failed to load video'));
        };

        video.addEventListener('canplay', onCanPlay, { once: true });
        video.addEventListener('error', onError, { once: true });
        
        video.src = url;
        video.load();
    });
}

async function tryLoadWithProxy(url) {
    for (let i = 0; i < VIDEO_PROXIES.length; i++) {
        try {
            const proxyUrl = VIDEO_PROXIES[i] + url;
            await tryLoadVideo(proxyUrl);
            showVideoStatus('Video loaded with proxy!', 'success');
            videoInfo.style.display = 'block';
            updateVideoInfo();
            return;
        } catch (error) {
            console.log(`Proxy ${i + 1} failed`);
        }
    }
    
    // Last attempt: Direct load with blob
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network error');
        
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);
        videoPlayer.src = blobUrl;
        videoPlayer.load();
        
        showVideoStatus('Video loaded successfully!', 'success');
        videoInfo.style.display = 'block';
        updateVideoInfo();
    } catch (error) {
        showVideoStatus('Unable to load video. It may have CORS restrictions. Try a different video.', 'error');
        console.error('Error:', error);
    }
}

function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

function showVideoStatus(message, type) {
    videoStatus.textContent = message;
    videoStatus.className = `status-message ${type}`;
}

function updateVideoInfo() {
    videoPlayer.addEventListener('loadedmetadata', () => {
        const duration = videoPlayer.duration;
        document.getElementById('duration').textContent = formatTime(duration);
        document.getElementById('resolution').textContent = `${videoPlayer.videoWidth}x${videoPlayer.videoHeight}`;
        document.getElementById('format').textContent = 'Video';
    }, { once: true });
}

function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '00:00';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

// ==================== WEATHER DASHBOARD ====================

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const weatherStatus = document.getElementById('weatherStatus');
const weatherContent = document.getElementById('weatherContent');
const forecastContainer = document.getElementById('forecastContainer');

// Weather Events
if (searchBtn) {
    searchBtn.addEventListener('click', searchWeather);
}

if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchWeather();
    });
}

if (locationBtn) {
    locationBtn.addEventListener('click', getUserLocation);
}

// Search Weather
async function searchWeather() {
    const query = searchInput.value.trim();
    
    if (!query) {
        showWeatherStatus('Please enter a city name', 'error');
        return;
    }

    showWeatherStatus('Searching...', 'loading');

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

            const { lat, lon } = geoData[0];
            fetchWeatherData(lat, lon);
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

    showWeatherStatus('Getting your location...', 'loading');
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
async function fetchWeatherData(lat, lon) {
    try {
        const currentResponse = await fetch(
            `${WEATHER_API}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );
        const currentData = await currentResponse.json();

        const forecastResponse = await fetch(
            `${WEATHER_API}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );
        const forecastData = await forecastResponse.json();

        displayCurrentWeather(currentData);
        displayForecast(forecastData);
        weatherContent.style.display = 'block';
        searchInput.value = '';
        showWeatherStatus(`Weather loaded for ${currentData.name}, ${currentData.sys.country}!`, 'success');
    } catch (error) {
        showWeatherStatus('Error: ' + error.message, 'error');
    }
}

// Display Current Weather
function displayCurrentWeather(data) {
    const { name, sys, main, weather, wind, coord } = data;
    const icon = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

    document.getElementById('cityName').textContent = `${name}, ${sys.country}`;
    document.getElementById('weatherDesc').textContent = weather[0].main + ' - ' + weather[0].description;
    document.getElementById('weatherCoords').textContent = `${coord.lat.toFixed(2)}°, ${coord.lon.toFixed(2)}°`;
    document.getElementById('currentTemp').textContent = Math.round(main.temp) + '°';
    document.getElementById('humidity').textContent = main.humidity + '%';
    document.getElementById('wind').textContent = wind.speed + ' m/s';
    document.getElementById('feelsLike').textContent = Math.round(main.feels_like) + '°';
    document.getElementById('weatherIcon').src = icon;
}

// Display Forecast
function displayForecast(data) {
    forecastContainer.innerHTML = '';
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
        const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'short' });

        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="forecast-day">${dayName}</div>
            <img src="${icon}" alt="Weather" class="forecast-icon">
            <div class="forecast-temps">${maxTemp}° / ${minTemp}°</div>
            <div class="forecast-desc">${mainWeather.weather[0].main}</div>
        `;
        forecastContainer.appendChild(card);
    });
}

function showWeatherStatus(message, type) {
    weatherStatus.textContent = message;
    weatherStatus.className = `status-message ${type}`;
}

// Initialize
window.addEventListener('load', () => {
    showPage('home');
});
