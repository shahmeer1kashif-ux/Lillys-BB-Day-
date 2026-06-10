// --- CINEMATIC MULTI-STREAM AUDIO ROUTER FRAMEWORK ---
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
const musicStream = document.getElementById('bg-music-stream');
let sfxEnabled = true;

function playTone(freq, type, duration, startTime = 0) {
    if (!sfxEnabled) return;
    setTimeout(() => {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    }, startTime * 1000);
}

const sfx = {
    magicalPop: () => {
        playTone(480, 'sine', 0.1);
        playTone(880, 'triangle', 0.15, 0.04);
        playTone(1300, 'sine', 0.2, 0.08);
    },
    whoosh: () => {
        for(let i=0; i<9; i++) {
            playTone(280 + (i*130), 'sine', 0.06, i * 0.02);
        }
    },
    candleBlow: () => {
        playTone(130, 'triangle', 0.45);
        playTone(85, 'sine', 0.5, 0.08);
    },
    deepGlow: () => {
        playTone(200, 'sine', 0.95);
        playTone(250, 'sine', 0.95, 0.12);
    },
    chime: () => {
        playTone(960, 'sine', 0.25);
        playTone(1320, 'triangle', 0.35, 0.08);
        playTone(1600, 'sine', 0.45, 0.16);
    }
};

document.getElementById('toggle-music').addEventListener('click', function() {
    if (!musicStream.paused) {
        musicStream.pause();
        this.textContent = "❌🎵";
    } else {
        audioCtx.resume();
        musicStream.play().catch(e => console.log("Audio pipeline requires gesture interaction."));
        this.textContent = "🎵";
    }
});

document.getElementById('toggle-sfx').addEventListener('click', function() {
    sfxEnabled = !sfxEnabled;
    this.textContent = sfxEnabled ? "🔊" : "❌🔊";
});


// --- FLOATING LILY FLOWERS & CONFETTI ENGINE (CANVAS) ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class VisualAsset {
    constructor(isExplosion = false) {
        this.x = Math.random() * canvas.width;
        this.y = isExplosion ? Math.random() * canvas.height : -30;
        this.size = Math.random() * 12 + (isExplosion ? 10 : 8);
        this.speedY = Math.random() * 1.5 + (isExplosion ? -4 : 1);
        this.speedX = Math.random() * 3 - 1.5;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 2 - 1;
        
        // Asset assignment split: 40% Premium Lily Flower / 60% Aesthetic Confetti Particle
        this.assetType = Math.random() > 0.6 ? 'lily' : 'confetti';
        this.color = ['#ff65a3', '#8b5cf6', '#f59e0b', '#ec4899', '#f471b5'][Math.floor(Math.random() * 5)];
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;
        
        if (this.y > canvas.height + 30) {
            this.y = -30;
            this.x = Math.random() * canvas.width;
        }
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        
        if (this.assetType === 'lily') {
            // Draw an elegant procedural 5-petal white-pink Lily Flower
            ctx.fillStyle = '#fff0f5'; // Soft Lily White background
            for (let i = 0; i < 5; i++) {
                ctx.rotate((72 * Math.PI) / 180);
                ctx.beginPath();
                ctx.ellipse(0, -this.size/1.5, this.size/2.5, this.size/1.2, 0, 0, Math.PI * 2);
                ctx.fill();
                
                // Delicate Soft Pink internal highlights
                ctx.fillStyle = '#ffb6c1';
                ctx.beginPath();
                ctx.ellipse(0, -this.size/2, this.size/6, this.size/2.5, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#fff0f5';
            }
            // Gold Center Pistol
            ctx.beginPath();
            ctx.arc(0, 0, this.size/4, 0, Math.PI * 2);
            ctx.fillStyle = '#f59e0b';
            ctx.fill();
        } else {
            // Traditional Bubbly Celebration Confetti Shape
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size/2);
        }
        ctx.restore();
    }
}

// Generate Ambient Pool Ecosystem
for(let i=0; i<90; i++) particles.push(new VisualAsset());

// Trigger a massive Lily Flower Storm on Command
function triggerLilyStorm() {
    for(let i=0; i<100; i++) {
        particles.push(new VisualAsset(true));
    }
}

function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(loop);
}
loop();


// --- SCENE SEQUENCING ENGINE ---
let currentScene = 1;

function switchScene(nextId) {
    sfx.whoosh();
    triggerLilyStorm(); // Burst Lily flowers whenever screens progress!
    
    const current = document.getElementById(`scene-${currentScene}`);
    const next = document.getElementById(`scene-${nextId}`);
    
    current.classList.remove('active');
    setTimeout(() => {
        currentScene = nextId;
        next.classList.add('active');
        executeSceneLifecycle(nextId);
    }, 850);
}

function executeSceneLifecycle(sceneId) {
    if (sceneId === 4) {
        const boy = document.querySelector('.character.boy');
        const girl = document.querySelector('.character.girl');
        boy.classList.add('approach');
        girl.classList.add('approach');

        setTimeout(() => {
            sfx.magicalPop();
            spawnHeartsDeck();
            document.getElementById('held-cake-slice').style.transform = 'translateX(30px) scale(0.7)';
            
            setTimeout(() => {
                boy.classList.add('hugging-pose');
                girl.classList.add('hugging-pose');
                document.getElementById('to-scene-5').style.display = 'inline-block';
            }, 900);
        }, 2200);
    }
}

function spawnHeartsDeck() {
    const deck = document.getElementById('hearts-emitter-deck');
    for(let i=0; i<20; i++) {
        const heart = document.createElement('div');
        heart.className = 'pop-heart';
        heart.innerText = Math.random() > 0.5 ? '💖' : '🌸';
        heart.style.left = `${35 + Math.random() * 30}%`;
        heart.style.top = `${25 + Math.random() * 35}%`;
        heart.style.animationName = 'flyUpHearts';
        heart.style.animationDuration = `${1.2 + Math.random() * 0.6}s`;
        deck.appendChild(heart);
    }
}

// --- DOM INTERACTION EVENT CONNECTIONS ---

// Scene 1 Gift Trigger
document.getElementById('gift-trigger').addEventListener('click', function() {
    audioCtx.resume();
    musicStream.play().catch(err => console.log("Stream initiated."));
    sfx.magicalPop();
    this.style.transform = 'scale(0.8) rotate(-5deg)';
    setTimeout(() => switchScene(2), 1500);
});

// Structural Router Links
document.getElementById('to-scene-3').addEventListener('click', () => switchScene(3));
document.getElementById('to-scene-4').addEventListener('click', () => switchScene(4));
document.getElementById('to-scene-5').addEventListener('click', () => switchScene(5));
document.getElementById('to-scene-6').addEventListener('click', () => switchScene(6));

// Scene 3 Cake Tap
document.getElementById('cake-trigger').addEventListener('click', function() {
    sfx.candleBlow();
    document.getElementById('candle-flame').style.display = 'none';
    const smoke = document.getElementById('candle-smoke');
    smoke.style.opacity = '1';
    smoke.style.transform = 'translateY(-30px) scale(3)';
    smoke.style.transition = 'all 1.8s ease';
    
    document.getElementById('cake-instruction').style.opacity = '0.15';
    setTimeout(() => {
        document.getElementById('cake-post-container').style.display = 'block';
        sfx.magicalPop();
    }, 1300);
});

// Scene 5 Poetry Stream Matrix
function displayPoetryMatrix() {
    const lines = document.querySelectorAll('#poetry-container .poetry-line');
    let timelineOffset = 300;
    
    lines.forEach((line, idx) => {
        setTimeout(() => {
            line.style.display = 'block';
            setTimeout(() => line.style.opacity = '1', 50);
            document.getElementById('poetry-container').scrollTop = line.offsetTop;
            
            if(idx === lines.length - 1) {
                setTimeout(() => {
                    document.getElementById('to-scene-6').style.display = 'inline-block';
                }, 2200);
            }
        }, timelineOffset);
        timelineOffset += 2400; // Optimal reading comfort speed pace
    });
}

// Intercept routing loops for Scene 5 typing initialization
const nativeRouter = switchScene;
switchScene = function(targetId) {
    nativeRouter(targetId);
    if(targetId === 5) {
        setTimeout(displayPoetryMatrix, 1200);
    }
};

// Scene 6 Proposal Engine
document.getElementById('heart-trigger').addEventListener('click', function() {
    sfx.deepGlow();
    this.style.display = 'none';
    document.getElementById('heart-hint').style.display = 'none';
    
    const ring = document.getElementById('ring-reveal');
    ring.style.display = 'block';
    sfx.chime();
    
    // Explicit chain progression timeline
    const proposalSteps = ["Will...", "you...", "marry...", "me!!! 💍"];
    const textTarget = document.getElementById('proposal-text');
    let currentStep = 0;

    function runProposalLoop() {
        if(currentStep < proposalSteps.length) {
            textTarget.style.opacity = 0;
            setTimeout(() => {
                textTarget.textContent = proposalSteps[currentStep];
                textTarget.style.opacity = 1;
                sfx.magicalPop();
                currentStep++;
                setTimeout(runProposalLoop, 1400); // Perfect separation gap per word
            }, 200);
        } else {
            setTimeout(() => switchScene(7), 1600);
        }
    }
    runProposalLoop();
});

// Scene 7 Grand Finale Configuration
function resolveCelebrationEngine() {
    sfx.chime();
    triggerLilyStorm();
    setInterval(triggerLilyStorm, 1500); // Continuous storm generators!
    
    document.querySelector('.btn-portal').style.display = 'none';
    document.getElementById('final-declaration').style.display = 'block';
    
    setInterval(() => {
        sfx.magicalPop();
    }, 500);
}

document.getElementById('btn-yes').addEventListener('click', resolveCelebrationEngine);
document.getElementById('btn-definitely').addEventListener('click', resolveCelebrationEngine);