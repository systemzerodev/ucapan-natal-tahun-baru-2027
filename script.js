import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
    getFirestore,
    collection,
    addDoc,
    query,
    orderBy,
    limit,
    onSnapshot,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDOgyxSgD3ZZEE2gf4uhPCt4LV9-4jdFfU",
    authDomain: "ucapan-2027.firebaseapp.com",
    projectId: "ucapan-2027",
    storageBucket: "ucapan-2027.firebasestorage.app",
    messagingSenderId: "406650241260",
    appId: "1:406650241260:web:598dcc98c713a0005e25c9"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const wishesCollection = collection(db, "wishes_2027");

// 1. Ambil Elemen Pembuka & Personalisasi
const giftOverlay = document.getElementById('gift-overlay');
const giftClickArea = document.getElementById('gift-click-area');
const btnOpenGift = document.getElementById('btn-open-gift');
const mainContent = document.getElementById('main-content');
const giftTo = document.getElementById('gift-to');
const recipientName = document.getElementById('recipient-name');
const giftFrom = document.getElementById('gift-from');
const senderName = document.getElementById('sender-name');

// 2. Cek Parameter Nama di URL (?untuk=Nama&dari=Pengirim)
const urlParams = new URLSearchParams(window.location.search);
const customName = urlParams.get('untuk');
const customSender = urlParams.get('dari');

if (customName && customName.trim() !== '') {
    const cleanName = customName.trim();
    giftTo.textContent = `untuk ${cleanName}`;
    recipientName.textContent = cleanName;
}

if (customSender && customSender.trim() !== '') {
    const cleanSender = customSender.trim();
    giftFrom.textContent = cleanSender;
    senderName.textContent = cleanSender;
}

// 3. Fungsi Membuka Kotak Kado
function openGift() {
    giftOverlay.classList.add('opened');
    mainContent.classList.remove('hidden');

    if (typeof resizeScratchCanvas === 'function') {
        resizeScratchCanvas();
    }
}

giftClickArea.addEventListener('click', openGift);
btnOpenGift.addEventListener('click', openGift);

// 4. Pengaturan Dua Tema (Natal & Tahun Baru)
let currentTheme = 'christmas';
const btnThemeXmas = document.getElementById('btn-theme-xmas');
const btnThemeNy = document.getElementById('btn-theme-ny');
const seasonBadge = document.getElementById('season-badge');

function setTheme(theme) {
    currentTheme = theme;
    if (theme === 'newyear') {
        document.body.classList.add('theme-newyear');
        btnThemeNy.classList.add('active');
        btnThemeXmas.classList.remove('active');
        seasonBadge.textContent = '🎆 Menyambut Tahun Baru 2027';
    } else {
        document.body.classList.remove('theme-newyear');
        btnThemeXmas.classList.add('active');
        btnThemeNy.classList.remove('active');
        seasonBadge.textContent = '🎄 Edisi Natal & Tahun Baru 2027';
    }
}

// Otomatis pilih tema sesuai tanggal
const today = new Date();
if (today.getMonth() === 11 && today.getDate() >= 26) {
    setTheme('newyear');
}

btnThemeXmas.addEventListener('click', () => setTheme('christmas'));
btnThemeNy.addEventListener('click', () => setTheme('newyear'));

// 5. Musik Latar Lembut (Web Audio API)
const btnMusic = document.getElementById('btn-music');
let audioCtx = null;
let musicInterval = null;
let isPlaying = false;
const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.00, 783.99];
let noteIndex = 0;

function playTone(freq) {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.8);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.8);
}

btnMusic.addEventListener('click', () => {
    if (isPlaying) {
        clearInterval(musicInterval);
        isPlaying = false;
        btnMusic.textContent = '🔇 Musik';
    } else {
        isPlaying = true;
        btnMusic.textContent = '🔊 Musik';
        playTone(notes[noteIndex]);
        musicInterval = setInterval(() => {
            noteIndex = (noteIndex + 1) % notes.length;
            playTone(notes[noteIndex]);
        }, 650);
    }
});

// 6. Hitung Mundur (Countdown) Menuju 2027 & Simulasi
const realTargetTime = new Date('January 1, 2027 00:00:00').getTime();
let targetTime = realTargetTime;
let finaleTriggered = false;

const countdownHeading = document.getElementById('countdown-heading');
const cdDays = document.getElementById('cd-days');
const cdHours = document.getElementById('cd-hours');
const cdMinutes = document.getElementById('cd-minutes');
const cdSeconds = document.getElementById('cd-seconds');
const btnSimulate = document.getElementById('btn-simulate');
const btnResetCd = document.getElementById('btn-reset-cd');

function formatPad(num) {
    return String(num).padStart(2, '0');
}

function updateCountdown() {
    const now = Date.now();
    const diff = targetTime - now;

    if (diff <= 0) {
        cdDays.textContent = '00';
        cdHours.textContent = '00';
        cdMinutes.textContent = '00';
        cdSeconds.textContent = '00';
        countdownHeading.textContent = '🎉 Selamat Tahun Baru 2027! 🎉';

        if (!finaleTriggered) {
            finaleTriggered = true;
            setTheme('newyear');
            if (typeof triggerGrandFinale === 'function') {
                triggerGrandFinale();
            }
        }
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    cdDays.textContent = formatPad(days);
    cdHours.textContent = formatPad(hours);
    cdMinutes.textContent = formatPad(minutes);
    cdSeconds.textContent = formatPad(seconds);
}

btnSimulate.addEventListener('click', () => {
    finaleTriggered = false;
    targetTime = Date.now() + 5200;
    countdownHeading.textContent = '⏱️ Simulasi Detik Pergantian Tahun...';
    btnSimulate.classList.add('hidden');
    btnResetCd.classList.remove('hidden');
    updateCountdown();
});

btnResetCd.addEventListener('click', () => {
    finaleTriggered = false;
    targetTime = realTargetTime;
    countdownHeading.textContent = '⏳ Menuju Tahun Baru 2027';
    btnResetCd.classList.add('hidden');
    btnSimulate.classList.remove('hidden');
    updateCountdown();
});

updateCountdown();
setInterval(updateCountdown, 250);

// 7. Kartu Gosok Prediksi 2027 (Scratch Card)
const predictions = [
    'Tahun 2027 penuh rezeki tak terduga dan kesehatan prima!',
    'Impian yang sempat tertunda akhirnya terwujud di 2027 ✨',
    'Banyak momen hangat dan tawa baru bersama orang tersayang ❤️',
    'Karier dan karyamu makin bersinar terang sepanjang 2027 🚀',
    'Perjalanan seru ke tempat baru sudah menantimu tahun depan ✈️',
    'Ketenangan hati, kelancaran urusan, dan kejutan manis menanti! 🎁'
];

const scratchResult = document.getElementById('scratch-result');
const scratchCanvas = document.getElementById('scratch-canvas');
const scratchCtx = scratchCanvas.getContext('2d');
const btnNewScratch = document.getElementById('btn-new-scratch');
let isScratching = false;

function resizeScratchCanvas() {
    const rect = scratchCanvas.parentElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    scratchCanvas.width = rect.width;
    scratchCanvas.height = rect.height;

    scratchCtx.globalCompositeOperation = 'source-over';
    const grad = scratchCtx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, '#475569');
    grad.addColorStop(1, '#1e293b');
    scratchCtx.fillStyle = grad;
    scratchCtx.fillRect(0, 0, rect.width, rect.height);

    scratchCtx.fillStyle = '#f8fafc';
    scratchCtx.font = '600 14px Inter, sans-serif';
    scratchCtx.textAlign = 'center';
    scratchCtx.textBaseline = 'middle';
    scratchCtx.fillText('✨ Usap di sini untuk mengintip ✨', rect.width / 2, rect.height / 2);
}

function pickNewPrediction() {
    const randomIndex = Math.floor(Math.random() * predictions.length);
    scratchResult.textContent = predictions[randomIndex];
    resizeScratchCanvas();
}

function scratchAt(e) {
    if (!isScratching) return;
    const rect = scratchCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    scratchCtx.globalCompositeOperation = 'destination-out';
    scratchCtx.beginPath();
    scratchCtx.arc(x, y, 22, 0, Math.PI * 2);
    scratchCtx.fill();
}

scratchCanvas.addEventListener('pointerdown', (e) => {
    isScratching = true;
    scratchAt(e);
});
scratchCanvas.addEventListener('pointermove', scratchAt);
window.addEventListener('pointerup', () => { isScratching = false; });
window.addEventListener('resize', resizeScratchCanvas);
btnNewScratch.addEventListener('click', pickNewPrediction);

pickNewPrediction();

// 8. Dinding Harapan 2027 (Firebase Firestore + Keamanan)
const wishForm = document.getElementById('wish-form');
const wishNameInput = document.getElementById('wish-name');
const wishTextInput = document.getElementById('wish-text');
const wishList = document.getElementById('wish-list');

const wishFeedback = document.createElement('p');
wishFeedback.className = 'copy-feedback';
wishForm.insertAdjacentElement('afterend', wishFeedback);

const defaultWishes = [
    { name: 'Keluarga', text: 'Semoga kita semua selalu sehat, rukun, dan diberkati di tahun 2027!' },
    { name: 'Sahabat', text: 'Semoga segala rencana baik tahun depan dimudahkan jalannya.' }
];

const kataTerlarang = [
    'anjing', 'babi', 'bangsat', 'kontol', 'memek', 'ngentot',
    'tolol', 'goblok', 'idiot', 'fuck', 'shit', 'bitch', 'judi', 'slot'
];

function mengandungKataKasar(teks) {
    const teksKecil = teks.toLowerCase();
    return kataTerlarang.some((kata) => teksKecil.includes(kata));
}

function tampilkanInfoHarapan(pesan) {
    wishFeedback.textContent = pesan;
    setTimeout(() => {
        if (wishFeedback.textContent === pesan) {
            wishFeedback.textContent = '';
        }
    }, 3500);
}

function renderWishes(daftarHarapan) {
    wishList.innerHTML = '';
    daftarHarapan.forEach((item) => {
        const div = document.createElement('div');
        div.className = 'wish-item';

        const author = document.createElement('div');
        author.className = 'wish-author';
        author.textContent = item.name;

        const message = document.createElement('div');
        message.textContent = item.text;

        div.appendChild(author);
        div.appendChild(message);
        wishList.appendChild(div);
    });
}

const wishesQuery = query(wishesCollection, orderBy('createdAt', 'desc'), limit(30));

onSnapshot(wishesQuery, (snapshot) => {
    if (snapshot.empty) {
        renderWishes(defaultWishes);
        return;
    }
    const liveWishes = [];
    snapshot.forEach((doc) => {
        liveWishes.push(doc.data());
    });
    renderWishes(liveWishes);
}, () => {
    renderWishes(defaultWishes);
});

wishForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const authorName = wishNameInput.value.trim() || 'Pengunjung';
    const messageText = wishTextInput.value.trim();
    if (!messageText) return;

    if (mengandungKataKasar(authorName) || mengandungKataKasar(messageText)) {
        tampilkanInfoHarapan('⚠️ Harapanmu mengandung kata yang kurang pantas. Yuk ganti dulu!');
        return;
    }

    const jedaMs = 15000;
    const terakhirKirim = Number(localStorage.getItem('last_wish_time') || 0);
    const sisaWaktu = Math.ceil((jedaMs - (Date.now() - terakhirKirim)) / 1000);

    if (sisaWaktu > 0) {
        tampilkanInfoHarapan(`⏳ Tunggu ${sisaWaktu} detik lagi sebelum mengirim harapan baru.`);
        return;
    }

    const submitBtn = wishForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;

    try {
        await addDoc(wishesCollection, {
            name: authorName,
            text: messageText,
            createdAt: serverTimestamp()
        });
        localStorage.setItem('last_wish_time', String(Date.now()));
        wishTextInput.value = '';
        tampilkanInfoHarapan('✨ Harapanmu berhasil digantung secara online!');
    } catch (error) {
        tampilkanInfoHarapan('❌ Gagal mengirim harapan. Coba periksa koneksi internetmu.');
    } finally {
        submitBtn.disabled = false;
    }
});

wishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const authorName = wishNameInput.value.trim() || 'Pengunjung';
    const messageText = wishTextInput.value.trim();
    if (!messageText) return;

    wishes.unshift({ name: authorName, text: messageText });
    localStorage.setItem('wishes_2027', JSON.stringify(wishes));
    renderWishes();
    wishTextInput.value = '';
});

renderWishes();

// 9. Pembuat Tautan Personal & Berbagi ke WhatsApp
const shareNameInput = document.getElementById('share-name-input');
const shareSenderInput = document.getElementById('share-sender-input');
const shareUrlPreview = document.getElementById('share-url-preview');
const btnCopyLink = document.getElementById('btn-copy-link');
const btnShareWa = document.getElementById('btn-share-wa');
const copyFeedback = document.getElementById('copy-feedback');

function updateShareUrl() {
    const baseUrl = window.location.origin + window.location.pathname;
    const params = new URLSearchParams();
    const targetName = shareNameInput.value.trim();
    const sender = shareSenderInput.value.trim();

    if (targetName !== '') params.set('untuk', targetName);
    if (sender !== '') params.set('dari', sender);

    const queryString = params.toString();
    shareUrlPreview.value = queryString ? `${baseUrl}?${queryString}` : baseUrl;
}

shareNameInput.addEventListener('input', updateShareUrl);
shareSenderInput.addEventListener('input', updateShareUrl);
updateShareUrl();

btnCopyLink.addEventListener('click', () => {
    navigator.clipboard.writeText(shareUrlPreview.value).then(() => {
        copyFeedback.textContent = '✅ Tautan berhasil disalin! Siap ditempel ke chat.';
        setTimeout(() => { copyFeedback.textContent = ''; }, 3000);
    });
});

btnShareWa.addEventListener('click', () => {
    const targetName = shareNameInput.value.trim();
    const sender = shareSenderInput.value.trim();
    const sapaan = targetName ? `Halo ${targetName}! ` : '';
    const dariTeks = sender ? ` dari ${sender}` : '';
    const message = `${sapaan}Ada kartu ucapan Natal & Tahun Baru 2027 spesial${dariTeks} buatmu ✨\n\nBuka bingkisannya di sini:\n${shareUrlPreview.value}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
});

// 10. Animasi Latar Kanvas (Salju & Kembang Api)
const bgCanvas = document.getElementById('bg-canvas');
const bgCtx = bgCanvas.getContext('2d');
let snowflakes = [];
let fireworks = [];

function resizeBgCanvas() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeBgCanvas);
resizeBgCanvas();

for (let i = 0; i < 65; i++) {
    snowflakes.push({
        x: Math.random() * bgCanvas.width,
        y: Math.random() * bgCanvas.height,
        r: Math.random() * 3 + 1.5,
        speedY: Math.random() * 1.2 + 0.5,
        drift: Math.random() * 0.6 - 0.3
    });
}

function createFirework(x, y) {
    const colors = ['#f59e0b', '#38bdf8', '#f43f5e', '#a855f7', '#34d399', '#fde047'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 36; i++) {
        const angle = (Math.PI * 2 * i) / 36;
        const speed = Math.random() * 4 + 1.5;
        fireworks.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            color
        });
    }
}

function triggerGrandFinale() {
    for (let i = 0; i < 7; i++) {
        setTimeout(() => {
            const x = Math.random() * (bgCanvas.width * 0.8) + bgCanvas.width * 0.1;
            const y = Math.random() * (bgCanvas.height * 0.45) + 60;
            createFirework(x, y);
        }, i * 350);
    }
}

window.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, input, #scratch-canvas, #gift-overlay')) return;
    createFirework(e.clientX, e.clientY);
});

function animateCanvas() {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

    if (currentTheme === 'christmas') {
        bgCtx.fillStyle = 'rgba(255, 255, 255, 0.75)';
        snowflakes.forEach((flake) => {
            bgCtx.beginPath();
            bgCtx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
            bgCtx.fill();

            flake.y += flake.speedY;
            flake.x += flake.drift;

            if (flake.y > bgCanvas.height) {
                flake.y = -5;
                flake.x = Math.random() * bgCanvas.width;
            }
        });
    } else if (Math.random() < 0.03) {
        const x = Math.random() * bgCanvas.width;
        const y = Math.random() * (bgCanvas.height * 0.5) + 40;
        createFirework(x, y);
    }

    fireworks.forEach((p, index) => {
        bgCtx.globalAlpha = p.alpha;
        bgCtx.fillStyle = p.color;
        bgCtx.beginPath();
        bgCtx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        bgCtx.fill();

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.alpha -= 0.018;

        if (p.alpha <= 0) {
            fireworks.splice(index, 1);
        }
    });

    bgCtx.globalAlpha = 1;
    requestAnimationFrame(animateCanvas);
}

animateCanvas();