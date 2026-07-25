let isPlaying = false;

// Music Button Controls
function playMusic() {
    const song = document.getElementById("birthdaySong");
    const musicBtn = document.querySelector(".music-btn");

    if (!song) {
        console.error("Audio element not found!");
        return;
    }

    if (!isPlaying) {
        song.play().then(() => {
            isPlaying = true;
            musicBtn.innerHTML = "⏸️ Pause Birthday Song";
        }).catch((error) => {
            console.error("Playback failed:", error);
            alert("Could not play audio. Check if birthday.mp3 is in the same folder!");
        });
    } else {
        song.pause();
        isPlaying = false;
        musicBtn.innerHTML = "🎵 Play Birthday Song";
    }
}


// Gift Opening Sequence
function openGift() {
    // 1. Hide the gift box and hint text
    const giftBox = document.querySelector('.gift-box');
    const giftHint = document.querySelector('.gift-hint');
    if (giftBox) giftBox.style.display = 'none';
    if (giftHint) giftHint.style.display = 'none';

    // 2. Show the surprise container
    const surprise = document.getElementById('surprise');
    if (surprise) surprise.style.display = 'block';

    const brain = document.getElementById('brainMeme');
    const bouquet = document.getElementById('bouquetImg');
    const letter = document.getElementById('finalMessage');

    // Step 1: Show Brain meme immediately
    if (brain) brain.style.display = 'block';

    // Step 2: Hide Brain meme & show Bouquet after 4 seconds (4000ms)
    setTimeout(() => {
        if (brain) brain.style.display = 'none';
        if (bouquet) bouquet.style.display = 'block';
    }, 5000);

    // Step 3: Show final letter below the bouquet  4 seconds after that (8000ms total)
    setTimeout(() => {
        if (letter) letter.style.display = 'block';
    }, 10000);
    
}

// Surprise Display Sequence
function showSurprises() {
    const brain = document.querySelector(".brain");
    const bouquet = document.querySelector(".bouquet");
    const letter = document.querySelector(".final-letter");

    // Hide everything first
    brain.style.display = "none";
    bouquet.style.display = "none";
    letter.style.display = "none";

    // Brain appears
    setTimeout(() => {
        brain.style.display = "block";
    }, 500);

    // Bouquet appears
    setTimeout(() => {
        brain.style.display = "none";
        bouquet.style.display = "block";
    }, 3500);

    // Letter appears
    setTimeout(() => {
        letter.style.display = "block";
    }, 7000);
}


// Sparkles Animation Logic
function createSparkle() {
    let sparkle = document.createElement("div");
    sparkle.innerHTML = "✨";

    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random() * window.innerWidth + "px";
    sparkle.style.top = Math.random() * window.innerHeight + "px";
    sparkle.style.fontSize = Math.random() * 20 + 10 + "px";
    sparkle.style.zIndex = "999";
    sparkle.style.pointerEvents = "none";
    sparkle.style.animation = "sparkleFade 3s linear";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 3000);
}

setInterval(createSparkle, 700);


// Add sparkle animation dynamically to head
const sparkleStyle = document.createElement("style");
sparkleStyle.innerHTML = `
@keyframes sparkleFade {
    0% {
        opacity: 1;
        transform: translateY(0);
    }
    100% {
        opacity: 0;
        transform: translateY(-100px);
    }
}
`;
document.head.appendChild(sparkleStyle);

function blowCandles() {
    // Hide all flames
    const flames = document.querySelectorAll('.candle-flame');
    flames.forEach(flame => {
        flame.classList.add('blown-out');
    });

    // Show the wish message
    const wishMsg = document.getElementById('wishMsg');
    if (wishMsg) {
        wishMsg.style.display = 'block';
    }
}

function blowCandles() {
    // 1. Play the clapping sound effect
    const applause = document.getElementById("applauseSound");
    if (applause) {
        applause.currentTime = 0; // Rewinds sound if clicked multiple times
        applause.play().catch(error => console.error("Sound effect error:", error));
    }

    // 2. Hide all candle flames
    const flames = document.querySelectorAll('.candle-flame');
    flames.forEach(flame => {
        flame.classList.add('blown-out');
    });

    // 3. Show the wish message
    const wishMsg = document.getElementById('wishMsg');
    if (wishMsg) {
        wishMsg.style.display = 'block';
    }
}

// Scratch Card Logic
function initScratchCard() {
    const canvas = document.getElementById("scratchCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let isScratching = false;

    // 1. Draw Golden Metallic Cover
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#ffd700');
    grad.addColorStop(0.5, '#fff176');
    grad.addColorStop(1, '#e6c200');
    
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add "SCRATCH ME" Text on Gold Layer
    ctx.fillStyle = "#8a6d00";
    ctx.font = "bold 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✨ SCRATCH ME ✨", canvas.width / 2, canvas.height / 2 + 5);

    // 2. Scratch Event Handlers
    function getScratchPos(e) {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    function scratch(e) {
        if (!isScratching) return;
        const pos = getScratchPos(e);
        
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 18, 0, Math.PI * 2);
        ctx.fill();

        checkScratchPercentage();
    }

    // 3. Reveal Party Message when 40% is scratched off
    let revealed = false;
    function checkScratchPercentage() {
        if (revealed) return;
        
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let clearedPixels = 0;
        
        for (let i = 3; i < imgData.data.length; i += 4) {
            if (imgData.data[i] === 0) clearedPixels++;
        }

        const percentage = (clearedPixels / (canvas.width * canvas.height)) * 100;
        if (percentage > 40) {
            revealed = true;
            canvas.style.transition = "opacity 0.5s ease";
            canvas.style.opacity = "0";
            setTimeout(() => {
                canvas.style.display = "none";
            }, 500);

            const partyMsg = document.getElementById("partyPrompt");
            if (partyMsg) partyMsg.style.display = "block";
        }
    }

    // Event Listeners for Mouse and Touch (Mobile)
    canvas.addEventListener("mousedown", (e) => { isScratching = true; scratch(e); });
    canvas.addEventListener("mousemove", scratch);
    window.addEventListener("mouseup", () => { isScratching = false; });

    canvas.addEventListener("touchstart", (e) => { isScratching = true; scratch(e); });
    canvas.addEventListener("touchmove", scratch);
    window.addEventListener("touchend", () => { isScratching = false; });
}

// Initialize scratch canvas once DOM loads
document.addEventListener("DOMContentLoaded", initScratchCard);