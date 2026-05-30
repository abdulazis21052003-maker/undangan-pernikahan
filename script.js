// ==========================================
// 1. LOGIKA AMBIL NAMA TAMU DARI URL PARAMETER
// ==========================================
const urlParams = new URLSearchParams(window.location.search);
const namaTamu = urlParams.get('to');
if (namaTamu) {
    document.getElementById("ganti-nama-tamu").innerText = decodeURIComponent(namaTamu);
}

// ==========================================
// 2. LOGIKA TOMBOL BUKA UNDANGAN & MUSIK
// ==========================================
const backsound = document.getElementById('backsound');

function bukaUndangan() {
    // Membuka kunci scroll pada body halaman
    document.body.classList.remove('overflow-hidden');
    
    // Memberikan efek slide-up (geser ke atas) pada cover pembuka
    const cover = document.getElementById('cover');
    cover.style.transform = 'translateY(-100%)';
    
    // Menampilkan tombol kontrol musik di pojok kanan bawah
    document.getElementById('music-control').classList.remove('hidden');
    
    // Putar lagu secara otomatis
    backsound.play().catch(error => {
        console.log("Autoplay diblokir oleh browser. Musik akan aktif setelah interaksi pengguna berikutnya.");
    });
}

function toggleMusic() {
    const icon = document.getElementById('music-icon');
    if (backsound.paused) {
        backsound.play();
        icon.className = "fa-solid fa-disc animate-spin text-xl";
    } else {
        backsound.pause();
        icon.className = "fa-solid fa-circle-pause text-xl";
    }
}

// ==========================================
// 3. LOGIKA COUNTDOWN TIMER (Hitung Mundur)
// ==========================================
// Tentukan tanggal target pernikahan Anda di sini (Format: Bulan Hari, Tahun Jam:Menit:Detik)
const targetDate = new Date("October 10, 2026 09:00:00").getTime();

const countdownInterval = setInterval(function() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // Kalkulasi matematika waktu untuk Hari, Jam, Menit, dan Detik
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Menampilkan ke elemen HTML (tambahkan angka '0' di depan jika satuan)
    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

    // Jika waktu hitung mundur selesai
    if (distance < 0) {
        clearInterval(countdownInterval);
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
    }
}, 1000);