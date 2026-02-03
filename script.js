let noClickCount = 0;
const noTexts = [
    "No",
    "Think again 👀",
    "Last chance 🥺",
    "Are you sure?? 😭"
];

function turnPage(fromId, toId) {
    const fromPage = document.getElementById(`page${fromId}`);
    const toPage = document.getElementById(`page${toId}`);

    fromPage.classList.remove('active');
    fromPage.classList.add('hidden');

    // Slight delay for transition effect
    setTimeout(() => {
        toPage.classList.remove('hidden');
        toPage.classList.add('active');

        // Attempt to play music on first interaction if not playing
        const music = document.getElementById('bgMusic');
        if (music.paused) {
            music.play().then(() => {
                document.getElementById('musicToggle').classList.remove('hidden');
            }).catch(e => console.log("Auto-play prevented"));
        }
    }, 400);
}

function handleNo() {
    noClickCount++;
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');

    // Cycle text
    const textIndex = noClickCount % noTexts.length;
    noBtn.innerText = noTexts[textIndex];

    // Grow Yes button
    const currentWidth = yesBtn.offsetWidth;
    const currentHeight = yesBtn.offsetHeight;

    yesBtn.style.width = `${currentWidth + 100}px`;
    yesBtn.style.height = `${currentHeight + 100}px`;

    // Shake animation
    noBtn.classList.add('shake');
    setTimeout(() => {
        noBtn.classList.remove('shake');
    }, 500);
}

function handleYes() {
    turnPage(2, 3);

    // Change background to a lighter romantic purple for the body
    document.body.style.background = "linear-gradient(135deg, #e1bee7 0%, #ba68c8 100%)";

    // Celebrate
    createFlowers();
    setInterval(createPetal, 300);
}

function createFlowers() {
    const container = document.getElementById('flower-container');
    // Mix of Red and "Black" (Dark) roses using filters or emojis
    const flowers = ['🌹', '🌹', '🌹', '🌹', '🌹'];

    for (let i = 0; i < 5; i++) {
        const span = document.createElement('span');
        span.innerText = flowers[i];
        span.className = 'rose';
        // Alternating styles for visual interest
        if (i % 2 !== 0) {
            span.style.filter = "grayscale(100%) brightness(0.3)"; // Make it look like a black rose
        }
        span.style.animationDelay = `${i * 0.2}s`;
        span.style.fontSize = '4rem';

        container.appendChild(span);
    }
}


function createPetal() {
    const petal = document.createElement('div');
    petal.classList.add('petal');

    // Randomize
    const startLeft = Math.random() * 100;
    const duration = Math.random() * 3 + 2; // 2-5s
    const size = Math.random() * 10 + 5;

    petal.style.left = `${startLeft}vw`;
    petal.style.animationDuration = `${duration}s`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;

    document.getElementById('petals-container').appendChild(petal);

    // Cleanup
    setTimeout(() => {
        petal.remove();
    }, duration * 1000);
}

function toggleMusic() {
    const music = document.getElementById('bgMusic');
    const btn = document.getElementById('musicToggle');

    if (music.paused) {
        music.play();
        btn.innerText = '🎵';
    } else {
        music.pause();
        btn.innerText = '🔇';
    }
}
