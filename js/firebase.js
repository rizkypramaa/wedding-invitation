// Firebase SDK modular. Ganti nilai placeholder dari Firebase Console > Project settings > Your apps.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getFirestore, collection, addDoc, query, orderBy, limit, onSnapshot, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "GANTI_API_KEY",
  authDomain: "GANTI_PROJECT_ID.firebaseapp.com",
  projectId: "GANTI_PROJECT_ID",
  storageBucket: "GANTI_PROJECT_ID.appspot.com",
  messagingSenderId: "GANTI_MESSAGING_SENDER_ID",
  appId: "GANTI_APP_ID"
};
const ready = Object.values(firebaseConfig).every(v => v && !String(v).startsWith("GANTI_"));
const form = document.getElementById("wishForm");
const list = document.getElementById("wishList");
const count = document.getElementById("wishCount");
const feedback = document.getElementById("wishFeedback");
const button = document.getElementById("sendWish");

function safe(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function render(items) {
  count.textContent = `${items.length} ucapan`;
  list.innerHTML = items.length ? items.map(x => `<article class="wish-item"><strong>${safe(x.name)}</strong><span class="attendance">${safe(x.attendance || "")}</span><p>${safe(x.message)}</p></article>`).join("")
    : '<p class="text-muted text-center py-3">Belum ada ucapan. Jadilah yang pertama mengirim doa.</p>';
}

if (ready) {
  const db = getFirestore(initializeApp(firebaseConfig));
  const ref = collection(db, "weddingWishes");
  onSnapshot(query(ref, orderBy("createdAt", "desc"), limit(50)), snap => {
    render(snap.docs.map(d => d.data()));
  }, err => {
    console.error(err);
    list.innerHTML = '<p class="text-danger small">Ucapan gagal dimuat. Periksa Firestore Rules dan konfigurasi Firebase.</p>';
  });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const data = {
      name: document.getElementById("guestName").value.trim(),
      attendance: document.getElementById("attendance").value,
      message: document.getElementById("guestMessage").value.trim(),
      createdAt: serverTimestamp()
    };
    if (!data.name || !data.message) return;
    button.disabled = true; feedback.textContent = "Mengirim ucapan...";
    try {
      await addDoc(ref, data); form.reset();
      feedback.textContent = "Terima kasih! Ucapan berhasil dikirim.";
      feedback.className = "small text-center mt-3 text-success";
    } catch (err) {
      console.error(err); feedback.textContent = "Gagal mengirim. Periksa koneksi dan Firestore Rules.";
      feedback.className = "small text-center mt-3 text-danger";
    } finally { button.disabled = false; }
  });
} else {
  // Mode demo sebelum Firebase disetting: data hanya tersimpan di browser pengunjung.
  const key = "weddingDemoWishes";
  const load = () => JSON.parse(localStorage.getItem(key) || "[]");
  render(load());
  form.addEventListener("submit", e => {
    e.preventDefault();
    const item = {name:document.getElementById("guestName").value.trim(), attendance:document.getElementById("attendance").value, message:document.getElementById("guestMessage").value.trim()};
    if (!item.name || !item.message) return;
    const items = [item, ...load()].slice(0, 50); localStorage.setItem(key, JSON.stringify(items)); render(items); form.reset();
    feedback.textContent = "Tersimpan di browser demo. Hubungkan Firebase agar ucapan tersimpan online.";
    feedback.className = "small text-center mt-3 text-success";
  });
}
