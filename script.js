
// ===============================
// SLIDE NAVIGATION
// ===============================

const slides = [...document.querySelectorAll(".slide")];
const counter = document.getElementById("slideNumber");

let current = 1;

function showSlide(n) {
    if (n < 1 || n > slides.length) return;

    current = n;

    slides.forEach((slide, index) => {
        slide.classList.toggle("active", index === n - 1);
    });

    if (counter) {
        counter.textContent =
            String(n).padStart(2, "0") + " / 06";
    }
}

// Semua tombol dengan data-next
document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
        showSlide(Number(button.dataset.next));
    });
});


// ===============================
// MAKE A WISH - BLOW CANDLES
// ===============================

const wishButton = document.getElementById("wishButton");
const wishCopy = document.getElementById("wishCopy");

function blowCandles() {
    // Mematikan api lilin
    document.querySelectorAll("#slide4 .flame").forEach(flame => {
        flame.classList.add("off");
    });

    // Mengubah tulisan
    if (wishCopy) {
        wishCopy.textContent =
            "Your wish has been sent to the universe ♡";
    }

    if (wishButton) {
        wishButton.textContent = "WISH MADE!";
        wishButton.disabled = true;
    }
}

if (wishButton) {
    wishButton.addEventListener("click", blowCandles);
}


// ===============================
// BIRTHDAY MUSIC
// ===============================
const audio = document.getElementById("birthdayAudio");
const musicButton = document.getElementById("musicButton");

if (audio && musicButton) {
    musicButton.addEventListener("click", async () => {
        if (audio.paused) {
            try {
                await audio.play();
                musicButton.textContent = "♫ PAUSE MUSIC";
            } catch (error) {
                console.error("Music error:", error);
                alert("Musik gagal diputar. Periksa lokasi file MP3.");
            }
        } else {
            audio.pause();
            musicButton.textContent = "♫ PLAY MUSIC";
        }
    });

    audio.addEventListener("play", () => {
        musicButton.textContent = "♫ PAUSE MUSIC";
    });

    audio.addEventListener("pause", () => {
        musicButton.textContent = "♫ PLAY MUSIC";
    });
}


// ===============================
// REPLAY BUTTON
// ===============================
const replayButton = document.getElementById("replayButton");

if (replayButton) {
    replayButton.addEventListener("click", () => {

        if (audio) {
            audio.pause();
            audio.currentTime = 0;
        }

        if (musicButton) {
            musicButton.textContent = "♫ PLAY MUSIC";
        }

        document.querySelectorAll("#slide4 .flame").forEach(flame => {
            flame.classList.remove("off");
        });

        if (wishCopy) {
            wishCopy.textContent = "Close your eyes and make a wish ✨";
        }

        if (wishButton) {
            wishButton.textContent = "BLOW THE CANDLES";
            wishButton.disabled = false;
        }

        showSlide(1);
    });
}

/* =================================
   SLIDE 5 - LETTER TYPEWRITER
================================= */

const birthdayLetter = document.getElementById("letterText");
const birthdayLetterSlide = document.getElementById("slide5");

let letterTypingTimers = [];
let letterIsTyping = false;
let letterRunId = 0;

function stopLetterTyping() {
    letterRunId++;

    letterTypingTimers.forEach(timer => clearTimeout(timer));
    letterTypingTimers = [];

    letterIsTyping = false;
}

function typeLetterElement(element, speed, runId) {
    return new Promise(resolve => {
        const originalText = element.dataset.originalText ||
            element.textContent.trim();

        element.dataset.originalText = originalText;
        element.textContent = "";
        element.style.visibility = "visible";

        const cursor = document.createElement("span");
        cursor.className = "letter-cursor";
        element.appendChild(cursor);

        let index = 0;

        function typeNext() {
            if (
                runId !== letterRunId ||
                !birthdayLetterSlide.classList.contains("active")
            ) {
                cursor.remove();
                resolve(false);
                return;
            }

            if (index < originalText.length) {
                cursor.before(
                    document.createTextNode(originalText[index])
                );

                index++;

                const timer = setTimeout(typeNext, speed);
                letterTypingTimers.push(timer);
            } else {
                cursor.remove();
                resolve(true);
            }
        }

        typeNext();
    });
}

async function startBirthdayLetter() {
    if (!birthdayLetter || !birthdayLetterSlide) return;
    if (letterIsTyping) return;

    stopLetterTyping();

    const runId = letterRunId;
    letterIsTyping = true;

    const parts = birthdayLetter.querySelectorAll("h2, p");

    // Sembunyikan semua teks terlebih dahulu
    parts.forEach(part => {
        if (!part.dataset.originalText) {
            part.dataset.originalText = part.textContent.trim();
        }

        part.textContent = "";
        part.style.visibility = "hidden";
    });

    birthdayLetterSlide.scrollTop = 0;

    // Ketik satu per satu sesuai urutan HTML
    for (const part of parts) {
        const completed = await typeLetterElement(part, 45, runId);

        if (!completed || runId !== letterRunId) break;

        // Jeda sebelum lanjut ke paragraf berikutnya
        await new Promise(resolve => {
            const timer = setTimeout(resolve, 600);
            letterTypingTimers.push(timer);
        });
    }

    if (runId === letterRunId) {
        letterIsTyping = false;
    }
}

// Mulai saat masuk Slide 5
document.querySelectorAll('[data-next="5"]').forEach(button => {
    button.addEventListener("click", () => {
        stopLetterTyping();

        birthdayLetterSlide.scrollTop = 0;

        setTimeout(() => {
            if (birthdayLetterSlide.classList.contains("active")) {
                startBirthdayLetter();
            }
        }, 300);
    });
});

