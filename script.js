const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const fireworksContainer = document.getElementById('fireworksContainer');
const fireworksCanvas = document.getElementById('fireworksCanvas');
const ctx = fireworksCanvas.getContext('2d');

// No button movement
let moveCount = 0;
const maxMoves = 15;

noBtn.addEventListener('mouseover', () => {
    if (moveCount < maxMoves) {
        moveNoButton();
        moveCount++;
    } else {
        // After max moves, make it disappear
        noBtn.style.display = 'none';
    }
});

noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});

function moveNoButton() {
    const container = document.querySelector('.button-container');
    const containerRect = container.getBoundingClientRect();
    
    // Calculate random position within viewport
    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;
    
    const randomX = Math.max(20, Math.random() * maxX);
    const randomY = Math.max(20, Math.random() * maxY);
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.zIndex = '1000';
}

// Yes button click - show fireworks
yesBtn.addEventListener('click', () => {
    // Hide the form
    document.querySelector('.container').style.display = 'none';
    
    // Show fireworks container and message
    fireworksContainer.style.display = 'flex';
    fireworksCanvas.style.display = 'block';
    
    // Set canvas size
    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;
    
    // Start fireworks
    startFireworks();
});

// Fireworks animation
let fireworks = [];
let particles = [];

class Firework {
    constructor(x, y, targetY) {
        this.x = x;
        this.y = y;
        this.targetY = targetY;
        this.speed = 8 + Math.random() * 4;
        this.angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.3;
        this.vx = Math.cos(this.angle) * this.speed;
        this.vy = Math.sin(this.angle) * this.speed;
        this.hue = Math.random() * 360;
        this.brightness = Math.random() * 30 + 50;
        this.alpha = 1;
        this.decay = 0.015 + Math.random() * 0.01;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.1; // gravity
        this.alpha -= this.decay;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = `hsl(${this.hue}, 100%, ${this.brightness}%)`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

class Particle {
    constructor(x, y, hue) {
        this.x = x;
        this.y = y;
        this.hue = hue;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 6 + 2;
        this.vx = Math.cos(this.angle) * this.speed;
        this.vy = Math.sin(this.angle) * this.speed;
        this.gravity = 0.15;
        this.friction = 0.96;
        this.alpha = 1;
        this.decay = 0.015 + Math.random() * 0.01;
        this.brightness = Math.random() * 30 + 50;
    }

    update() {
        this.vx *= this.friction;
        this.vy *= this.friction;
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = `hsl(${this.hue}, 100%, ${this.brightness}%)`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

function createFirework() {
    const x = Math.random() * fireworksCanvas.width;
    const targetY = Math.random() * (fireworksCanvas.height * 0.5) + 50;
    fireworks.push(new Firework(x, fireworksCanvas.height, targetY));
}

function createExplosion(x, y, hue) {
    for (let i = 0; i < 80; i++) {
        particles.push(new Particle(x, y, hue));
    }
}

function animate() {
    // Semi-transparent black for trail effect
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

    // Update and draw fireworks
    for (let i = fireworks.length - 1; i >= 0; i--) {
        fireworks[i].update();
        fireworks[i].draw();

        // Check if firework reached target
        if (fireworks[i].y <= fireworks[i].targetY || fireworks[i].alpha <= 0) {
            createExplosion(fireworks[i].x, fireworks[i].y, fireworks[i].hue);
            fireworks.splice(i, 1);
        }
    }

    // Update and draw particles
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();

        if (particles[i].alpha <= 0) {
            particles.splice(i, 1);
        }
    }

    // Randomly create new fireworks
    if (Math.random() < 0.05) {
        createFirework();
    }

    requestAnimationFrame(animate);
}

function startFireworks() {
    // Initial burst of fireworks
    for (let i = 0; i < 5; i++) {
        setTimeout(() => createFirework(), i * 300);
    }
    animate();
}

// Handle window resize
window.addEventListener('resize', () => {
    if (fireworksCanvas.style.display === 'block') {
        fireworksCanvas.width = window.innerWidth;
        fireworksCanvas.height = window.innerHeight;
    }
});
