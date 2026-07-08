// Weather API
const WEATHER_API = 'https://api.openweathermap.org/data/2.5';
const GEO_API = 'https://api.openweathermap.org/geo/1.0';
const API_KEY = '98d404b25d4aeb3519b5698ca0b69c5d';

// Page Navigation
function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const page = document.getElementById(pageName);
    if (page) {
        page.classList.add('active');
    }

    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    const newActive = document.querySelector(`[onclick="showPage('${pageName}')"]`);
    if (newActive) {
        newActive.classList.add('active');
    }
}

// ==================== VIDEO PLAYER ====================

function loadVideo() {
    const url = document.getElementById('urlInput').value.trim();
    const message = document.getElementById('message');
    const video = document.getElementById('player');

    if (!url) {
        showMessage('Please enter a video URL', 'error');
        return;
    }

    // Validate URL format
    try {
        new URL(url);
    } catch (e) {
        showMessage('Please enter a valid URL', 'error');
        return;
    }

    showMessage('Loading video...', 'loading');

    // Try to load the video
    video.src = url;
    video.type = 'video/mp4';

    // Handle video load success
    video.addEventListener('canplay', function() {
        showMessage('Video loaded successfully! ��', 'success');
    }, { once: true });

    // Handle video load error
    video.addEventListener('error', function() {
        showMessage('Video could not be loaded. Try a different URL or check if the video is public.', 'error');
    }, { once: true });

    video.load();
}

function showMessage(text, type) {
    const message = document.getElementById('message');
    message.textContent = text;
    message.className = `message ${type}`;
}

function copyToClipboard(element) {
    const text = element.textContent;
    navigator.clipboard.writeText(text).then(() => {
        element.style.background = '#667eea';
        element.style.color = 'white';
        setTimeout(() => {
            element.style.background = 'white';
            element.style.color = '#667eea';
        }, 1000);
    });
}

// ==================== WEATHER DASHBOARD ====================

function searchWeather() {
    const city = document.getElementById('cityInput').value.trim();
    
    if (!city) {
        showWeatherMessage('Please enter a city name', 'error');
        return;
    }

    showWeatherMessage('Searching...', 'loading');

    // Check if it's coordinates
    const coordMatch = city.match(/^([\d.-]+)\s*,\s*([\d.-]+)$/);
    
    if (coordMatch) {
        const lat = parseFloat(coordMatch[1]);
        const lon = parseFloat(coordMatch[2]);
        fetchWeatherData(lat, lon);
    } else {
        // Search by city name
        fetch(`${GEO_API}/direct?q=${city}&limit=1&appid=${API_KEY}`)
            .then(res => res.json())
            .then(data => {
                if (data.length === 0) {
                    showWeatherMessage('City not found', 'error');
                    return;
                }
                const { lat, lon } = data[0];
                fetchWeatherData(lat, lon);
            })
            .catch(err => {
                showWeatherMessage('Error searching city: ' + err.message, 'error');
            });
    }
}

function getLocation() {
    if (!navigator.geolocation) {
        showWeatherMessage('Geolocation not supported', 'error');
        return;
    }

    showWeatherMessage('Getting your location...', 'loading');

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            fetchWeatherData(latitude, longitude);
        },
        (error) => {
            showWeatherMessage('Unable to get location: ' + error.message, 'error');
        }
    );
}

function fetchWeatherData(lat, lon) {
    Promise.all([
        fetch(`${WEATHER_API}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`).then(r => r.json()),
        fetch(`${WEATHER_API}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`).then(r => r.json())
    ])
    .then(([current, forecast]) => {
        displayWeather(current, forecast);
        showWeatherMessage('', 'success');
    })
    .catch(err => {
        showWeatherMessage('Error fetching weather: ' + err.message, 'error');
    });
}

function displayWeather(current, forecast) {
    const { name, sys, main, weather, wind } = current;
    const icon = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

    document.getElementById('cityName').textContent = `${name}, ${sys.country}`;
    document.getElementById('description').textContent = weather[0].main + ' - ' + weather[0].description;
    document.getElementById('temp').textContent = Math.round(main.temp) + '°';
    document.getElementById('humidity').textContent = main.humidity + '%';
    document.getElementById('wind').textContent = wind.speed + ' m/s';
    document.getElementById('feelsLike').textContent = Math.round(main.feels_like) + '°';
    document.getElementById('pressure').textContent = main.pressure + ' mb';
    document.getElementById('icon').src = icon;

    // Display forecast
    const dailyData = {};
    forecast.list.forEach(item => {
        const date = new Date(item.dt * 1000).toLocaleDateString();
        if (!dailyData[date]) dailyData[date] = [];
        dailyData[date].push(item);
    });

    const forecastGrid = document.getElementById('forecast');
    forecastGrid.innerHTML = '';

    Object.entries(dailyData).slice(0, 5).forEach(([date, items]) => {
        const temps = items.map(item => item.main.temp);
        const maxTemp = Math.round(Math.max(...temps));
        const minTemp = Math.round(Math.min(...temps));
        const midItem = items[Math.floor(items.length / 2)];
        const icon = `https://openweathermap.org/img/wn/${midItem.weather[0].icon}@2x.png`;
        const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="forecast-day">${dayName}</div>
            <img src="${icon}" alt="Weather" class="forecast-icon">
            <div class="forecast-temps">${maxTemp}°/${minTemp}°</div>
            <div class="forecast-desc">${midItem.weather[0].main}</div>
        `;
        forecastGrid.appendChild(card);
    });

    document.getElementById('weatherContent').style.display = 'block';
    document.getElementById('cityInput').value = '';
}

function showWeatherMessage(text, type) {
    const message = document.getElementById('weatherMessage');
    message.textContent = text;
    message.className = `message ${type}`;
}

// Initialize
window.addEventListener('load', () => {
    showPage('home');
});
