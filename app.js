// ------------------ Immediately Apply Saved Theme Before DOM Loads ------------------
(function applyInitialTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
    }
})();

// ------------------ DOM Ready Functionality ------------------
window.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('audio-player');
    const playBtn = document.querySelector('.pause-play');
    const input = document.querySelector('.progress-bar');
    const currTimeLabel = document.querySelector('.curr-time');
    const totalTimeLabel = document.querySelector('.tot-time');
    const volumeBtn = document.querySelector('.volume-btn');
    const volumeSlider = document.querySelector('.volume-slider');
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.body;

    // ------------------ Audio Player Setup ------------------

    audio.volume = 1;

    playBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            playBtn.classList.remove('fa-circle-play');
            playBtn.classList.add('fa-circle-pause');
        } else {
            audio.pause();
            playBtn.classList.remove('fa-circle-pause');
            playBtn.classList.add('fa-circle-play');
        }
    });

    function secondsToTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    audio.addEventListener('loadedmetadata', () => {
        input.max = Math.floor(audio.duration);
        totalTimeLabel.textContent = secondsToTime(audio.duration);
    });

    audio.addEventListener('timeupdate', () => {
        input.value = Math.floor(audio.currentTime);
        currTimeLabel.textContent = secondsToTime(audio.currentTime);
    });

    input.addEventListener('input', () => {
        audio.currentTime = input.value;
        currTimeLabel.textContent = secondsToTime(input.value);
    });

    volumeBtn.addEventListener('click', () => {
        audio.muted = !audio.muted;

        if (audio.muted || audio.volume === 0) {
            volumeBtn.classList.remove('fa-volume-high');
            volumeBtn.classList.add('fa-volume-xmark');
        } else {
            volumeBtn.classList.remove('fa-volume-xmark');
            volumeBtn.classList.add('fa-volume-high');
        }
    });

    volumeSlider.addEventListener('input', () => {
        const volume = volumeSlider.value / 100;
        audio.volume = volume;

        if (volume === 0) {
            volumeBtn.classList.remove('fa-volume-high');
            volumeBtn.classList.add('fa-volume-xmark');
        } else {
            audio.muted = false;
            volumeBtn.classList.remove('fa-volume-xmark');
            volumeBtn.classList.add('fa-volume-high');
        }
    });

    // ------------------ Theme Toggle and Persistence ------------------

    if (themeToggle) {
        const isLight = body.classList.contains('light-mode');
        themeToggle.classList.toggle('fa-sun', isLight);
        themeToggle.classList.toggle('fa-moon', !isLight);

        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-mode');
            const isNowLight = body.classList.contains('light-mode');
            localStorage.setItem('theme', isNowLight ? 'light' : 'dark');

            themeToggle.classList.toggle('fa-sun', isNowLight);
            themeToggle.classList.toggle('fa-moon', !isNowLight);
        });
    }
});
