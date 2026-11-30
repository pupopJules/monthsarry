<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Our Little Love Story ❤️</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap" rel="stylesheet">

</head>
<body>
<style>
    * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

:root {
    --cream: #fff9f1;
    --paper: #fffdf8;
    --pink: #e9a9b5;
    --dark-pink: #bd7187;
    --brown: #59453e;
    --light-pink: #fce8e9;
}

body {
    background: var(--cream);
    color: var(--brown);
    font-family: 'DM Sans', sans-serif;
    overflow-x: hidden;
}

h1, h2, h3 {
    font-family: 'Playfair Display', serif;
}

button, a {
    -webkit-tap-highlight-color: transparent;
}

/* NAVIGATION */
.navbar {
    width: 100%;
    padding: 20px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: absolute;
    top: 0;
    z-index: 10;
}

.logo {
    text-decoration: none;
    color: var(--brown);
    font-family: 'Playfair Display', serif;
    font-size: 25px;
    font-weight: bold;
}

.logo span {
    color: var(--dark-pink);
}

.nav-links {
    display: flex;
    gap: 30px;
}

.nav-links a {
    color: var(--brown);
    text-decoration: none;
    font-size: 13px;
    transition: 0.3s;
}

.nav-links a:hover {
    color: var(--dark-pink);
}

.music-btn {
    background: var(--light-pink);
    border: 1px solid #edcbd0;
    border-radius: 30px;
    padding: 10px 18px;
    color: var(--dark-pink);
    cursor: pointer;
    font-family: inherit;
}

/* HERO */
.hero {
    min-height: 750px;
    padding: 150px 10% 100px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 50px;
    background:
        radial-gradient(circle at 15% 30%, #fce8e9 0, transparent 30%),
        var(--cream);
}

.hero-content {
    max-width: 550px;
}

.small-title, .section-label {
    color: var(--dark-pink);
    letter-spacing: 3px;
    font-size: 11px;
    font-weight: 700;
}

.hero h1 {
    font-size: clamp(50px, 7vw, 85px);
    line-height: 1.1;
    margin: 25px 0;
}

.hero h1 span, .section-heading h2 span {
    color: var(--dark-pink);
    font-style: italic;
}

.hero-subtitle {
    line-height: 1.9;
    max-width: 430px;
    color: #8b7770;
}

.couple-names {
    display: flex;
    align-items: center;
    gap: 15px;
    font-family: 'Caveat', cursive;
    font-size: 34px;
    margin-top: 25px;
}

.heart {
    color: #df8298;
}

.since {
    font-size: 12px;
    color: #a58d83;
    margin: 8px 0 25px;
}

.primary-btn {
    display: inline-block;
    text-decoration: none;
    background: var(--dark-pink);
    color: white;
    padding: 14px 27px;
    border-radius: 30px;
    font-size: 13px;
    transition: 0.3s;
}

.primary-btn:hover {
    background: var(--brown);
    transform: translateY(-3px);
}

/* POLAROID */
.hero-photo {
    position: relative;
    padding: 20px;
}

.polaroid {
    background: white;
    padding: 12px 12px 20px;
    box-shadow: 0 10px 30px rgba(70, 40, 40, 0.12);
    text-align: center;
}

.polaroid img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.polaroid p {
    font-family: 'Caveat', cursive;
    font-size: 22px;
    margin-top: 12px;
}

.hero-polaroid {
    width: 320px;
    transform: rotate(5deg);
}

.hero-polaroid img {
    height: 370px;
}

.tape {
    position: absolute;
    top: 4px;
    left: 42%;
    width: 90px;
    height: 25px;
    background: rgba(235, 199, 154, 0.7);
    transform: rotate(-5deg);
    z-index: 2;
}

.decor {
    position: absolute;
    color: var(--dark-pink);
}

.decor-heart {
    font-size: 55px;
    right: -20px;
    bottom: 30px;
}

.decor-star {
    font-size: 35px;
    left: -15px;
    top: 40px;
}

/* COUNTER */
.counter-section {
    padding: 85px 20px;
    text-align: center;
    background: var(--light-pink);
}

.counter-section h2 {
    font-size: 36px;
    margin: 15px 0 35px;
}

.counter {
    display: flex;
    justify-content: center;
    gap: 25px;
}

.counter-item {
    background: var(--paper);
    width: 110px;
    padding: 20px 10px;
    border-radius: 12px;
    box-shadow: 0 5px 20px #dba9b333;
}

.counter-item h3 {
    font-size: 35px;
    color: var(--dark-pink);
}

.counter-item p {
    font-size: 12px;
    margin-top: 5px;
}

.counter-message {
    margin-top: 30px;
    color: #92777a;
    font-family: 'Caveat', cursive;
    font-size: 25px;
}

/* MEMORIES */
.memories-section {
    padding: 100px 8%;
    text-align: center;
}

.section-heading {
    margin-bottom: 60px;
}

.section-heading h2 {
    font-size: 48px;
    margin: 15px 0;
}

.section-heading > p:last-child {
    color: #99867e;
    font-size: 14px;
}

.photo-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 35px;
    max-width: 1100px;
    margin: auto;
}

.photo-card {
    padding: 10px 10px 18px;
    transition: 0.4s;
    cursor: pointer;
}

.photo-card img {
    height: 260px;
}

.photo-card:hover {
    transform: translateY(-12px) rotate(0deg);
}

.rotate-left {
    transform: rotate(-4deg);
}

.rotate-right {
    transform: rotate(4deg);
}

.gallery-note {
    margin-top: 55px;
    color: var(--dark-pink);
    font-family: 'Caveat', cursive;
    font-size: 28px;
}

/* TIMELINE */
.timeline-section {
    padding: 100px 20px;
    background: #fdf0ed;
}

.timeline {
    max-width: 700px;
    margin: auto;
    position: relative;
}

.timeline::before {
    content: "";
    position: absolute;
    width: 2px;
    background: #e8b7be;
    top: 0;
    bottom: 0;
    left: 20px;
}

.timeline-item {
    position: relative;
    padding-left: 65px;
    margin-bottom: 35px;
}

.timeline-dot {
    position: absolute;
    left: 7px;
    top: 15px;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: var(--dark-pink);
    color: white;
    display: grid;
    place-items: center;
    z-index: 1;
}

.timeline-card {
    background: var(--paper);
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 5px 20px #a7787820;
}

.timeline-card span {
    font-size: 10px;
    letter-spacing: 2px;
    color: var(--dark-pink);
}

.timeline-card h3 {
    margin: 10px 0;
    font-size: 23px;
}

.timeline-card p {
    color: #927e75;
    font-size: 13px;
    line-height: 1.8;
}

/* LOVE LETTER */
.letter-section {
    padding: 110px 20px;
    display: flex;
    justify-content: center;
    background: var(--cream);
}

.letter-paper {
    max-width: 700px;
    width: 100%;
    padding: 65px;
    background: #fffdf8;
    border: 1px solid #f0e2d7;
    box-shadow: 0 15px 50px #a17d6520;
    position: relative;
}

.letter-decoration {
    position: absolute;
    right: 35px;
    top: 20px;
    font-size: 40px;
    color: #e5a3b0;
}

.letter-paper h2 {
    font-family: 'Caveat', cursive;
    font-size: 45px;
    margin: 25px 0;
}

.letter-content {
    font-family: 'Caveat', cursive;
    font-size: 23px;
    line-height: 1.7;
    color: #76615a;
}

.letter-content p {
    margin-bottom: 18px;
}

.letter-signature {
    font-family: 'Caveat', cursive;
    font-size: 27px;
    text-align: right;
    color: var(--dark-pink);
    margin-top: 35px;
}

/* FINAL */
.final-section {
    padding: 100px 20px;
    background: var(--light-pink);
    text-align: center;
}

.final-heart {
    color: var(--dark-pink);
    font-size: 55px;
    animation: heartbeat 1.5s infinite;
}

.final-section h2 {
    font-size: 42px;
    margin: 20px 0;
}

.final-section > p {
    color: #92777a;
    line-height: 1.8;
    max-width: 450px;
    margin: auto;
}

.final-section h3 {
    font-family: 'Caveat', cursive;
    color: var(--dark-pink);
    font-size: 32px;
    margin-top: 25px;
}

.final-small {
    font-size: 12px;
    margin-top: 20px !important;
}

.surprise-btn {
    margin-top: 30px;
    border: none;
    background: var(--dark-pink);
    color: white;
    padding: 14px 25px;
    border-radius: 30px;
    cursor: pointer;
    font-family: inherit;
}

.surprise-message {
    display: none;
    font-family: 'Caveat', cursive;
    font-size: 27px;
    color: var(--dark-pink) !important;
    margin-top: 25px !important;
}

.surprise-message.show {
    display: block;
    animation: fadeIn 1s;
}

/* FOOTER */
footer {
    background: var(--brown);
    color: #fce8e9;
    text-align: center;
    padding: 22px;
    font-size: 12px;
}

/* FLOATING HEARTS */
.floating-hearts {
    position: fixed;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 20;
}

.floating-heart {
    position: absolute;
    bottom: -30px;
    color: #e8a5b4;
    animation: floatUp linear forwards;
}

@keyframes floatUp {
    to {
        transform: translateY(-110vh) rotate(360deg);
        opacity: 0;
    }
}

@keyframes heartbeat {
    50% { transform: scale(1.2); }
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}

/* RESPONSIVE */
@media (max-width: 900px) {
    .hero {
        flex-direction: column;
        text-align: center;
        padding-top: 140px;
    }

    .hero-content {
        margin: auto;
    }

    .hero-subtitle {
        margin: auto;
    }

    .couple-names {
        justify-content: center;
    }

    .photo-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .hero-polaroid {
        width: 280px;
    }

    .hero-polaroid img {
        height: 320px;
    }
}

@media (max-width: 600px) {
    .navbar {
        padding: 15px 5%;
        flex-wrap: wrap;
        gap: 12px;
    }

    .nav-links {
        order: 3;
        width: 100%;
        justify-content: center;
        gap: 17px;
    }

    .nav-links a {
        font-size: 11px;
    }

    .music-btn {
        font-size: 11px;
        padding: 8px 12px;
    }

    .hero {
        padding: 155px 20px 70px;
        min-height: auto;
    }

    .hero h1 {
        font-size: 55px;
    }

    .section-heading h2 {
        font-size: 36px;
    }

    .counter {
        gap: 10px;
    }

    .counter-item {
        width: 90px;
        padding: 17px 5px;
    }

    .counter-item h3 {
        font-size: 28px;
    }

    .photo-grid {
        gap: 15px;
    }

    .photo-card img {
        height: 180px;
    }

    .photo-card p {
        font-size: 18px;
    }

    .letter-paper {
        padding: 35px 25px;
    }

    .letter-content {
        font-size: 20px;
    }

    .final-section h2 {
        font-size: 34px;
    }
}

@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        scroll-behavior: auto !important;
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
</style>
    <!-- Floating Hearts -->
    <div class="floating-hearts" id="floatingHearts"></div>

    <!-- Navigation -->
    <nav class="navbar">
        <a href="#home" class="logo">D <span>♡</span> M</a>

        <div class="nav-links">
            <a href="#home">Home</a>
            <a href="#memories">Memories</a>
            <a href="#timeline">Our Story</a>
            <a href="#letter">Love Letter</a>
        </div>

        <button class="music-btn" id="musicBtn">
            ♫ Play Music
        </button>
    </nav>

    <!-- Background Music -->
    <audio id="backgroundMusic" loop>
        <source src="music/our-song.mp3" type="audio/mpeg">
    </audio>

    <!-- Hero Section -->
    <section class="hero" id="home">

        <div class="hero-content">
            <p class="small-title">A LITTLE PLACE FOR OUR MEMORIES</p>

            <h1>Our Little <br>
                <span>Love Story</span>
            </h1>

            <p class="hero-subtitle">
                Every picture tells a story, and every story reminds me
                how lucky I am to have you.
            </p>

            <div class="couple-names">
                <span>Daddy</span>
                <span class="heart">♥</span>
                <span>Mommy</span>
            </div>

            <p class="since">Together since January 01, 2025</p>

            <a href="#memories" class="primary-btn">
                Explore Our Memories ♡
            </a>
        </div>

        <div class="hero-photo">
            <div class="tape"></div>

            <div class="polaroid hero-polaroid">
                <img src="Dec1/images/photo1.jpg" alt="Our favorite memory">
                <p>My favorite person ♡</p>
            </div>

            <span class="decor decor-heart">♡</span>
            <span class="decor decor-star">✦</span>
        </div>

    </section>

    <!-- Monthsary Counter -->
    <section class="counter-section">
        <p class="section-label">AND OUR STORY CONTINUES...</p>
        <h2>We've Been Together For</h2>

        <div class="counter" id="counter">
            <div class="counter-item">
                <h3 id="years">0</h3>
                <p>Years</p>
            </div>

            <div class="counter-item">
                <h3 id="months">0</h3>
                <p>Months</p>
            </div>

            <div class="counter-item">
                <h3 id="days">0</h3>
                <p>Days</p>
            </div>
        </div>

        <p class="counter-message">
            And I would still choose you, every single day. ❤️
        </p>
    </section>

    <!-- Photo Album -->
    <section class="memories-section" id="memories">

        <div class="section-heading">
            <p class="section-label">OUR LITTLE SCRAPBOOK</p>
            <h2>Captured <span>Moments</span></h2>
            <p>Little moments that became my favorite memories.</p>
        </div>

        <div class="photo-grid">

            <div class="polaroid photo-card">
                <img src="Dec1/images/photo2.jpg" alt="Memory 1">
                <p>Happy being with you♡</p>
            </div>

            <div class="polaroid photo-card rotate-left">
                <img src="Dec1/images/photo3.jpg" alt="Memory 2">
                <p>My happy place</p>
            </div>

            <div class="polaroid photo-card rotate-right">
                <img src="Dec1/images/photo4.jpg" alt="Memory 3">
                <p>Forever my favorite</p>
            </div>

            <div class="polaroid photo-card">
                <img src="Dec1/images/photo5.jpg" alt="Memory 4">
                <p>Just you and me</p>
            </div>

        </div>

        <p class="gallery-note">
            More memories to come... ♡
        </p>

    </section>

    <!-- Timeline -->
    <section class="timeline-section" id="timeline">

        <div class="section-heading">
            <p class="section-label">FROM THEN UNTIL NOW</p>
            <h2>Our <span>Journey</span></h2>
            <p>Every chapter is special because it's with you.</p>
        </div>

        <div class="timeline">

            <div class="timeline-item">
                <div class="timeline-dot">♥</div>
                <div class="timeline-card">
                    <span>JANUARY 01, 2025</span>
                    <h3>The Day We Started</h3>
                    <p>
                        Where we started again beign with each other and the night
                        that we accept each other again was the memorable happening
                        of our story.
                    </p>
                </div>
            </div>

            <div class="timeline-item">
                <div class="timeline-dot">♥</div>
                <div class="timeline-card">
                    <span>OUR SPECIAL MOMENTS</span>
                    <h3>Our First Memories</h3>
                    <p>
                        The little conversations, laughter,
                        adventures, and moments that made
                        everything more meaningful.
                    </p>
                </div>
            </div>

            <div class="timeline-item">
                <div class="timeline-dot">♥</div>
                <div class="timeline-card">
                    <span>EVERY MONTH</span>
                    <h3>Another Monthsary</h3>
                    <p>
                        Another month of choosing each other sa maski nanu na situation
                        mapa happy man kita, magka away, and all but we are
                        growing together, and creating memories.
                    </p>
                </div>
            </div>

            <div class="timeline-item">
                <div class="timeline-dot">♡</div>
                <div class="timeline-card">
                    <span>OUR FUTURE</span>
                    <h3>To More Chapters Together</h3>
                    <p>
                        Sa aton nanu man an ugwa kita sugad, I am very thankful sa tanan-tanan
                        na pinag agihan nato kag sa mga maabot pa sa sakuna sa aton buhay, learning together,
                        love each other at all cost.
                    </p>
                </div>
            </div>

        </div>
    </section>

    <!-- Love Letter -->
    <section class="letter-section" id="letter">

        <div class="letter-paper">
            <div class="letter-decoration">♡</div>

            <p class="section-label">A MESSAGE FROM DADDY</p>

            <h2>Dear Mommy,</h2>

            <div class="letter-content">
                <p>
                    Happy Monthsary, baby ko!
                </p>

                <p>
                    I just want you to know how thankful I am
                    that you came into my life. Every moment
                    with you is something I will always treasure.
                </p>

                <p>
                    Thank you for being part of my happiness,
                    for the laughter,a lot of memories, and
                    even the challenges that help us grow together.
                </p>

                <p>
                    I know that our journey will not always be
                    perfect, but I promise to keep choosing you.
                    I am sorry sa mga naka ligad na mga sitaution na dili kita nagkakaintidihan,
                    sorry po sa tanan na masasakit na nacocost ko saimo, and 
                    I want to experience more sunsets, adventures,
                    random conversations, and beautiful moments
                    with you.
                </p>

                <p>
                    No matter how many months and years pass,
                    I hope we never stop making each other feel
                    loved and appreciated. I love you so much baby ko, lovelove, mommyy!!❤️
                </p>

                <p>
                    Here's to us, to our story, and to all the
                    memories we haven't made yet. I love you mommy!❤️
                </p>
            </div>

            <h3 class="letter-signature">
                Forever yours,<br>
                Daddy ❤️
            </h3>
        </div>

    </section>

    <!-- Final Section -->
    <section class="final-section">
        <div class="final-heart">♥</div>
        <h2>To Infinity & Beyond</h2>

        <p>
            If I could start our story all over again,
            I would still find my way to you.
        </p>

        <h3>Daddy ♡ Mommy</h3>

        <p class="final-small">
            Made with love, just for you.
        </p>

        <button class="surprise-btn" id="surpriseBtn">
            Open Your Little Surprise 💌
        </button>

        <p class="surprise-message" id="surpriseMessage">
            You are my favorite chapter, Mommy.
            I love you, always. ❤️
        </p>
    </section>

    <footer>
        <p>© 2026 Daddy & Mommy | Our Little Love Story ♡</p>
    </footer>

    <script>
    const startDate = new Date(2025, 0, 1);

function calculateRelationship() {
    const today = new Date();

    if (today < startDate) return;

    let years = today.getFullYear() - startDate.getFullYear();
    let months = today.getMonth() - startDate.getMonth();
    let days = today.getDate() - startDate.getDate();

    if (days < 0) {
        months--;

        const previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );

        days += previousMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("years").textContent = years;
    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;
}

calculateRelationship();
setInterval(calculateRelationship, 60000);


// ===================================
// BACKGROUND MUSIC
// ===================================

const music = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicBtn.textContent = "♫ Pause Music";
        } catch (error) {
            alert("Please check your music file in the music folder.");
        }
    } else {
        music.pause();
        musicBtn.textContent = "♫ Play Music";
    }
});

music.addEventListener("pause", () => {
    musicBtn.textContent = "♫ Play Music";
});

music.addEventListener("play", () => {
    musicBtn.textContent = "♫ Pause Music";
});


// ===================================
// FLOATING HEARTS
// ===================================

const heartsContainer = document.getElementById("floatingHearts");

function createHeart() {
    const heart = document.createElement("span");

    heart.classList.add("floating-heart");
    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 18) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 1200);


// ===================================
// SURPRISE MESSAGE
// ===================================

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseBtn.addEventListener("click", () => {
    surpriseMessage.classList.toggle("show");

    if (surpriseMessage.classList.contains("show")) {
        surpriseBtn.textContent = "Hide Surprise ♡";
    } else {
        surpriseBtn.textContent = "Open Your Little Surprise 💌";
    }
});


// ===================================
// PHOTO VIEWER
// ===================================

const photoImages = document.querySelectorAll(
    ".polaroid img"
);

photoImages.forEach((img) => {
    img.addEventListener("click", () => {
        const viewer = document.createElement("div");

        viewer.className = "photo-viewer";

        const largeImage = document.createElement("img");
        largeImage.src = img.src;
        largeImage.alt = img.alt;

        const closeBtn = document.createElement("button");
        closeBtn.textContent = "×";
        closeBtn.setAttribute("aria-label", "Close photo");

        viewer.appendChild(closeBtn);
        viewer.appendChild(largeImage);

        document.body.appendChild(viewer);

        function closeViewer() {
            viewer.remove();
        }

        closeBtn.addEventListener("click", closeViewer);

        viewer.addEventListener("click", (event) => {
            if (event.target === viewer) {
                closeViewer();
            }
        });

        document.addEventListener("keydown", function escapeKey(event) {
            if (event.key === "Escape") {
                closeViewer();
                document.removeEventListener("keydown", escapeKey);
            }
        });
    });
});
    </script>
</body>
</html>
