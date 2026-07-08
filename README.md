# 🚀 Multi-Tool Hub

A complete web application featuring a **Universal Video Player** and **Weather Dashboard** with real-time data integration.

## 🌐 Live Website

**Visit:** https://arnazsidhu402-wq.github.io/video-player-website

## ✨ Features

### 🎬 Video Player
- Play videos from any source (YouTube, Douyin, Red Note, etc)
- Support for direct video URLs (.mp4, .webm, etc)
- Advanced player controls:
  - ▶ Play/Pause
  - 🔊 Volume control
  - ⏩ Playback speed selection
  - ⛶ Fullscreen mode
  - 📺 Picture-in-Picture
  - 📊 Progress bar with seek
- Video information display (duration, resolution)
- Responsive video container
- Works with CORS-restricted videos via proxy

### 🌤️ Weather Dashboard
- Real-time weather data from OpenWeatherMap
- **Search Options:**
  - By city name
  - By coordinates (latitude, longitude)
  - Geolocation auto-detection
- **Current Weather Display:**
  - Temperature with "feels like"
  - Weather condition and description
  - Humidity and wind speed
- **5-Day Forecast:**
  - Daily forecasts with icons
  - High/low temperatures
  - Weather conditions
- Beautiful weather visualization

### 🎨 General Features
- 📱 Fully responsive design
- 🎯 Smooth page navigation
- 🌈 Modern gradient UI
- ⚡ Fast loading
- 🌙 Dark mode support
- 🔄 Real API integration
- No external dependencies

## 🚀 Getting Started

### Online (Recommended)
Visit: **https://arnazsidhu402-wq.github.io/video-player-website**

### Local Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/arnazsidhu402-wq/video-player-website.git
   ```
2. Open `index.html` in your browser

## 📖 How to Use

### Video Player
1. Navigate to **Video Player** section
2. Paste any video URL in the input field
3. Click **"Load Video"**
4. Use the player controls to play, adjust volume, speed, etc.
5. Enjoy!

**Supported Video Sources:**
- Direct video files (.mp4, .webm, etc)
- YouTube videos
- Douyin videos
- Red Note videos
- Any platform with shareable links

### Weather Dashboard
1. Navigate to **Weather** section
2. Choose one of three options:
   - **Search by City:** Type city name (e.g., "London")
   - **Search by Coordinates:** Enter as "40.7128, -74.0060"
   - **My Location:** Click to use geolocation
3. View current weather and 5-day forecast

## 🔧 Technologies

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **APIs:** OpenWeatherMap (Real weather data)
- **Features:** Geolocation API, Video API, Fetch API
- **Hosting:** GitHub Pages
- **No Dependencies:** Pure vanilla implementation

## 🌐 API Integration

### Weather API
- Provider: OpenWeatherMap (Free tier)
- Endpoints:
  - Current weather
  - 5-day forecast
  - Geolocation lookup
- Rate limit: 60 calls/minute

## 📁 Project Structure

```
video-player-website/
├── index.html          # Main page
├── styles.css          # Styling
├── script.js           # Functionality
├── README.md           # This file
└── weather-dashboard/  # Legacy folder
    └── (old files)
```

## 💡 Features Explained

### Video Player
- **Multiple Video Sources:** Works with any platform
- **Proxy Support:** Handles CORS restrictions
- **Responsive Player:** Adapts to screen size
- **Video Information:** Shows duration and resolution

### Weather Dashboard
- **Real-time Data:** Updates from OpenWeatherMap
- **Smart Search:** Find any city worldwide
- **Geolocation:** Auto-detect your location
- **Beautiful UI:** Modern card-based design

## 🎮 Controls

### Video Player
- **Play/Pause:** Click video or press Space
- **Volume:** Use slider or arrow keys
- **Speed:** Select from dropdown (0.5x - 2x)
- **Fullscreen:** Click button or press F
- **Seek:** Click/drag progress bar

### Weather
- **Search:** Enter query and press Enter
- **Coordinates:** Format as "lat, lon"
- **Location:** Click "My Location" button

## 📱 Browser Support

- ✅ Chrome/Chromium 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ✅ Mobile browsers

## ⚠️ Notes

1. **Video Playback:** Some videos may have CORS restrictions
2. **Geolocation:** Requires HTTPS (works on GitHub Pages)
3. **API Limits:** Free tier limited to 60 calls/minute
4. **Browser Permissions:** Allow location access when prompted

## 🐛 Troubleshooting

### Video Won't Play
- Check if URL is valid
- Try a different video
- Some platforms may block embedding

### Weather Not Loading
- Check internet connection
- Verify location permissions
- Try a different city

### Geolocation Not Working
- Ensure HTTPS is enabled
- Check browser location settings
- Grant permission when prompted

## 🔗 Resources

- [OpenWeatherMap API](https://openweathermap.org/api)
- [MDN Web Docs](https://developer.mozilla.org/)
- [GitHub Pages](https://pages.github.com/)

## 📄 License

MIT License - Free to use and modify

---

**Made with ❤️ for developers and weather enthusiasts**

Version 2.0 | Last Updated: July 2026
