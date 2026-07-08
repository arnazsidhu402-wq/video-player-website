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
pasteBtn.addEventListener('click', async () => {
    try {
        const text = await navigator.clipboard.readText();
        videoLink.value = text;
        updateLinkStatus('Link pasted successfully!', 'success');
    } catch (err) {
        updateLinkStatus('Unable to read clipboard', 'error');
    }
});

// Play button functionality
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

// Validate video link
function isValidVideoLink(url) {
    const douyinPattern = /v\.douyin\.com/i;
    const rednotePattern = /xhslink\.com/i;
    return douyinPattern.test(url) || rednotePattern.test(url);
}

// Load video using API/proxy
async function loadVideoFromLink(url) {
    try {
        updateLinkStatus('Loading video...', 'success');
        
        // Using a CORS proxy to fetch the video
        // This is a workaround for CORS restrictions
        const proxyUrl = 'https://cors-anywhere.herokuapp.com/';
        
        // Extract video ID from URL
        const videoId = extractVideoId(url);
        
        if (!videoId) {
            updateLinkStatus('Could not extract video ID from link', 'error');
            return;
        }

        // Try direct video URL first (may not work due to CORS)
        const videoUrl = getDirectVideoUrl(url, videoId);
        
        videoPlayer.src = videoUrl;
        videoPlayer.load();
        
        updateLinkStatus('Video loaded successfully! Ready to play.', 'success');
    } catch (error) {
        updateLinkStatus('Error loading video: ' + error.message, 'error');
    }
}

// Extract video ID from URL
function extractVideoId(url) {
    const douyinMatch = url.match(/v\.douyin\.com\/.+/i);
    const rednoteMatch = url.match(/xhslink\.com\/[a-zA-Z0-9]+/i);
    
    if (douyinMatch) {
        return douyinMatch[0];
    } else if (rednoteMatch) {
        return rednoteMatch[0];
    }
    return null;
}

// Get direct video URL (simplified approach)
function getDirectVideoUrl(url, videoId) {
    // For Douyin and Red Note, we return the original URL
    // In production, you would need a backend service to:
    // 1. Accept the URL
    // 2. Fetch the actual video file
    // 3. Return a playable stream
    
    // This is a placeholder - actual implementation needs backend
    return url;
}

// Update link status message
function updateLinkStatus(message, type) {
    linkStatus.textContent = message;
    linkStatus.className = `link-status ${type}`;
}

// Play/Pause functionality
playPauseBtn.addEventListener('click', () => {
    if (videoPlayer.paused) {
        videoPlayer.play();
        playPauseBtn.textContent = '⏸';
    } else {
        videoPlayer.pause();
        playPauseBtn.textContent = '▶';
    }
});

// Update play/pause button based on video state
videoPlayer.addEventListener('play', () => {
    playPauseBtn.textContent = '⏸';
});

videoPlayer.addEventListener('pause', () => {
    playPauseBtn.textContent = '▶';
});

// Volume control
volumeSlider.addEventListener('input', (e) => {
    videoPlayer.volume = e.target.value / 100;
    updateVolumeIcon();
});

volumeBtn.addEventListener('click', () => {
    if (videoPlayer.volume > 0) {
        videoPlayer.volume = 0;
        volumeSlider.value = 0;
        volumeBtn.textContent = '🔇';
    } else {
        videoPlayer.volume = 0.5;
        volumeSlider.value = 50;
        updateVolumeIcon();
    }
});

function updateVolumeIcon() {
    const volume = videoPlayer.volume;
    if (volume === 0) {
        volumeBtn.textContent = '🔇';
    } else if (volume < 0.5) {
        volumeBtn.textContent = '🔉';
    } else {
        volumeBtn.textContent = '🔊';
    }
}

// Speed control
speedControl.addEventListener('change', (e) => {
    videoPlayer.playbackRate = e.target.value;
});

// Progress bar functionality
progressBar.addEventListener('input', (e) => {
    const percentage = e.target.value;
    videoPlayer.currentTime = (percentage / 100) * videoPlayer.duration;
});

videoPlayer.addEventListener('timeupdate', () => {
    if (videoPlayer.duration) {
        const percentage = (videoPlayer.currentTime / videoPlayer.duration) * 100;
        progressBar.value = percentage;
        progress.style.width = percentage + '%';
        timeDisplay.textContent = formatTime(videoPlayer.currentTime) + ' / ' + formatTime(videoPlayer.duration);
    }
});

// Format time in MM:SS format
function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

// Fullscreen functionality
fullscreenBtn.addEventListener('click', () => {
    if (document.fullscreenElement) {
        document.exitFullscreen();
    } else {
        videoPlayer.requestFullscreen().catch(err => {
            console.error('Error attempting to enable fullscreen:', err);
        });
    }
});

// Picture-in-Picture functionality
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

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (document.activeElement === videoLink) return; // Don't trigger shortcuts when typing in input
    
    switch(e.key.toLowerCase()) {
        case ' ':
            e.preventDefault();
            playPauseBtn.click();
            break;
        case 'f':
            fullscreenBtn.click();
            break;
        case 'p':
            pipBtn.click();
            break;
        case 'arrowup':
            e.preventDefault();
            videoPlayer.volume = Math.min(1, videoPlayer.volume + 0.1);
            volumeSlider.value = videoPlayer.volume * 100;
            updateVolumeIcon();
            break;
        case 'arrowdown':
            e.preventDefault();
            videoPlayer.volume = Math.max(0, videoPlayer.volume - 0.1);
            volumeSlider.value = videoPlayer.volume * 100;
            updateVolumeIcon();
            break;
        case 'arrowright':
            e.preventDefault();
            videoPlayer.currentTime += 5;
            break;
        case 'arrowleft':
            e.preventDefault();
            videoPlayer.currentTime -= 5;
            break;
    }
});

// Initialize
updateVolumeIcon();