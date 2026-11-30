
// ===================================
// RELATIONSHIP COUNTER
// ===================================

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
