document.addEventListener('DOMContentLoaded', () => {
    console.log("Birthday Website Version: Emoji Celebration Loaded 🎂");
    // --- Elements ---
    const cursor = document.getElementById('matchstick-cursor');
    const matchHead = cursor.querySelector('.match-head');
    const candle = document.querySelector('.candle');
    const wick = document.querySelector('.wick');
    const flame = document.getElementById('flame');
    const darkRoom = document.getElementById('dark-room');
    const celebrationOverlay = document.getElementById('celebration-overlay');
    const instructionText = document.querySelector('.instruction-text span');

    // New Elements
    const terminalScreen = document.getElementById('terminal-screen');
    const terminalLines = document.getElementById('terminal-lines');
    const typeHeading = document.getElementById('typewriter-heading');
    const audioBtn = document.getElementById('audio-control');
    const card = document.querySelector('.glass-card');

    // Audio
    const sfxMatch = document.getElementById('sfx-match');
    const musicBg = document.getElementById('music-bg');

    // State
    let isMatchLit = false;
    let isCandleLit = false;

    // --- Matchstick Cursor Logic ---
    const moveCursor = (x, y) => {
        cursor.style.left = x + 'px';
        cursor.style.top = y + 'px';

        if (isMatchLit && !isCandleLit) {
            checkIgnition();
        }
    };

    document.addEventListener('mousemove', (e) => {
        moveCursor(e.clientX, e.clientY);
    });

    document.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        moveCursor(touch.clientX, touch.clientY);
    }, { passive: false });

    // Ignite Match on Click or Touch
    const handleInteraction = () => {
        if (!isMatchLit && !isCandleLit) {
            lightMatch();
        }
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('touchstart', handleInteraction, { passive: false });

    function lightMatch() {
        isMatchLit = true;
        matchHead.classList.add('lit');
        instructionText.textContent = "Now light the candle...";

        // Play strike sound
        sfxMatch.volume = 0.6;
        sfxMatch.currentTime = 0;
        sfxMatch.play().catch(e => console.log("Audio play failed:", e));
    }

    function checkIgnition() {
        const wickRect = wick.getBoundingClientRect();
        const cursorRect = matchHead.getBoundingClientRect();

        // Calculate distance between centers
        const wickCenter = {
            x: wickRect.left + wickRect.width / 2,
            y: wickRect.top + wickRect.height / 2
        };
        const cursorCenter = {
            x: cursorRect.left + cursorRect.width / 2,
            y: cursorRect.top + cursorRect.height / 2
        };

        const distance = Math.hypot(
            cursorCenter.x - wickCenter.x,
            cursorCenter.y - wickCenter.y
        );

        // Threshold for ignition (pixels)
        if (distance < 30) {
            lightCandle();
        }
    }

    function lightCandle() {
        isCandleLit = true;
        flame.classList.add('lit');

        // Transition to Terminal Sequence
        setTimeout(() => {
            darkRoom.style.opacity = '0';
            setTimeout(() => {
                darkRoom.style.display = 'none';
                playTerminalSequence();
            }, 1000);
        }, 500);
    }

    function startCelebration() {
        // 1. Reveal Celebration Overlay
        celebrationOverlay.classList.remove('hidden');

        // 2. Play Music
        musicBg.volume = 0.5;
        musicBg.play().catch(e => console.log("Music play failed:", e));

        // 3. Trigger Confetti
        triggerConfetti();

        // 4. Start Animations
        initTypeWriter();
        initTiltEffect();

        // 5. Start Loop
        // setInterval(() => {
        //    triggerConfetti();
        // }, 3000); 
        // User prefers continuous flow, replacing burst loop with Rain
        startEmojiRain();
    }

    function startEmojiRain() {
        const emojis = ['🎂', '🍰', '🥳', '🎉', '🎁', '🎈', '✨', '💻', '🍎'];
        const container = document.body; // Or specific container

        setInterval(() => {
            if (document.hidden) return; // Save resources

            const emoji = document.createElement('div');
            emoji.classList.add('falling-emoji');
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];

            // Randomize properties
            const left = Math.random() * 100;
            const size = Math.random() * 1.5 + 1; // 1rem to 2.5rem
            const duration = Math.random() * 3 + 2; // 2s to 5s fall time
            const delay = Math.random() * 2; // Stagger start

            emoji.style.left = left + 'vw';
            emoji.style.fontSize = size + 'rem';
            emoji.style.animationDuration = duration + 's';
            // emoji.style.animationDelay = delay + 's'; // Delay causes initial lag, better to just spawn async

            container.appendChild(emoji);

            // Cleanup after animation
            setTimeout(() => {
                emoji.remove();
            }, duration * 1000);

        }, 200); // Spawn every 200ms
    }

    function triggerConfetti() {
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            // Celebration Confetti with Emojis
            const scalar = 2;
            const emojiShape = confetti.shapeFromText({ text: '🎂', scalar });
            const candleShape = confetti.shapeFromText({ text: '🕯️', scalar });
            const sparkleShape = confetti.shapeFromText({ text: '✨', scalar });

            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                shapes: [emojiShape, candleShape, sparkleShape],
                scalar: scalar
            }));
            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                shapes: [emojiShape, candleShape, sparkleShape],
                scalar: scalar
            }));
        }, 250);
    }

    // --- New Features ---

    // 1. Audio Control
    let isMuted = false;
    audioBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        musicBg.muted = isMuted;
        sfxMatch.muted = isMuted;
        audioBtn.querySelector('span').textContent = isMuted ? '🔇' : '🔊';
    });

    // 2. Terminal Sequence
    function playTerminalSequence() {
        terminalScreen.classList.remove('hidden');
        const lines = [
            "> Initializing birthday_protocol.exe...",
            "> Loading dependencies: [joy, cake, laughter, students]...",
            "> Compiling memories...",
            "> WARN: Too much awsomeness detected in 'Neha Ma'am'...",
            "> Optimizing for maximum happiness...",
            "> Build Success! Starting celebration..."
        ];

        let lineIndex = 0;

        function typeLine() {
            if (lineIndex < lines.length) {
                const line = document.createElement('div');
                line.className = 'terminal-line';
                line.textContent = lines[lineIndex];
                terminalLines.appendChild(line);
                lineIndex++;

                // Random typing delay
                setTimeout(typeLine, Math.random() * 400 + 300);
            } else {
                // End of sequence
                setTimeout(() => {
                    terminalScreen.style.opacity = '0';
                    setTimeout(() => {
                        terminalScreen.classList.add('hidden');
                        startCelebration();
                    }, 500);
                }, 1000);
            }
        }

        typeLine();
    }

    // 3. Typewriter Heading
    function initTypeWriter() {
        const text = "Happy Birthday\nNeha Ma'am"; // We'll reconstruct the HTML
        typeHeading.innerHTML = ""; // Clear
        typeHeading.style.opacity = 1;

        // Simple reconstruction for the visual effect
        // Actually, let's keep the span structure but animate opacity or width
        // Simpler approach: Rewrite HTML with delays
        typeHeading.innerHTML = `Happy Birthday<br><span class="highlight">Neha Ma'am</span>`;
        // Use CSS animation for reveal? Or simple JS

        // Let's do a simple JS fade-in-up for the whole block via CSS class "glow-text"
        // But the user requested "Dynamic Typing"
        // Let's implement a real typer for the name part specifically
        const nameSpan = typeHeading.querySelector('.highlight');
        const nameText = "NEHA MA'AM";
        nameSpan.textContent = "";

        let charIndex = 0;
        function typeName() {
            if (charIndex < nameText.length) {
                nameSpan.textContent += nameText[charIndex];
                charIndex++;
                setTimeout(typeName, 150);
            }
        }
        setTimeout(typeName, 1000); // Delay start
    }

    // 4. 3D Tilt Effect
    function initTiltEffect() {
        const container = document.querySelector('.content-wrapper');

        // Mouse Move
        document.addEventListener('mousemove', (e) => {
            if (celebrationOverlay.classList.contains('hidden')) return;

            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;

            card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });

        // Reset on leave (optional, simplified)
    }
});
