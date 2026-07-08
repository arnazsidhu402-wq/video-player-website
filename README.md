# 🚀 Multi-Tool Hub

A complete web application featuring a Universal Video Player and Weather Dashboard. Access real-time weather information and play videos from Douyin and Red Note all in one place.

## 🌐 Live Website

**Visit:** https://arnazsidhu402-wq.github.io/video-player-website

## ✨ Features

### 🎬 Universal Video Player
- Play videos from **Douyin** and **Red Note**
- **Advanced Controls:**
  - ▶ Play/Pause
  - ⏩ Speed control (0.5x to 2x)
  - 🔊 Volume control with mute
  - ⛶ Fullscreen mode
  - 📺 Picture-in-Picture
  - Progress bar with seek functionality
  - Time display
- 📋 Easy paste functionality
- 🎨 Beautiful dark UI

### 🌤️ Weather Dashboard
- **Real-time weather data** with OpenWeatherMap API
- **Current weather:** Temperature, humidity, wind speed, pressure, visibility
- **Hourly forecast:** 8-hour detailed breakdown
- **5-Day forecast:** Extended weather predictions
- **Geolocation:** Auto-detect your location
- **City search:** Search by city name or coordinates
- **Additional info:** Sunrise/sunset, UV index, dew point, cloud coverage
- 🌍 Works worldwide

### 🎯 General Features
- 📱 Fully responsive design
- 🌙 Dark mode support
- ⚡ Fast and lightweight
- 🎨 Modern gradient UI
- ⌨️ Keyboard shortcuts
- 🔄 Smooth page transitions

## 🚀 Getting Started

### Option 1: Use Online (Recommended)
Just visit: https://arnazsidhu402-wq.github.io/video-player-website

### Option 2: Local Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/arnazsidhu402-wq/video-player-website.git
   ```
2. Navigate to the folder:
   ```bash
   cd video-player-website
   ```
3. Open `index.html` in your browser

## 📖 How to Use

### Video Player
1. Go to the **Video Player** section
2. Copy a video link from Douyin or Red Note
3. Paste it in the input field
4. Click **Play**
5. Enjoy! Use the controls as needed

**Supported Links:**
- Douyin: `https://v.douyin.com/xxxxx`
- Red Note: `http://xhslink.com/xxxxx`

### Weather Dashboard
1. Go to the **Weather** section
2. **Option A:** Search by city name (e.g., "London")
3. **Option B:** Use coordinates (e.g., "40.7128, -74.0060")
4. **Option C:** Click "My Location" for auto-detection
5. View detailed weather information

## 🔧 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **Vanilla JavaScript** - No dependencies
- **OpenWeatherMap API** - Free weather data
- **Geolocation API** - User location detection

## 📊 API Integration

### Weather API
- **Provider:** OpenWeatherMap (Free tier)
- **Endpoints:**
  - Current weather data
  - 5-day forecast
  - Geolocation lookup
- **Rate Limit:** 60 calls/minute (Free plan)

## 🎨 Customization

### Change Colors
Edit the gradient in `styles.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Add More Videos
Extend the supported video platforms by modifying the URL validation in `script.js`.

### Change Temperature Units
Replace `units=metric` with `units=imperial` for Fahrenheit.

## 📱 Browser Support

- ✅ Chrome/Chromium 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ✅ Mobile browsers

## ⚠️ Important Notes

1. **Video Links:** Some videos may have CORS or access restrictions
2. **Geolocation:** Requires HTTPS (works on localhost and GitHub Pages)
3. **API Rate Limiting:** Free tier is limited to 60 API calls/minute
4. **Browser Permissions:** Allow location access when prompted for geolocation

## 🐛 Troubleshooting

### Video won't play
- Ensure the link is correct (Douyin or Red Note)
- Some videos may have regional restrictions
- Try copying the link again

### Weather not loading
- Check your internet connection
- Verify location permissions are enabled
- Try searching for a different city

### Geolocation not working
- Ensure HTTPS is enabled (works on GitHub Pages)
- Allow location access in browser settings
- Some countries block geolocation services

## 📂 Project Structure

```
video-player-website/
├── index.html              # Main page
├── styles.css             # Styling
├── script.js              # JavaScript
├── README.md              # Documentation
└── weather-dashboard/     # Legacy folder
    ├── index.html
    ├── styles.html
    └── script.js
```

## 🔗 Resources

- [OpenWeatherMap API](https://openweathermap.org/api)
- [MDN Web Docs](https://developer.mozilla.org/)
- [GitHub Pages](https://pages.github.com/)

## 📝 License

MIT License - Feel free to use and modify for personal or commercial projects.

## 🙏 Support

If you find this project helpful, please give it a ⭐ on GitHub!

---

**Made with ❤️ for developers and weather enthusiasts**

Version: 1.0.0 | Last Updated: July 2026
