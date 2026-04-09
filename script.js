// ========================
// BIRTHDAY INTERACTIVE JS
// ========================

// DOM elements
const wishBtn = document.getElementById('wishBtn');
const dynamicMsg = document.getElementById('dynamicMessage');
const candles = document.querySelectorAll('.candle');
const candleCounterSpan = document.getElementById('candleCounter');
const musicBtn = document.getElementById('musicBtn');
const birthdaySong = document.getElementById('birthdaySong');
const funFactSpan = document.getElementById('funFact');
const surpriseFrame = document.getElementById('surpriseFrame');
const greetingTitle = document.getElementById('greeting');
const friendNameSpan = document.getElementById('friendName');

// ---------- Wishes array (personalized) ----------
const birthdayWishes = [
    "🎉 Wishing you a day filled with cake and laughter! 🎉",
    "🌟 You're the star of every room! Happy Birthday! 🌟",
    "🍰 May your year be as sweet as this cake! 🍰",
    "💫 Another year older, but definitely wiser & cooler! 💫",
    "🎈 Pop! There goes another amazing year — enjoy your day! 🎈",
    "🥳 Happy Birthday to my favorite human! Let's celebrate! 🥳",
    "🎁 May all your wishes come true today! 🎁",
    "💖 So glad you were born! Sending you huge hugs! 💖",
    "🍭 You make the world brighter! Happy Birthday 🍭",
    "🎂 Eat lots of cake and dance like nobody's watching! 🎂"
];

// Candle state: true = lit, false = blown out
let candlesLit = [true, true, true];
let totalCandles = candles.length;

// Update candle counter display
function updateCandleCounter() {
    const litCount = candlesLit.filter(lit => lit === true).length;
    candleCounterSpan.innerText = litCount;
    
    // If all candles are blown out, show confetti + special message
    if (litCount === 0 && totalCandles > 0) {
        dynamicMsg.innerHTML = "🎉✨ You blew out all candles! Make a wish! ✨🎉";
        triggerConfetti();
        // extra fun message after 2 seconds
        setTimeout(() => {
            if (dynamicMsg.innerHTML.includes("Make a wish")) {
                dynamicMsg.innerHTML = "🌟✨ Your wish is on its way! Happy Birthday! ✨🌟";
            }
        }, 2500);
    } else if (litCount === totalCandles && totalCandles > 0) {
        // all lit again? (reset scenario) just friendly
        if (dynamicMsg.innerHTML.includes("Make a wish") || dynamicMsg.innerHTML.includes("Your wish is on its way")) {
            dynamicMsg.innerHTML = "🎈 Candles are back! Click on flames to blow them out again! 🎈";
        }
    }
}

// Blow out a specific candle (by index)
function blowOutCandle(index) {
    if (!candlesLit[index]) return; // already blown out
    
    candlesLit[index] = false;
    const flameDiv = candles[index].querySelector('.flame');
    if (flameDiv) {
        flameDiv.classList.add('extinguished');
    }
    // tiny pop feedback
    updateCandleCounter();
    
    // fun micro interaction: show a little text near candle? maybe dynamic message updates
    if (candlesLit.filter(l => l).length > 0) {
        dynamicMsg.innerHTML = "💨 *puff* One candle out! Keep going! 💨";
        setTimeout(() => {
            if (dynamicMsg.innerHTML.includes("puff") && candlesLit.filter(l => l).length > 0) {
                dynamicMsg.innerHTML = "🎈 Click the wish balloon for more love! 🎈";
            }
        }, 1500);
    } else {
        // already handled in counter update
        dynamicMsg.innerHTML = "🎉✨ You blew out all candles! Make a wish! ✨🎉";
        triggerConfetti();
    }
}

// Reset all candles (optional secret reset for fun? we add double click on cake wrapper)
function resetAllCandles() {
    for (let i = 0; i < candles.length; i++) {
        if (!candlesLit[i]) {
            candlesLit[i] = true;
            const flameDiv = candles[i].querySelector('.flame');
            if (flameDiv) {
                flameDiv.classList.remove('extinguished');
            }
        }
    }
    updateCandleCounter();
    dynamicMsg.innerHTML = "🎂 Candles are lit again! Make a wish by blowing them out! 🎂";
}

// attach flame click events
function initCandles() {
    candles.forEach((candle, idx) => {
        const flame = candle.querySelector('.flame');
        if (flame) {
            flame.addEventListener('click', (e) => {
                e.stopPropagation();
                blowOutCandle(idx);
            });
        }
        // optional: double click on candle stick resets (Easter egg)
        const stick = candle.querySelector('.stick');
        if (stick) {
            stick.addEventListener('dblclick', (e) => {
                e.stopPropagation();
                resetAllCandles();
            });
        }
    });
}

// ---------- Confetti effect ----------
function triggerConfetti() {
    // simple canvas confetti burst
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '1000';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let particles = [];
    const colors = ['#ff4d6d', '#ffb347', '#4ecdc4', '#ffe66d', '#ff9f1c', '#f25c54'];
    const particleCount = 180;
    
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: Math.random() * 6 + 4,
            speedX: (Math.random() - 0.5) * 3,
            rotation: Math.random() * 360,
            spin: (Math.random() - 0.5) * 10
        });
    }
    
    let animationId;
    let startTime = performance.now();
    
    function drawConfetti(now) {
        if (!canvas.parentNode) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let allFinished = true;
        for (let p of particles) {
            if (p.y < canvas.height + 50) {
                allFinished = false;
                p.y += p.speedY;
                p.x += p.speedX;
                p.rotation += p.spin;
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation * Math.PI / 180);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
                ctx.restore();
            }
        }
        if (allFinished || (performance.now() - startTime > 3000)) {
            cancelAnimationFrame(animationId);
            document.body.removeChild(canvas);
        } else {
            animationId = requestAnimationFrame(drawConfetti);
        }
    }
    animationId = requestAnimationFrame(drawConfetti);
    
    // auto remove after 3.5 sec
    setTimeout(() => {
        if (canvas.parentNode) {
            cancelAnimationFrame(animationId);
            document.body.removeChild(canvas);
        }
    }, 3200);
}

// ---------- Wish button: random birthday message + mini confetti ----------
wishBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * birthdayWishes.length);
    dynamicMsg.innerHTML = birthdayWishes[randomIndex] + " 🎈💖";
    // add a little confetti spark
    triggerMiniConfetti();
    // animate button
    wishBtn.style.transform = "scale(0.96)";
    setTimeout(() => { wishBtn.style.transform = ""; }, 120);
});

function triggerMiniConfetti() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '999';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let particles = [];
    for (let i = 0; i < 80; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - 50,
            size: Math.random() * 6 + 3,
            color: `hsl(${Math.random() * 360}, 70%, 60%)`,
            speedY: Math.random() * 5 + 3,
            speedX: (Math.random() - 0.5) * 2.5,
        });
    }
    let anim;
    function drawMini() {
        if (!canvas.parentNode) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = false;
        for (let p of particles) {
            if (p.y < canvas.height + 30) {
                alive = true;
                p.y += p.speedY;
                p.x += p.speedX;
                ctx.fillStyle = p.color;
                ctx.fillRect(p.x, p.y, p.size, p.size);
            }
        }
        if (alive) {
            anim = requestAnimationFrame(drawMini);
        } else {
            cancelAnimationFrame(anim);
            document.body.removeChild(canvas);
        }
    }
    anim = requestAnimationFrame(drawMini);
    setTimeout(() => {
        if (canvas.parentNode) {
            cancelAnimationFrame(anim);
            document.body.removeChild(canvas);
        }
    }, 1800);
}

// ---------- Music control ----------
let musicPlaying = false;
musicBtn.addEventListener('click', () => {
    if (musicPlaying) {
        birthdaySong.pause();
        musicBtn.innerHTML = "🔊 Play Birthday Jam";
        musicPlaying = false;
    } else {
        birthdaySong.play().catch(e => console.log("Audio play blocked, click again"));
        musicBtn.innerHTML = "🔇 Pause Music";
        musicPlaying = true;
    }
});

// ---------- Fun facts rotating every 12 seconds ----------
const funFactsList = [
    "✨ Fun fact: You're amazing! ✨",
    "🎵 Did you know? Birthdays improve happiness by 200%! 🎵",
    "🎂 The first birthday cake was made in ancient Rome! 🎂",
    "💡 You bring joy to everyone around you! 💡",
    "🎈 Balloons were invented before rubber erasers! 🎈",
    "🌟 Your smile can light up any room! 🌟",
    "🍰 Fun fact: Today is YOUR special day! 🍰"
];
let factIndex = 0;
function rotateFunFacts() {
    factIndex = (factIndex + 1) % funFactsList.length;
    funFactSpan.innerHTML = funFactsList[factIndex];
}
setInterval(rotateFunFacts, 10000);

// ---------- Surprise Frame: Show hidden message and sparkles ----------
surpriseFrame.addEventListener('click', () => {
    surpriseFrame.classList.add('shake-effect');
    setTimeout(() => surpriseFrame.classList.remove('shake-effect'), 500);
    const surpriseMessages = [
        "📸 BOOM! You're the best gift ever! 🎁",
        "🎈 SURPRISE! Let's party like it's your birthday! 🎈",
        "💖 I'm so lucky to have a friend like you! 💖",
        "🌟 You deserve all the happiness in the world! 🌟",
        "🍰 Virtual cake delivery! 🍰 (imaginary but tasty)"
    ];
    const randomSurprise = surpriseMessages[Math.floor(Math.random() * surpriseMessages.length)];
    dynamicMsg.innerHTML = "✨ " + randomSurprise + " ✨";
    triggerMiniConfetti();
    // also change friend name temporarily?
    friendNameSpan.style.transform = "scale(1.05)";
    setTimeout(() => { friendNameSpan.style.transform = ""; }, 300);
});

// double click on greeting title for extra fun
greetingTitle.addEventListener('dblclick', () => {
    triggerConfetti();
    dynamicMsg.innerHTML = "🎉 DOUBLE HAPPINESS! Have the best birthday ever! 🎉";
    greetingTitle.style.transform = "scale(1.1)";
    setTimeout(() => greetingTitle.style.transform = "", 400);
});

// ---------- Initialize candles and auto friendly message ----------
initCandles();
updateCandleCounter();

// Additional small interaction: show intro message with floating name
setTimeout(() => {
    dynamicMsg.innerHTML = "🎂🎈 Welcome! Click on candles or the wish button! 🎈🎂";
}, 1500);

// to avoid sound autoplay restrictions: we preload but not auto play