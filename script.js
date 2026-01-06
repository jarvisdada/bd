document.addEventListener('DOMContentLoaded', () => {

// --- Image Slideshow Logic ---
let slideIndex = 1;
let slideInterval;

showSlides(slideIndex);
startAutoSlide();

function plusSlides(n) {
    showSlides(slideIndex += n);
    resetAutoSlide();
}

function currentSlide(n) {
    showSlides(slideIndex = n);
    resetAutoSlide();
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");
    
    if (n > slides.length) {slideIndex = 1}    
    if (n < 1) {slideIndex = slides.length}
    
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    
    slides[slideIndex-1].style.display = "block";  
    dots[slideIndex-1].className += " active";
}

function startAutoSlide() {
    slideInterval = setInterval(() => {
        plusSlides(1);
    }, 3500); 
}

function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
}

// --- Music Logic (Play on First Interaction) ---
const bgMusic = document.getElementById('bgMusic');
let musicStarted = false;

function attemptPlayMusic() {
    if (bgMusic && !musicStarted) {
        bgMusic.volume = 1.0; // Ensure volume is up
        bgMusic.play().then(() => {
            musicStarted = true;
            console.log("Audio playing successfully");
        }).catch(e => {
            console.log("Audio play failed (will retry on next interaction):", e);
        });
    }
}

document.addEventListener('click', attemptPlayMusic);
document.addEventListener('touchstart', attemptPlayMusic);


// --- Gift Box & Surprise Logic ---
const giftBox = document.getElementById('giftBox');
const popupOverlay = document.getElementById('popupOverlay'); // Fixed ID
const closeBtn = document.getElementById('closePopup'); // Get close button
const mainContent = document.getElementById('main-content');
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

if (giftBox) {
    giftBox.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent default behavior
        // Try to play music if not started yet
        attemptPlayMusic();
        
        e.stopPropagation(); // Prevent music trigger from double firing logic if needed
        
        // Animate opening (CSS handles hover, JS handles click effect)
        giftBox.style.transform = "scale(0.1) rotate(20deg)";
        setTimeout(() => {
            giftBox.style.display = "none";
            openSurprise();
        }, 300);
    });
}

// Add event listener to close button
if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent any default action
        attemptPlayMusic(); // Ensure music plays on button click
        closeSurprise();
    });
}

function openSurprise() {
    if (popupOverlay) {
        popupOverlay.classList.remove('hidden');
    }
    createConfetti(); // Massive confetti
    // Optional: Make music louder or change track if we had multiple
}

function closeSurprise() {
    if (popupOverlay) {
        popupOverlay.classList.add('hidden');
    }
    // Bring back gift box or leave it hidden? Let's leave it hidden or show a small icon.
    // User can continue viewing photos.
    if (giftBox) {
        giftBox.style.display = "block";
        giftBox.style.transform = "scale(1)";
    }
}


// --- Confetti Logic ---
let confetti = [];
const colors = ['#ff9a9e', '#fecfef', '#a18cd1', '#fbc2eb', '#8fd3f4', '#d63384'];

function createConfetti() {
    if (!canvas) return;
    confetti = []; // Reset
    for (let i = 0; i < 200; i++) {
        confetti.push({
            x: canvas.width / 2, // Start from center
            y: canvas.height / 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 8 + 4,
            speedX: (Math.random() - 0.5) * 15, // Explosion effect
            speedY: (Math.random() - 0.5) * 15,
            gravity: 0.1,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 10
        });
    }
    animateConfetti();
}

function animateConfetti() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let activeConfetti = false;
    
    confetti.forEach((p, index) => {
        p.speedY += p.gravity;
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;
        
        // Air resistance
        p.speedX *= 0.99;
        
        if (p.y < canvas.height + 20) {
            activeConfetti = true;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
            ctx.restore();
        }
    });
    
    if (activeConfetti) {
        requestAnimationFrame(animateConfetti);
    }
}


// --- Floating Background Hearts Logic ---
function createBackgroundHearts() {
    const container = document.getElementById('bg-hearts');
    if (!container) return;
    const heartCount = 15;

    for (let i = 0; i < heartCount; i++) {
        let heart = document.createElement('div');
        heart.classList.add('heart-bg');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 5 + 10) + 's';
        heart.style.animationDelay = (Math.random() * 5) + 's';
        container.appendChild(heart);
    }
}

createBackgroundHearts();

// Resize canvas
window.addEventListener('resize', () => {
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});

});
