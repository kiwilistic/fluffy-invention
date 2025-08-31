// IPTV Player Script for Sky Glass
document.addEventListener('DOMContentLoaded', function() {
    const videoPlayer = document.getElementById('videoPlayer');
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const stopBtn = document.getElementById('stopBtn');
    const loadBtn = document.getElementById('loadBtn');
    const streamUrl = document.getElementById('streamUrl');
    const channelList = document.getElementById('channelList');
    const statusBar = document.getElementById('statusBar');
    
    let hls = null;
    
    // Function to load and play a stream
    function loadStream(url) {
        // Clear previous HLS instance if exists
        if (hls) {
            hls.destroy();
        }
        
        // Update status bar
        statusBar.textContent = 'Loading stream...';
        
        if (Hls.isSupported()) {
            hls = new Hls();
            hls.loadSource(url);
            hls.attachMedia(videoPlayer);
            hls.on(Hls.Events.MANIFEST_PARSED, function() {
                statusBar.textContent = 'Stream loaded successfully';
                videoPlayer.play();
            });
            hls.on(Hls.Events.ERROR, function(event, data) {
                statusBar.textContent = 'Error loading stream: ' + data.type + ' - ' + data.details;
                console.error('HLS Error:', data);
            });
        } else if (videoPlayer.canPlayType('application/vnd.apple.mpegurl')) {
            // For Safari
            videoPlayer.src = url;
            videoPlayer.addEventListener('loadedmetadata', function() {
                statusBar.textContent = 'Stream loaded successfully';
                videoPlayer.play();
            });
            videoPlayer.addEventListener('error', function() {
                statusBar.textContent = 'Error loading stream in Safari';
            });
        } else {
            statusBar.textContent = 'HLS is not supported in your browser';
        }
    }
    
    // Play button event
    playBtn.addEventListener('click', function() {
        if (videoPlayer.paused) {
            videoPlayer.play();
            statusBar.textContent = 'Playing stream';
        }
    });
    
    // Pause button event
    pauseBtn.addEventListener('click', function() {
        if (!videoPlayer.paused) {
            videoPlayer.pause();
            statusBar.textContent = 'Stream paused';
        }
    });
    
    // Stop button event
    stopBtn.addEventListener('click', function() {
        if (hls) {
            hls.destroy();
            hls = null;
        }
        videoPlayer.pause();
        videoPlayer.currentTime = 0;
        statusBar.textContent = 'Player stopped';
    });
    
    // Load custom stream button event
    loadBtn.addEventListener('click', function() {
        const url = streamUrl.value.trim();
        if (url) {
            loadStream(url);
        } else {
            statusBar.textContent = 'Please enter a valid stream URL';
        }
    });
    
    // Channel selection events
    channelList.addEventListener('click', function(e) {
        if (e.target.closest('.channel-item')) {
            const channelItem = e.target.closest('.channel-item');
            const url = channelItem.getAttribute('data-url');
            
            // Update active channel
            document.querySelectorAll('.channel-item').forEach(item => {
                item.classList.remove('active');
            });
            channelItem.classList.add('active');
            
            // Load the selected stream
            loadStream(url);
        }
    });
    
    // Load the first channel by default
    const firstChannel = document.querySelector('.channel-item');
    if (firstChannel) {
        loadStream(firstChannel.getAttribute('data-url'));
    }
});