
// ==========================================
// WEDDING INVITATION - MAIN JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. WEDDING DATE
    // ======================================

    const WEDDING_DATE = "2027-01-05T08:00:00+07:00";


    // ======================================
    // 2. ELEMENT REFERENCES
    // ======================================

    const opening = document.getElementById("opening");
    const openInvitation = document.getElementById("openInvitation");

    const mainContent = document.getElementById("mainContent");
    const mainNav = document.getElementById("mainNav");

    const music = document.getElementById("weddingMusic");
    const musicToggle = document.getElementById("musicToggle");

    const weddingVideo = document.getElementById("weddingVideo");

    let playing = false;


    // ======================================
    // 3. NAMA PENERIMA UNDANGAN
    // ======================================

    function tampilkanNamaTamu() {

        const params = new URLSearchParams(window.location.search);
        const guest = params.get("to");

        const guestNameElement = document.getElementById("guestName");

        if (guestNameElement) {

            const namaTamu = guest ? guest.trim() : "";

            guestNameElement.textContent =
                namaTamu !== ""
                    ? namaTamu
                    : "Tamu Undangan";

        }

    }

    // Jalankan personalisasi nama
    tampilkanNamaTamu();


    // ======================================
    // 4. OPEN INVITATION
    // ======================================

    if (openInvitation) {

        openInvitation.addEventListener("click", async () => {

            if (opening) {
                opening.classList.add("d-none");
            }

            if (mainContent) {
                mainContent.classList.remove("d-none");
            }

            if (mainNav) {
                mainNav.classList.remove("d-none");
            }

            if (musicToggle) {
                musicToggle.classList.remove("d-none");
            }

            if (music) {

                try {
                    await music.play();
                    playing = true;

                } catch (error) {
                    playing = false;
                }

            }

            updateMusicButton();

        });

    }


    // ======================================
    // 5. MUSIC PLAYER
    // ======================================

    function updateMusicButton() {

        if (!musicToggle) return;

        musicToggle.classList.toggle("is-paused", !playing);

        musicToggle.innerHTML = playing
            ? '<i class="bi bi-pause-fill"></i>'
            : '<i class="bi bi-music-note-beamed"></i>';

    }


    if (musicToggle && music) {

        musicToggle.addEventListener("click", async () => {

            if (playing) {

                music.pause();
                playing = false;

            } else {

                try {

                    await music.play();
                    playing = true;

                } catch (error) {

                    playing = false;
                    alert("Periksa file musik wedding.");

                }

            }

            updateMusicButton();

        });

    }


    // ======================================
    // 6. COUNTDOWN
    // ======================================

    function updateCountdown() {

        const distance =
            new Date(WEDDING_DATE).getTime() - Date.now();

        const countdownBox = document.getElementById("countdown");

        if (!countdownBox) return;

        if (distance <= 0) {

            countdownBox.innerHTML =
                "<p class='mb-0'>Hari bahagia telah tiba. Terima kasih atas doa Anda!</p>";

            return;

        }

        let rest = distance;

        const units = {
            days: 86400000,
            hours: 3600000,
            minutes: 60000,
            seconds: 1000
        };

        for (const [id, size] of Object.entries(units)) {

            const element = document.getElementById(id);

            const number = Math.floor(rest / size);

            if (element) {
                element.textContent = String(number).padStart(2, "0");
            }

            rest -= number * size;

        }

    }

    updateCountdown();

    setInterval(updateCountdown, 1000);


    // ======================================
    // 7. COPY BANK ACCOUNT
    // ======================================

    document.querySelectorAll(".copyAccount").forEach(button => {

        button.addEventListener("click", async () => {

            const card = button.closest(".gift-card");

            if (!card) return;

            const numberElement = card.querySelector(".gift-number");

            if (!numberElement) return;

            const accountNumber = numberElement.textContent.trim();

            const originalText = button.innerHTML;

            try {

                await navigator.clipboard.writeText(accountNumber);

                button.innerHTML =
                    '<i class="bi bi-check2 me-2"></i>Berhasil Disalin';

            } catch (error) {

                window.prompt("Salin nomor rekening:", accountNumber);

            }

            setTimeout(() => {
                button.innerHTML = originalText;
            }, 2000);

        });

    });


    // ======================================
    // 8. GALLERY MODAL
    // ======================================

    const galleryModal = document.getElementById("galleryModal");

    if (galleryModal) {

        galleryModal.addEventListener("show.bs.modal", event => {

            const image = document.getElementById("galleryModalImage");

            const trigger = event.relatedTarget;

            if (image && trigger) {

                image.src = trigger.getAttribute("data-image");

            }

        });

    }


    // ======================================
    // 9. NAVIGATION MOBILE
    // ======================================

    document.querySelectorAll("#navLinks .nav-link").forEach(link => {

        link.addEventListener("click", () => {

            const nav = document.getElementById("navLinks");

            if (
                nav &&
                nav.classList.contains("show") &&
                typeof bootstrap !== "undefined"
            ) {

                bootstrap.Collapse
                    .getOrCreateInstance(nav)
                    .hide();

            }

        });

    });


    // ======================================
    // 10. WEDDING VIDEO PLAYER
    // ======================================

    document.addEventListener("visibilitychange", () => {

        if (document.hidden && weddingVideo) {

            weddingVideo.pause();

        }

    });


});
