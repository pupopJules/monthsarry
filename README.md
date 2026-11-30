
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Our Little Love Story ❤️</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap" rel="stylesheet">

    <link rel="stylesheet" href="style.css">
</head>
<body>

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
                <img src="images/photo1.jpg" alt="Our favorite memory">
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
                <img src="images/photo1.jpg" alt="Memory 1">
                <p>Happy being with you♡</p>
            </div>

            <div class="polaroid photo-card rotate-left">
                <img src="images/photo2.jpg" alt="Memory 2">
                <p>My happy place</p>
            </div>

            <div class="polaroid photo-card rotate-right">
                <img src="images/photo3.jpg" alt="Memory 3">
                <p>Forever my favorite</p>
            </div>

            <div class="polaroid photo-card">
                <img src="images/photo4.jpg" alt="Memory 4">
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

    <script src="script.js"></script>
</body>
</html>
