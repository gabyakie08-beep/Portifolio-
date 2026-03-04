// Particle Animation (CS Theme)
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

let particles = [];
let csElements = [];
const particleCount = 20; // Fewer particles to reduce noise
const csElementCount = 10;
const symbols = ['{ }', '</>', '01', '[ ]', '( )', '=>', '::'];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.15;
        this.speedY = (Math.random() - 0.5) * 0.15;
        this.opacity = Math.random() * 0.2 + 0.1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
            this.reset();
        }
    }

    draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

class CSElement {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.symbol = symbols[Math.floor(Math.random() * symbols.length)];
        this.fontSize = Math.random() * 25 + 15;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.4 + 0.3; // Much clearer as requested
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.01;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.x < -100 || this.x > canvas.width + 100 || this.y < -100 || this.y > canvas.height + 100) {
            this.reset();
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.font = `bold ${this.fontSize}px 'Quicksand'`;
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.textAlign = 'center';
        ctx.fillText(this.symbol, 0, 0);
        ctx.restore();
    }
}

function init() {
    particles = [];
    csElements = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    for (let i = 0; i < csElementCount; i++) {
        csElements.push(new CSElement());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    csElements.forEach(e => {
        e.update();
        e.draw();
    });
    requestAnimationFrame(animate);
}

init();
animate();

// --- Editable Profile Logic ---
const userName = document.getElementById('user-name');
const userGrade = document.getElementById('user-grade');
const profileImg = document.getElementById('profile-img');
const imageUpload = document.getElementById('image-upload');
const changePhotoBtn = document.getElementById('change-photo-btn');

// Load from localStorage
window.addEventListener('DOMContentLoaded', () => {
    const savedName = localStorage.getItem('userName');
    const savedGrade = localStorage.getItem('userGrade');
    const savedImg = localStorage.getItem('userImage');

    if (savedName) userName.innerText = savedName;
    if (savedGrade) userGrade.innerText = savedGrade;
    if (savedImg) profileImg.src = savedImg;
});

// Image Upload Logic
changePhotoBtn.addEventListener('click', () => imageUpload.click());

imageUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const dataUrl = event.target.result;
            profileImg.src = dataUrl;
            localStorage.setItem('userImage', dataUrl);
        };
        reader.readAsDataURL(file);
    }
});

userName.addEventListener('input', () => {
    localStorage.setItem('userName', userName.innerText);
});

userGrade.addEventListener('input', () => {
    localStorage.setItem('userGrade', userGrade.innerText);
});

// Prevent formatting on paste
[userName, userGrade].forEach(el => {
    el.addEventListener('paste', (e) => {
        e.preventDefault();
        const text = e.clipboardData.getData('text/plain');
        document.execCommand('insertHTML', false, text);
    });
});

// --- Fibonacci Logic ---
const fibInput = document.getElementById('fib-n');
const runFibBtn = document.getElementById('run-fib');
const fibOutput = document.getElementById('fib-output');
const showCodeBtn = document.getElementById('show-code-btn');
const sourceCode = document.getElementById('source-code');

runFibBtn.addEventListener('click', () => {
    const n = parseInt(fibInput.value);

    if (isNaN(n) || n < 1) {
        fibOutput.innerHTML = '<span style="color: #4db6ac;">Error: Specify valid term count.</span>';
        return;
    }

    const sequence = generateFibonacci(n);
    displaySequence(sequence);
});

function generateFibonacci(n) {
    if (n === 1) return [0];
    const seq = [0, 1];
    while (seq.length < n) {
        seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
    }
    return seq;
}

function displaySequence(seq) {
    fibOutput.innerHTML = '';
    seq.forEach((num, index) => {
        const span = document.createElement('span');
        span.className = 'fib-num';
        span.innerText = num + (index === seq.length - 1 ? '' : ', ');
        span.style.opacity = '0';
        span.style.transform = 'translateY(10px)';
        span.style.display = 'inline-block';
        fibOutput.appendChild(span);

        setTimeout(() => {
            span.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            span.style.opacity = '1';
            span.style.transform = 'translateY(0)';
        }, index * 40);
    });
}

// Source Code Toggle
showCodeBtn.addEventListener('click', () => {
    const isHidden = sourceCode.classList.contains('hidden');
    sourceCode.classList.toggle('hidden');
    showCodeBtn.innerText = isHidden ? 'Close Source' : 'View Algorithm Source';
});

// Initialize Lucide Icons
lucide.createIcons();
