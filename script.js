
// Custom Cursor
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

document.addEventListener('mousedown', () => cursor.classList.add('clicked'));
document.addEventListener('mouseup', () => cursor.classList.remove('clicked'));

// Floating Background Petals
function createBackgroundPetal() {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.animationDuration = (Math.random() * 10 + 10) + 's';
    petal.style.animationDelay = Math.random() * 5 + 's';
    document.body.appendChild(petal);

    setTimeout(() => petal.remove(), 25000);
}

setInterval(createBackgroundPetal, 2000);
for (let i = 0; i < 10; i++) createBackgroundPetal();

// Cursor Trail Petals
let lastTrailTime = 0;
document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastTrailTime > 50) {
        const petal = document.createElement('div');
        petal.className = 'trail-petal';
        petal.style.left = e.clientX + 'px';
        petal.style.top = e.clientY + 'px';
        petal.style.transform = `rotate(${Math.random() * 360}deg)`;
        document.body.appendChild(petal);

        setTimeout(() => petal.remove(), 1000);
        lastTrailTime = now;
    }
});

// Interactive Rose Garden
const gardenMessages = [
    "Your smile lights up my darkest days",
    "The way you laugh makes my heart skip a beat",
    "You understand me like no one else ever could",
    "Every moment with you feels like magic",
    "You make ordinary moments extraordinary",
    "Your kindness inspires me to be better",
    "I love how you see beauty in everything",
    "You're my best friend and my greatest love",
    "Your presence makes every place feel like home"
];

const gardenContainer = document.getElementById('gardenContainer');
gardenMessages.forEach((message, index) => {
    const roseItem = document.createElement('div');
    roseItem.className = 'rose-item';
    roseItem.innerHTML = `
                <svg class="rose-svg" viewBox="0 0 200 200">
                    <ellipse cx="100" cy="80" rx="25" ry="35" fill="#ffb3c1" transform="rotate(-30 100 100)"/>
                    <ellipse cx="100" cy="80" rx="25" ry="35" fill="#ffb3c1" transform="rotate(30 100 100)"/>
                    <ellipse cx="100" cy="80" rx="25" ry="35" fill="#ffb3c1" transform="rotate(90 100 100)"/>
                    <ellipse cx="100" cy="80" rx="25" ry="35" fill="#ff758f" transform="rotate(150 100 100)"/>
                    <ellipse cx="100" cy="80" rx="25" ry="35" fill="#ff758f" transform="rotate(210 100 100)"/>
                    <ellipse cx="100" cy="80" rx="25" ry="35" fill="#ff758f" transform="rotate(270 100 100)"/>
                    <circle cx="100" cy="80" r="15" fill="#e63946"/>
                    <rect x="95" y="80" width="10" height="70" fill="#2d5016" rx="5"/>
                    <ellipse cx="85" cy="110" rx="12" ry="6" fill="#4a7c2f" transform="rotate(-30 85 110)"/>
                    <ellipse cx="115" cy="130" rx="12" ry="6" fill="#4a7c2f" transform="rotate(30 115 130)"/>
                </svg>
                <div class="rose-message">${message}</div>
            `;

    roseItem.addEventListener('click', function () {
        if (!this.classList.contains('bloomed')) {
            this.classList.add('bloomed');
            createConfetti(this.getBoundingClientRect());
        }
    });

    gardenContainer.appendChild(roseItem);
});

// Color Changing Rose
const colorRose = document.getElementById('colorRose');
const colorMessage = document.getElementById('colorMessage');
const colors = [
    { color: '#e63946', message: 'Red - My passionate love for you 🔥' },
    { color: '#ff758f', message: 'Pink - The sweetness you bring to my life 🍬' },
    { color: '#ffd6e0', message: 'Light Pink - The gentle way you care for me 💝' },
    { color: '#a4161a', message: 'Deep Red - The depth of my feelings 💖' },
    { color: '#ff6b9d', message: 'Rose - You are the rose in my garden 🌹' },
    { color: '#c9184a', message: 'Crimson - The fire you light in my heart 🔥' }
];
let colorIndex = 0;

colorRose.addEventListener('click', () => {
    colorIndex = (colorIndex + 1) % colors.length;
    colorRose.style.color = colors[colorIndex].color;
    colorMessage.textContent = colors[colorIndex].message;
    colorMessage.style.animation = 'none';
    setTimeout(() => {
        colorMessage.style.animation = 'fade-in 0.5s ease';
    }, 10);
});

// Puzzle Rose
const puzzleGrid = document.getElementById('puzzleGrid');
const puzzleRoseDisplay = document.getElementById('puzzleRoseDisplay');
const puzzleCompleteMessage = document.getElementById('puzzleCompleteMessage');
let collectedPetals = 0;
const totalPetals = 12;

const petalPositions = [
    { top: '20%', left: '30%', rotate: '0deg' },
    { top: '20%', left: '55%', rotate: '60deg' },
    { top: '40%', left: '70%', rotate: '120deg' },
    { top: '60%', left: '70%', rotate: '180deg' },
    { top: '75%', left: '55%', rotate: '240deg' },
    { top: '75%', left: '30%', rotate: '300deg' },
    { top: '60%', left: '15%', rotate: '0deg' },
    { top: '40%', left: '15%', rotate: '60deg' },
    { top: '35%', left: '35%', rotate: '120deg' },
    { top: '35%', left: '50%', rotate: '180deg' },
    { top: '50%', left: '50%', rotate: '240deg' },
    { top: '50%', left: '35%', rotate: '300deg' }
];

for (let i = 0; i < totalPetals; i++) {
    const petal = document.createElement('div');
    petal.className = 'puzzle-petal';
    petal.textContent = '🌹';
    petal.addEventListener('click', function () {
        if (!this.classList.contains('collected')) {
            this.classList.add('collected');
            collectedPetals++;

            const displayPetal = document.createElement('div');
            displayPetal.className = 'collected-petal';
            displayPetal.style.top = petalPositions[collectedPetals - 1].top;
            displayPetal.style.left = petalPositions[collectedPetals - 1].left;
            displayPetal.style.transform = `rotate(${petalPositions[collectedPetals - 1].rotate})`;
            puzzleRoseDisplay.appendChild(displayPetal);

            setTimeout(() => displayPetal.classList.add('show'), 10);

            if (collectedPetals === totalPetals) {
                setTimeout(() => {
                    puzzleCompleteMessage.textContent = '💖 You completed the rose! Just like how you complete me and make my life whole. You are the missing piece that makes everything perfect. 💖';
                    puzzleCompleteMessage.classList.add('show');
                    for (let j = 0; j < 50; j++) {
                        setTimeout(() => createConfetti(), j * 50);
                    }
                }, 500);
            }
        }
    });
    puzzleGrid.appendChild(petal);
}

// Music Box Rose
const musicRose = document.getElementById('musicRose');
const playMusicBtn = document.getElementById('playMusicBtn');
let isPlaying = false;
const audio = new Audio('song.mp3');

// Handle audio ending
audio.addEventListener('ended', () => {
    stopMusic();
});

function toggleMusic() {
    if (isPlaying) {
        stopMusic();
    } else {
        playMusic();
    }
}

function playMusic() {
    audio.play().then(() => {
        musicRose.classList.add('playing');
        isPlaying = true;
        playMusicBtn.textContent = 'Stop Music';
    }).catch(e => {
        console.error("Audio playback error:", e);
    });
}

function stopMusic() {
    audio.pause();
    audio.currentTime = 0;
    musicRose.classList.remove('playing');
    isPlaying = false;
    playMusicBtn.textContent = 'Play Music';
}

playMusicBtn.addEventListener('click', toggleMusic);
musicRose.addEventListener('click', toggleMusic);

// Reasons Counter
const reasons = [
    "You make me smile even on my worst days",
    "Your laugh is my favorite sound in the world",
    "You believe in me when I don't believe in myself",
    "The way you care for everyone around you",
    "Your beautiful eyes that I could get lost in",
    "How you always know what to say",
    "Your strength inspires me every day",
    "The comfort I feel in your arms",
    "How you make every place feel like home",
    "Your kindness to everyone you meet",
    "The way you understand me without words",
    "Your passion for the things you love",
    "How you make me want to be better",
    "Your incredible sense of humor",
    "The way you light up when you're happy",
    "How patient you are with me",
    "Your beautiful soul that shines through",
    "The adventures we share together",
    "How you make ordinary moments magical",
    "Your unwavering support in everything I do",
    "The way you look at me like I'm special",
    "Your creativity and unique perspective",
    "How you make me feel safe and loved",
    "Your courage to be yourself",
    "The memories we've created together"
];

let currentReason = 0;
const counterDisplay = document.getElementById('counterDisplay');
const reasonCard = document.getElementById('reasonCard');
const nextReasonBtn = document.getElementById('nextReasonBtn');

function showReason() {
    reasonCard.textContent = reasons[currentReason];
}

nextReasonBtn.addEventListener('click', () => {
    currentReason = (currentReason + 1) % reasons.length;
    counterDisplay.textContent = `Reason #${currentReason + 1}`;
    reasonCard.style.animation = 'none';
    setTimeout(() => {
        reasonCard.style.animation = 'card-flip 0.6s ease';
        showReason();
    }, 10);
    createConfetti();
});

showReason();

// Confetti Function
function createConfetti(rect) {
    const centerX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const centerY = rect ? rect.top + rect.height / 2 : window.innerHeight / 3;

    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = centerX + (Math.random() - 0.5) * 100 + 'px';
            confetti.style.top = centerY + 'px';
            confetti.style.background = ['#e63946', '#ff758f', '#ffd6e0', '#d4af37'][Math.floor(Math.random() * 4)];
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 3000);
        }, i * 30);
    }
}

// Click anywhere for petal burst
document.addEventListener('click', (e) => {
    if (!e.target.closest('button') && !e.target.closest('.rose-item') && !e.target.closest('.puzzle-petal')) {
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const petal = document.createElement('div');
                petal.className = 'trail-petal';
                petal.style.left = e.clientX + (Math.random() - 0.5) * 100 + 'px';
                petal.style.top = e.clientY + (Math.random() - 0.5) * 100 + 'px';
                petal.style.background = ['#e63946', '#ff758f', '#ffb3c1'][Math.floor(Math.random() * 3)];
                document.body.appendChild(petal);

                setTimeout(() => petal.remove(), 1000);
            }, i * 30);
        }
    }
});
