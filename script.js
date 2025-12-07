
const soundFiles = {
    dog: 'sounds/dog.mp3', 
    clap: 'sounds/clap.mp3',
    pop: 'sounds/pop.mp3',
    laugh: 'sounds/laugh.mp3',
    ding: 'sounds/ding.mp3',
};

const soundButtons = document.querySelectorAll('.sound-button');
const volumeSlider = document.getElementById('volume');
const muteButton = document.getElementById('mute-button');

let currentVolume = parseFloat(volumeSlider.value);
let isMuted = false;
const audioElements = {}; 

for (const key in soundFiles) {
    audioElements[key] = new Audio(soundFiles[key]);
    audioElements[key].volume = currentVolume;
}

soundButtons.forEach(button => {
    button.addEventListener('click', () => {
        const soundKey = button.getAttribute('data-sound');
        playAudio(soundKey);
    });
});

volumeSlider.addEventListener('input', (event) => {
    currentVolume = parseFloat(event.target.value);
    
    if (currentVolume > 0 && isMuted) {
        toggleMute();
    } else if (currentVolume === 0 && !isMuted) {
        toggleMute();
    }
    
    
    for (const key in audioElements) {
        
        audioElements[key].volume = isMuted ? 0 : currentVolume;
    }
});

muteButton.addEventListener('click', toggleMute);

function playAudio(key) {
    const audio = audioElements[key];
    
    if (audio) {
        audio.pause();
        audio.currentTime = 0;
        audio.play().catch(error => {
            console.error("Audio playback failed:", error);
        });
    }
}

function toggleMute() {
    isMuted = !isMuted;
    
    muteButton.textContent = isMuted ? '🔊 Unmute' : '🔇 Mute';
    muteButton.style.backgroundColor = isMuted ? '#4CAF50' : '#ff6b6b';

    for (const key in audioElements) {
        audioElements[key].volume = isMuted ? 0 : currentVolume;
    }
    volumeSlider.value = isMuted ? 0 : currentVolume;
}