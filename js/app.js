// Ubah tanggal ini sesuai tanggal dan zona waktu acara.
const WEDDING_DATE = "2027-01-05T08:00:00+07:00";
const opening = document.getElementById("opening");
const music = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
let playing = false;

document.getElementById("openInvitation").addEventListener("click", async () => {
  opening.classList.add("d-none");
  document.getElementById("mainContent").classList.remove("d-none");
  document.getElementById("mainNav").classList.remove("d-none");
  musicToggle.classList.remove("d-none");
  try { await music.play(); playing = true; } catch (e) { playing = false; }
  updateMusicButton();
});
function updateMusicButton() {
  musicToggle.classList.toggle("is-paused", !playing);
  musicToggle.innerHTML = playing ? '<i class="bi bi-pause-fill"></i>' : '<i class="bi bi-music-note-beamed"></i>';
}
musicToggle.addEventListener("click", async () => {
  if (playing) { music.pause(); playing = false; }
  else { try { await music.play(); playing = true; } catch (e) { alert("Periksa file musik wedding-song.mp3."); } }
  updateMusicButton();
});

function updateCountdown() {
  const distance = new Date(WEDDING_DATE).getTime() - Date.now();
  const box = document.getElementById("countdown");
  if (distance <= 0) { box.innerHTML = "<p class='mb-0'>Hari bahagia telah tiba. Terima kasih atas doa Anda!</p>"; return; }
  let rest = distance;
  const units = {days:86400000, hours:3600000, minutes:60000, seconds:1000};
  for (const [id, size] of Object.entries(units)) {
    const n = Math.floor(rest / size);
    document.getElementById(id).textContent = String(n).padStart(2, "0");
    rest -= n * size;
  }
}
updateCountdown(); setInterval(updateCountdown, 1000);

document.getElementById("copyAccount").addEventListener("click", async () => {
  const number = document.getElementById("accountNumber").textContent.trim();
  try {
    await navigator.clipboard.writeText(number);
    document.getElementById("copyAccount").innerHTML = '<i class="bi bi-check2 me-2"></i>Berhasil Disalin';
  } catch (e) { window.prompt("Salin nomor rekening:", number); }
});

document.getElementById("galleryModal").addEventListener("show.bs.modal", event => {
  document.getElementById("galleryModalImage").src = event.relatedTarget.getAttribute("data-image");
});
document.querySelectorAll("#navLinks .nav-link").forEach(link => link.addEventListener("click", () => {
  const nav = document.getElementById("navLinks");
  if (nav.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(nav).hide();
}));


// ==========================================
// WEDDING VIDEO PLAYER
// ==========================================

const weddingVideo = document.getElementById("weddingVideo");

// Pause video ketika halaman tidak aktif
document.addEventListener("visibilitychange", () => {
    if (document.hidden && weddingVideo) {
        weddingVideo.pause();
    }
});


// ==========================================
// NAMA PENERIMA UNDANGAN
// ==========================================

function tampilkanNamaTamu() {
    const params = new URLSearchParams(window.location.search);
    const guest = params.get("to");

    const guestNameElement = document.getElementById("guestName");

    console.log("URL:", window.location.href);
    console.log("Nama tamu:", guest);
    console.log("Elemen nama:", guestNameElement);

    if (guestNameElement) {
        guestNameElement.textContent =
            guest && guest.trim() !== ""
                ? guest.trim()
                : "Tamu Undangan";
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", tampilkanNamaTamu);
} else {
    tampilkanNamaTamu();
}


// ==========================================
// COPY BANK ACCOUNT NUMBER
// ==========================================

document.querySelectorAll(".copyAccount").forEach(button => {

    button.addEventListener("click", async () => {

        const card = button.closest(".gift-card");
        const accountNumber = card.querySelector(".gift-number").textContent.trim();

        try {
            await navigator.clipboard.writeText(accountNumber);

            const originalText = button.innerHTML;

            button.innerHTML =
                '<i class="bi bi-check2 me-2"></i>Berhasil Disalin';

            setTimeout(() => {
                button.innerHTML = originalText;
            }, 2000);

        } catch (error) {
            alert("Gagal menyalin nomor rekening.");
        }

    });

});






