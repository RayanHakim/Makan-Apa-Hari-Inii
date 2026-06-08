// 1. Database Default bawaan masyarakat lokal
const defaultDatabase = {
    makanan: ["Nasi Goreng", "Bakso", "Ayam Geprek", "Sate Ayam", "Seblak", "Lontong Sayur", "Mie Ayam", "Nasi Padang", "Soto Ayam", "Pecel Lele"],
    minuman: ["Es Teh Manis", "Es Jeruk", "Kopi Susu", "Matcha Latte", "Es Degan", "Jus Alpukat", "Thai Tea", "Bobba"],
    cafe: ["Kopi Kenangan", "Point Coffee", "Starbucks", "Warmindo Modern", "Cafe Dekat Rumah", "Angkringan Hits"],
    outfit: ["Kaos Polos + Jeans", "Kemeja Flanel + Chino", "Hoodie Oversize + Cargo", "Crewneck + Celana Pendek", "Batik Casual"]
};

const titles = {
    makanan: "🍕 Mau Makan Apa?",
    minuman: "🍹 Mau Minum Apa?",
    cafe: "☕ Mau Nongkrong di Mana?",
    outfit: "👕 Pakai Outfit Mana Hari Ini?"
};

const colors = ["#ff4757", "#ffa502", "#2ed573", "#1e90ff", "#3742fa", "#9b59b6", "#ff6b81", "#20bf6b", "#fa8231", "#a55eea"];

// 2. State Aplikasi Dinamis & Integrasi localStorage Tracker
let currentCategory = 'makanan';
let options = loadData(currentCategory);

// DOM Elements Linkage
const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
const tagsContainer = document.getElementById("tagsContainer");
const menuInput = document.getElementById("menuInput");
const addBtn = document.getElementById("addBtn");
const spinBtn = document.getElementById("spinBtn");
const resultDiv = document.getElementById("result");
const appTitle = document.getElementById("appTitle");
const modal = document.getElementById("resultModal");
const modalText = document.getElementById("modalResultText");

let currentRotation = 0;
let isSpinning = false;

// 3. Audio Synthesizer Engine (Web Audio API - Mandiri Tanpa File Eksternal)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTickSound() {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(600, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
}

function playWinSound() {
    const notes = [440, 554.37, 659.25, 880]; // Kombinasi kunci mayor gembira
    notes.forEach((freq, index) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + index * 0.1);
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime + index * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + index * 0.1 + 0.4);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + index * 0.1);
        osc.stop(audioCtx.currentTime + index * 0.1 + 0.4);
    });
}

// 4. Manajemen Penyimpanan (LocalStorage)
function loadData(category) {
    const saved = localStorage.getItem(`wheel_decision_${category}`);
    return saved ? JSON.parse(saved) : [...defaultDatabase[category]];
}

function saveData() {
    localStorage.setItem(`wheel_decision_${currentCategory}`, JSON.stringify(options));
}

// 5. Logika Render Grafis Roda Putar
function drawWheel() {
    const numSegments = options.length;
    const anglePerSegment = (2 * Math.PI) / numSegments;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (numSegments === 0) {
        ctx.beginPath();
        ctx.arc(150, 150, 140, 0, 2 * Math.PI);
        ctx.fillStyle = "#f1f2f6";
        ctx.fill();
        return;
    }

    options.forEach((option, i) => {
        const startAngle = i * anglePerSegment;
        const endAngle = startAngle + anglePerSegment;

        ctx.beginPath();
        ctx.moveTo(150, 150);
        ctx.arc(150, 150, 140, startAngle, endAngle);
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.translate(150, 150);
        ctx.rotate(startAngle + anglePerSegment / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "white";
        ctx.font = "bold 11px sans-serif";
        ctx.shadowBlur = 4;
        ctx.shadowColor = "rgba(0,0,0,0.5)";
        ctx.fillText(option, 135, 5);
        ctx.restore();
    });
}

// 6. Manajemen Komponen Interface List (Tags)
function updateTags() {
    tagsContainer.innerHTML = "";
    options.forEach((option, index) => {
        const tag = document.createElement("div");
        tag.className = "tag";
        tag.innerHTML = `${option} <span class="remove-btn" onclick="removeOption(${index})">&times;</span>`;
        tagsContainer.appendChild(tag);
    });
    drawWheel();
}

// 7. Event Handler Ganti Kategori (Tab Switcher)
function switchCategory(category) {
    if (isSpinning) return;
    currentCategory = category;
    options = loadData(category);
    appTitle.innerText = titles[category];
    
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');
    
    resultDiv.innerText = "";
    updateTags();
}

// 8. Tambah & Hapus Pilihan Menu
function addOption() {
    const value = menuInput.value.trim();
    if (value && !options.includes(value)) {
        options.push(value);
        menuInput.value = "";
        saveData();
        updateTags();
    }
}

window.removeOption = function(index) {
    if (isSpinning) return;
    options.splice(index, 1);
    saveData();
    updateTags();
};

// 9. Putar Roda & Sinkronisasi Suara Detak Melambat
function spinWheel() {
    if (isSpinning || options.length === 0) return;
    isSpinning = true;
    resultDiv.innerText = "Memikirkan pilihan terbaik...";

    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    // Penambahan derajat putaran (+2880) agar roda sanggup berputar konstan selama 6 detik
    const spinAngle = Math.floor(Math.random() * 360) + 2880; 
    currentRotation += spinAngle;
    canvas.style.transform = `rotate(${currentRotation}deg)`;

    let currentTickAngle = 0;
    const segmentAngle = 360 / options.length;
    const totalDuration = 6000; // Durasi putaran 6 Detik
    const startTime = performance.now();

    // Loop pelacakan rotasi untuk mencocokkan sound effect tik-tik roda dengan kurva deselerasi asli
    function simulateTicks(now) {
        const elapsed = now - startTime;
        if (elapsed < totalDuration) {
            const progress = elapsed / totalDuration;
            const easeOutProgress = 1 - Math.pow(1 - progress, 4); 
            const currentDeg = easeOutProgress * spinAngle;

            if (Math.floor(currentDeg / segmentAngle) > Math.floor(currentTickAngle / segmentAngle)) {
                playTickSound();
            }
            currentTickAngle = currentDeg;
            requestAnimationFrame(simulateTicks);
        }
    }
    requestAnimationFrame(simulateTicks);

    // Ketika roda tepat berhenti di detik ke-6
    setTimeout(() => {
        isSpinning = false;
        playWinSound(); // Eksekusi audio perayaan kemenangan
        
        const actualDegrees = currentRotation % 360;
        const numSegments = options.length;
        const anglePerSegment = 360 / numSegments;
        const winningIndex = Math.floor((360 - (actualDegrees % 360) + 270) % 360 / anglePerSegment);
        
        const finalResult = options[winningIndex];
        resultDiv.innerHTML = `🎉 Hasilnya: <span style="color: #ff4757;">${finalResult}</span>!`;
        
        // Pemicu Pop-up Modal muncul ke permukaan screen
        showModal(finalResult);
    }, totalDuration);
}

// 10. Kontrol Pop-up Modal
function showModal(resultValue) {
    modalText.innerText = resultValue;
    modal.classList.add("show");
}

function closeModal() {
    modal.classList.remove("show");
}

// Tutup modal otomatis jika user ketuk background blur di luar pop-up kotak putih
window.onclick = function(event) {
    if (event.target === modal) {
        closeModal();
    }
}

// Event Listeners Interaksi
addBtn.addEventListener("click", addOption);
menuInput.addEventListener("keypress", (e) => { if (e.key === "Enter") addOption(); });
spinBtn.addEventListener("click", spinWheel);

// Inisialisasi awal eksekusi program
updateTags();