const texts = [
    "aku sayang kamu", "only you", "stay with me", 
    "my safe place", "always on my mind", "my favorite person", 
    "selamanya", "i love you", "you are enough", "cintaku sayangku",
    "always with you", "my heart is yours", "i miss you", "love u more"
];

const photos = [
    "foto1.jpg", "foto2.jpg", "foto4.jpg", "foto5.jpg","foto6.jpg", "foto8.jpg"
];

const loadingScreen = document.getElementById('loading-screen');
const mainContent = document.getElementById('main-content');
const startBtn = document.getElementById('start-btn');
const bgMusic = document.getElementById('bg-music');
const musicControl = document.getElementById('music-control');

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function generateTexts() {
    for (let i = 0; i < 50; i++) {
        let textEl = document.createElement('div');
        textEl.className = 'memory-text';
        
        const randVal = Math.random();
        if (randVal > 0.8) {
            textEl.classList.add('highlight');
        } else if (randVal < 0.35) {
            textEl.classList.add('dim');
        }
        
        textEl.innerText = texts[random(0, texts.length - 1)];
        textEl.style.left = `${random(2, 85)}%`;
        
        const duration = random(12, 22);
        textEl.style.animationDuration = `${duration}s`;
        
        const delay = random(-20, 10);
        textEl.style.animationDelay = `${delay}s`;

        mainContent.appendChild(textEl);
    }
}

// LOGIKA FOTO RAPI TANPA TABRAKAN
function generatePhotos() {
    // Membagi posisi horizontal ke 5 jalur/kolom rapi (dalam persentase %)
    const lanes = [6, 24, 42, 60, 78];
    
    // Perbanyak daftar foto agar tampilan ramai
    const photoList = [...photos, ...photos, ...photos];
    
    photoList.forEach((src, index) => {
        let imgEl = document.createElement('img');
        imgEl.src = src;
        imgEl.className = 'memory-photo';
        
        // Pilih jalur secara berurutan (Jalur 0, 1, 2, 3, 4, 0, 1...)
        const laneIndex = index % lanes.length;
        const baseLeft = lanes[laneIndex];
        
        // Beri sedikit offset acak halus (+/- 2%) agar terlihat alami
        const randomOffset = random(-2, 2);
        imgEl.style.left = `${baseLeft + randomOffset}%`;
        
        // Variasi foto kecil di latar
        if (index % 3 === 0) {
            imgEl.classList.add('subtle');
        }

        // Durasi jatuh
        const duration = 16; 
        imgEl.style.animationDuration = `${duration}s`;
        
        // Delay diatur berjenjang agar antar foto di jalur yang sama tidak berdekatan/tabrakan
        const delay = (index * 2.2) - 15;
        imgEl.style.animationDelay = `${delay}s`;

        mainContent.appendChild(imgEl);
    });
}

// FUNGSI MEMULAI PROGRAM & MUSIK
function startExperience() {
    // Putar musik (lolos proteksi autoplay browser)
    bgMusic.play().catch(error => {
        console.log("Autoplay diblokir:", error);
    });

    // Hilangkan layar loading
    loadingScreen.style.opacity = '0';
    
    setTimeout(() => {
        loadingScreen.style.display = 'none';
        mainContent.style.display = 'block';
        
        generateTexts();
        generatePhotos();
    }, 800);
}

// EVENT LISTENER
startBtn.addEventListener('click', startExperience);

// KONTROL PLAY/PAUSE MUSIK (TOMBOL KANAN BAWAH)
musicControl.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicControl.classList.add('playing');
    } else {
        bgMusic.pause();
        musicControl.classList.remove('playing');
    }
});