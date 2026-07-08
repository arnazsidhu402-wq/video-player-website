# 🌤️ Weather Dashboard

A beautiful, responsive weather dashboard that fetches real-time weather data from the OpenWeatherMap API. Get current conditions, hourly forecasts, 5-day predictions, and detailed weather information.

## ✨ Features

- **🌡️ Current Weather** - Real-time temperature, humidity, pressure, wind speed, and more
- **⏰ Hourly Forecast** - 8-hour detailed forecast with weather conditions
- **📅 5-Day Forecast** - Extended weather predictions with daily highs/lows
- **📍 Geolocation** - Auto-detect your location for instant weather
- **🔍 City Search** - Search by city name or coordinates (lat,lon)
- **📊 Detailed Info** - Sunrise/sunset, UV index, dew point, cloud coverage
- **🎨 Beautiful UI** - Modern gradient design with smooth animations
- **📱 Responsive Design** - Works on desktop, tablet, and mobile
- **🌙 Dark Mode Support** - Automatically adapts to system preferences

## 🚀 Getting Started

### 1. Get Your API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Create a free account
3. Copy your API key from the dashboard

### 2. Setup the Project

1. Clone this repository
2. Open `weather-dashboard/index.html` in your browser
3. Or use GitHub Pages for online access

### 3. Add Your API Key

Edit `weather-dashboard/script.js` and replace the API key:

```javascript
const API_KEY = 'your_api_key_here'; // Replace with your actual API key
```

## 📖 How to Use

### Search by City
1. Type a city name in the search box
2. Press Enter or click the Search button
3. View the weather data

### Search by Coordinates
1. Enter coordinates in format: `40.7128, -74.0060`
2. Press Enter or click Search
3. View the weather for that location

### Use Your Location
1. Click the "My Location" button
2. Allow browser geolocation access
3. Weather for your location will load automatically

## 📊 Data Displayed

### Current Weather
- Temperature (with "feels like")
- Weather condition and description
- Humidity and pressure
- Wind speed and direction
- Visibility and cloud coverage
- UV Index
- Dew Point

### Forecasts
- Hourly forecast (8 hours)
- 5-day forecast with high/low temperatures
- Precipitation chance
- Wind conditions

### Additional Information
- Sunrise and sunset times
- Wind direction (compass)
- Precipitation amount
- Cloud coverage percentage

## 🔧 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **Vanilla JavaScript** - No dependencies
- **OpenWeatherMap API** - Free weather data
- **Geolocation API** - User location detection

## 🌐 API Information

### Free Plan Includes
- Current weather data
- 5-day forecast
- Hourly data
- Geolocation support

### API Endpoints Used
1. **Current Weather** - `/weather` endpoint
2. **Forecast** - `/forecast` endpoint (5-day)
3. **Geolocation** - `/geo/1.0/direct` endpoint
4. **One Call API** - `/onecall` endpoint (optional, for UV index)

## 🎨 Customization

### Change Temperature Unit
Replace `units=metric` with `units=imperial` in the API calls for Fahrenheit.

### Modify Colors
Edit the CSS gradient colors in `styles.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Add More Details
Extend the `displayCurrentWeather()` function to show additional data.

## 📱 Browser Support

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## ⚠️ Important Notes

1. **API Key Required** - The free API key is limited to 60 calls/minute
2. **CORS** - Some API features require proper CORS headers
3. **Geolocation** - Requires HTTPS for geolocation on live sites
4. **Rate Limiting** - Free tier has rate limits; respect them

## 🔒 Security

- Store API keys securely (use environment variables in production)
- Never commit API keys to public repositories
- Consider using a backend service for API calls in production

## 🐛 Troubleshooting

### "City not found"
- Check spelling and try again
- Use city code format if needed

### "API Error"
- Verify your API key is correct
- Check internet connection
- Ensure API calls haven't exceeded rate limit

### Geolocation not working
- Ensure HTTPS is enabled
- Check browser location permissions
- Allow location access when prompted

## 🚀 Deploy to GitHub Pages

1. Go to repository settings
2. Enable GitHub Pages
3. Select `main` branch
4. Your dashboard will be live at `https://username.github.io/repo-name`

## 📚 Resources

- [OpenWeatherMap API Docs](https://openweathermap.org/api)
- [Weather Icons](https://openweathermap.org/weather-conditions)
- [Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)

## 📄 License

MIT License - Feel free to use this project for personal or commercial use.

---

**Made with ❤️ for weather enthusiasts**
