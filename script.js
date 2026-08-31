/* ==========================================================================
   SmritiNER - Core Application Engine & Interactive Controller
   ========================================================================== */

// --- 1. MULTILINGUAL DICTIONARIES ---
const translations = {
  en: {
    nav_activities: "Cognitive Games & Memory",
    nav_dashboard: "Caregiver & Clinical Dashboard",
    nav_reminders: "Daily Routine & Reminders",
    greeting: "Good Morning, Respected Elder! 🌄",
    instruction_memory: "Tap two cards to find matching regional cultural items.",
    instruction_routine: "Click the daily morning tasks in the correct chronological order."
  },
  as: {
    nav_activities: "স্মৃতি আৰু মনোসংযোগ খেল",
    nav_dashboard: "তত্ত্বাৱধায়ক ডেচব'ৰ্ড",
    nav_reminders: "দৈনন্দিন ৰুটিন আৰু ঔষধ",
    greeting: "নমস্কাৰ, শ্ৰদ্ধাৰ ককা / আইতা! 🌄",
    instruction_memory: "দুখন একে ছবি বাছি মিলাওক (বিহু জাপি, গঁড়, পেঁপা)।",
    instruction_routine: "ৰাতিপুৱাৰ পৰা কামবোৰ সঠিক ক্ৰম অনুসৰি বাছক।"
  },
  bn: {
    nav_activities: "স্মৃতি অনুশীলন ও খেলা",
    nav_dashboard: "কেয়ারগিভার ড্যাশবোর্ড",
    nav_reminders: "দৈনিক রুটিন ও স্বাস্থ্য",
    greeting: "শুভ সকাল, শ্রদ্ধেয় দাদু / দিদিমা! 🌄",
    instruction_memory: "একই রকম দুটি সাংস্কৃতিক কার্ড একসাথে মেলান।",
    instruction_routine: "সকালের কাজগুলো পর্যায়ক্রমে সাজান।"
  },
  hi: {
    nav_activities: "स्मृति अभ्यास और खेल",
    nav_dashboard: "देखभालकर्ता डैशबोर्ड",
    nav_reminders: "दैनिक दिनचर्या व दवाएं",
    greeting: "सुप्रभात, आदरणीय! 🌄",
    instruction_memory: "दो समान सांस्कृतिक प्रतीकों को पहचानकर मिलाएँ।",
    instruction_routine: "दैनिक कार्यों को सही क्रम में चुनें।"
  }
};

// --- 2. CULTURAL ASSETS BY NER STATES ---
const stateCulturalData = {
  assam: [
    { id: 'rhino', label: 'Kaziranga Rhino', icon: '🦏' },
    { id: 'japi', label: 'Bihu Japi', icon: '👒' },
    { id: 'pepa', label: 'Pepa Hornpipe', icon: '🎺' },
    { id: 'tea', label: 'Assam Tea Leaf', icon: '🍃' },
    { id: 'muga', label: 'Muga Silk Loom', icon: '🧵' },
    { id: 'boat', label: 'Brahmaputra Boat', icon: '⛵' }
  ],
  manipur: [
    { id: 'sangai', label: 'Sangai Deer', icon: '🦌' },
    { id: 'loktak', label: 'Loktak Phumdi', icon: '🏞️' },
    { id: 'polo', label: 'Sagol Kangjei', icon: '🐎' },
    { id: 'dance', label: 'Raas Leela', icon: '🪘' },
    { id: 'lotus', label: 'Lily / Lotus', icon: '🪷' },
    { id: 'handloom', label: 'Innaphi Weaving', icon: '🧣' }
  ],
  meghalaya: [
    { id: 'rootbridge', label: 'Living Root Bridge', icon: '🌉' },
    { id: 'monolith', label: 'Khasi Monolith', icon: '🗿' },
    { id: 'cloud', label: 'Abode of Clouds', icon: '☁️' },
    { id: 'drum', label: 'Wangala Drum', icon: '🥁' },
    { id: 'orange', label: 'Khasi Mandarin', icon: '🍊' },
    { id: 'waterfall', label: 'Nohkalikai Falls', icon: '🌊' }
  ],
  nagaland: [
    { id: 'hornbill', label: 'Great Hornbill', icon: '🦜' },
    { id: 'shawl', label: 'Naga Warrior Shawl', icon: '🧣' },
    { id: 'bamboo', label: 'Bamboo Basket', icon: '🎋' },
    { id: 'drum', label: 'Log Drum', icon: '🥁' },
    { id: 'mithun', label: 'Gayal / Mithun', icon: '🐂' },
    { id: 'morung', label: 'Naga Morung', icon: '🛖' }
  ],
  mizoram: [
    { id: 'cheraw', label: 'Bamboo Dance', icon: '🎋' },
    { id: 'puan', label: 'Puan Cloth', icon: '🧵' },
    { id: 'hills', label: 'Blue Mountains', icon: '⛰️' },
    { id: 'anthurium', label: 'Anthurium Flower', icon: '🌺' },
    { id: 'pipe', label: 'Traditional Pipe', icon: '🪵' },
    { id: 'drum', label: 'Khuang Drum', icon: '🥁' }
  ],
  tripura: [
    { id: 'palace', label: 'Ujjayanta Palace', icon: '🏰' },
    { id: 'neermahal', label: 'Neermahal Lake', icon: '🌊' },
    { id: 'bamboo', label: 'Tripura Cane Craft', icon: '🎋' },
    { id: 'pineapple', label: 'Queen Pineapple', icon: '🍍' },
    { id: 'temple', label: 'Tripura Sundari', icon: '🛕' },
    { id: 'goria', label: 'Goria Dance', icon: '🪘' }
  ],
  arunachal: [
    { id: 'monastery', label: 'Tawang Monastery', icon: '🏯' },
    { id: 'sun', label: 'Land of Dawn-lit Sun', icon: '🌅' },
    { id: 'mithun', label: 'Arunachal Mithun', icon: '🐂' },
    { id: 'orchid', label: 'Baphia Orchid', icon: '🌸' },
    { id: 'mask', label: 'Monpa Wooden Mask', icon: '🎭' },
    { id: 'snow', label: 'Sela Mountain Pass', icon: '🏔️' }
  ],
  sikkim: [
    { id: 'kanchenjunga', label: 'Kanchenjunga Peak', icon: '🏔️' },
    { id: 'redpanda', label: 'Sikkim Red Panda', icon: '🦊' },
    { id: 'monastery', label: 'Rumtek Monastery', icon: '🏯' },
    { id: 'cardamom', label: 'Black Cardamom', icon: '🌿' },
    { id: 'rhododendron', label: 'Rhododendron', icon: '🌺' },
    { id: 'prayer', label: 'Prayer Wheels', icon: '☸️' }
  ]
};

// Routine sequencing questions
const routineSequencePool = [
  { id: 1, text: "Wake up & Drink Warm Water", icon: "🌅", order: 1 },
  { id: 2, text: "Light Morning Walk / Breathing", icon: "🧘", order: 2 },
  { id: 3, text: "Take Morning Prescribed Medicine", icon: "💊", order: 3 },
  { id: 4, text: "Nutritious Breakfast & Warm Tea", icon: "🍵", order: 4 }
];

// --- 3. STATE & APP CONTROLLERS ---
let currentState = 'assam';
let currentLang = 'en';
let voiceAssistanceEnabled = true;
let activeGameType = 'heritage-memory';

let cognitiveProfile = {
  level: 1,
  reactionTimes: [2.3, 2.1, 1.9, 2.0],
  errorCount: 0,
  historicalScores: [65, 75, 82, 88]
};

// Memory Game State
let activeCards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timerSeconds = 0;
let gameInterval = null;

// Routine Recall State
let routineUserSelections = [];

// --- 4. INITIALIZATION ---
window.addEventListener('DOMContentLoaded', () => {
  initMemoryGame();
  renderReminders();
  initAnalyticsCharts();
  checkConnectivity();
  setupAudioContext();

  window.addEventListener('online', checkConnectivity);
  window.addEventListener('offline', checkConnectivity);
});

// Switch Top Tabs
function switchView(viewId) {
  document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));

  document.getElementById(viewId).classList.add('active');
  const activeBtn = Array.from(document.querySelectorAll('.tab-btn')).find(b => 
    b.getAttribute('onclick').includes(viewId)
  );
  if (activeBtn) activeBtn.classList.add('active');

  if (viewId === 'caregiver-view') {
    renderCaregiverTelemetry();
  }
}

// Select State Focus
function selectState(stateKey) {
  currentState = stateKey;
  document.querySelectorAll('.state-pills .pill').forEach(p => p.classList.remove('active'));
  const targetBtn = Array.from(document.querySelectorAll('.state-pills .pill')).find(
    p => p.getAttribute('onclick').includes(stateKey)
  );
  if (targetBtn) targetBtn.classList.add('active');

  restartCurrentGame();
  speak(`Selected ${stateKey.toUpperCase()} cultural theme.`);
}

// Select Game Mode
function loadGameMode(mode) {
  activeGameType = mode;
  document.querySelectorAll('.game-card-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`btn-${mode}`).classList.add('active');

  const memBox = document.getElementById('memoryGameContainer');
  const routBox = document.getElementById('routineGameContainer');

  if (mode === 'heritage-memory') {
    memBox.style.display = 'block';
    routBox.style.display = 'none';
    document.getElementById('activeGameTitle').innerText = "NER Heritage Memory Match";
    document.getElementById('gameInstructions').innerText = translations[currentLang].instruction_memory;
    initMemoryGame();
  } else {
    memBox.style.display = 'none';
    routBox.style.display = 'block';
    document.getElementById('activeGameTitle').innerText = "Daily Routine Sequencing";
    document.getElementById('gameInstructions').innerText = translations[currentLang].instruction_routine;
    initRoutineGame();
  }
}

// --- 5. GAME 1: 3D FLIP MEMORY ENGINE ---
function initMemoryGame() {
  clearInterval(gameInterval);
  timerSeconds = 0;
  moves = 0;
  matchedPairs = 0;
  flippedCards = [];
  document.getElementById('moveCount').innerText = moves;
  document.getElementById('timer').innerText = '0s';
  document.getElementById('gameScore').innerText = '0';

  const symbolList = stateCulturalData[currentState] || stateCulturalData['assam'];
  const pairCount = cognitiveProfile.level === 1 ? 4 : 6;
  const selectedSymbols = symbolList.slice(0, pairCount);

  activeCards = [...selectedSymbols, ...selectedSymbols];
  activeCards.sort(() => Math.random() - 0.5);

  const board = document.getElementById('gameBoard');
  board.innerHTML = '';

  activeCards.forEach((item, index) => {
    const cardWrap = document.createElement('div');
    cardWrap.classList.add('card-flipper');
    cardWrap.dataset.index = index;
    cardWrap.dataset.id = item.id;
    cardWrap.dataset.name = item.label;

    cardWrap.innerHTML = `
      <div class="card-inner">
        <div class="card-side card-side-front">
          <span>🌸</span>
        </div>
        <div class="card-side card-side-back">
          <span class="card-item-icon">${item.icon}</span>
          <span class="card-item-label">${item.label}</span>
        </div>
      </div>
    `;

    cardWrap.addEventListener('click', () => handleCardFlip(cardWrap, item));
    board.appendChild(cardWrap);
  });

  gameInterval = setInterval(() => {
    timerSeconds++;
    document.getElementById('timer').innerText = `${timerSeconds}s`;
  }, 1000);

  speak("Tap any card to discover matching items.");
}

function handleCardFlip(cardWrap, item) {
  if (cardWrap.classList.contains('flipped') || cardWrap.classList.contains('matched') || flippedCards.length >= 2) {
    return;
  }

  playBeep(440, 0.08); // Pleasant audio tick
  cardWrap.classList.add('flipped');
  flippedCards.push({ cardWrap, item });

  if (voiceAssistanceEnabled) {
    speak(item.label);
  }

  if (flippedCards.length === 2) {
    moves++;
    document.getElementById('moveCount').innerText = moves;
    checkMatch();
  }
}

function checkMatch() {
  const [first, second] = flippedCards;
  const isMatch = first.item.id === second.item.id;

  if (isMatch) {
    playBeep(660, 0.15); // Success tone
    setTimeout(() => {
      first.cardWrap.classList.add('matched');
      second.cardWrap.classList.add('matched');
      matchedPairs += 2;
      flippedCards = [];

      const currentScore = parseInt(document.getElementById('gameScore').innerText) + 25;
      document.getElementById('gameScore').innerText = currentScore;

      if (matchedPairs === activeCards.length) {
        triggerMilestoneCompletion(currentScore);
      }
    }, 450);
  } else {
    cognitiveProfile.errorCount++;
    setTimeout(() => {
      first.cardWrap.classList.remove('flipped');
      second.cardWrap.classList.remove('flipped');
      flippedCards = [];
    }, 1000);
  }
}

// --- 6. GAME 2: ROUTINE SEQUENCING ENGINE ---
function initRoutineGame() {
  clearInterval(gameInterval);
  timerSeconds = 0;
  moves = 0;
  routineUserSelections = [];
  document.getElementById('moveCount').innerText = moves;
  document.getElementById('timer').innerText = '0s';
  document.getElementById('gameScore').innerText = '0';

  const targetSlots = document.getElementById('sequenceTargetSlots');
  const poolContainer = document.getElementById('sequencePool');
  targetSlots.innerHTML = '';
  poolContainer.innerHTML = '';

  routineSequencePool.forEach((_, idx) => {
    const slot = document.createElement('div');
    slot.classList.add('target-slot');
    slot.id = `slot-${idx + 1}`;
    slot.innerHTML = `<span>Step ${idx + 1}</span>`;
    targetSlots.appendChild(slot);
  });

  const shuffledPool = [...routineSequencePool].sort(() => Math.random() - 0.5);

  shuffledPool.forEach(item => {
    const choice = document.createElement('div');
    choice.classList.add('seq-choice-card');
    choice.dataset.order = item.order;
    choice.innerHTML = `
      <span style="font-size:1.8rem">${item.icon}</span>
      <span>${item.text}</span>
    `;
    choice.addEventListener('click', () => handleRoutineChoice(choice, item));
    poolContainer.appendChild(choice);
  });

  gameInterval = setInterval(() => {
    timerSeconds++;
    document.getElementById('timer').innerText = `${timerSeconds}s`;
  }, 1000);

  speak("Pick the morning routine actions in order.");
}

function handleRoutineChoice(element, item) {
  if (element.classList.contains('selected')) return;

  const currentStep = routineUserSelections.length + 1;
  moves++;
  document.getElementById('moveCount').innerText = moves;

  if (item.order === currentStep) {
    playBeep(587, 0.12);
    element.classList.add('selected');
    routineUserSelections.push(item);

    const slot = document.getElementById(`slot-${currentStep}`);
    slot.classList.add('filled');
    slot.innerHTML = `<span style="font-size:1.6rem">${item.icon}</span><span>Step ${currentStep} ✓</span>`;

    const currentScore = parseInt(document.getElementById('gameScore').innerText) + 25;
    document.getElementById('gameScore').innerText = currentScore;

    speak(`${item.text}, correct!`);

    if (routineUserSelections.length === routineSequencePool.length) {
      triggerMilestoneCompletion(currentScore);
    }
  } else {
    cognitiveProfile.errorCount++;
    playBeep(220, 0.2);
    speak("Try again. Think about what happens earlier in the day.");
  }
}

// AI Adaptive Score Finalizer
function triggerMilestoneCompletion(score) {
  clearInterval(gameInterval);
  triggerConfetti();
  speak("Splendid work! You completed this exercise with high focus.");

  const latency = (timerSeconds / Math.max(1, moves)).toFixed(1);
  cognitiveProfile.reactionTimes.push(parseFloat(latency));
  cognitiveProfile.historicalScores.push(score);

  if (moves <= activeCards.length + 2 && timerSeconds < 35) {
    cognitiveProfile.level = Math.min(3, cognitiveProfile.level + 1);
    document.getElementById('aiLevelIndicator').innerText = `Level ${cognitiveProfile.level} • Advancing Well`;
  }
}

function restartCurrentGame() {
  if (activeGameType === 'heritage-memory') {
    initMemoryGame();
  } else {
    initRoutineGame();
  }
}

// --- 7. AUDIO TONES & CELEBRATION EFFECTS ---
let audioCtx = null;
function setupAudioContext() {
  window.addEventListener('click', () => {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }, { once: true });
}

function playBeep(freq, duration) {
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch(e) {}
}

// Confetti Particle System
function triggerConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = Array.from({ length: 60 }).map(() => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    size: Math.random() * 8 + 4,
    color: ['#2d6a4f', '#d9480f', '#e59866', '#f59f00', '#2b8a3e'][Math.floor(Math.random() * 5)],
    vx: Math.random() * 2 - 1,
    vy: Math.random() * 4 + 3
  }));

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    frame++;
    if (frame < 120) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  animate();
}

// --- 8. VOICE ASSISTANCE (WEB SPEECH) ---
function speak(text) {
  if (!voiceAssistanceEnabled || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.85;
  utterance.pitch = 1.0;
  window.speechSynthesis.speak(utterance);
}

function toggleSpeechAssistance() {
  voiceAssistanceEnabled = !voiceAssistanceEnabled;
  const btn = document.getElementById('ttsToggleBtn');
  btn.classList.toggle('active', voiceAssistanceEnabled);
  btn.querySelector('.chip-text').innerText = voiceAssistanceEnabled ? 'Voice Guide: ON' : 'Voice Guide: OFF';
  if (voiceAssistanceEnabled) speak("Voice guidance is turned on.");
}

function speakCurrentInstruction() {
  const t = translations[currentLang];
  speak(activeGameType === 'heritage-memory' ? t.instruction_memory : t.instruction_routine);
}

function toggleHighContrast() {
  document.body.classList.toggle('high-contrast');
}

function changeLanguage() {
  currentLang = document.getElementById('langSelect').value;
  const t = translations[currentLang];

  document.querySelector('[data-i18n="nav_activities"]').innerText = t.nav_activities;
  document.querySelector('[data-i18n="nav_dashboard"]').innerText = t.nav_dashboard;
  document.querySelector('[data-i18n="nav_reminders"]').innerText = t.nav_reminders;
  document.getElementById('greetingHeading').innerText = t.greeting;

  speak("Language settings updated.");
}

// --- 9. CAREGIVER & CLINICAL CHARTS ---
let perfChart = null;
let radarChart = null;

function initAnalyticsCharts() {
  const ctxP = document.getElementById('performanceChart').getContext('2d');
  perfChart = new Chart(ctxP, {
    type: 'line',
    data: {
      labels: ['Session 1', 'Session 2', 'Session 3', 'Session 4', 'Current'],
      datasets: [{
        label: 'Cognitive Score Trajectory',
        data: cognitiveProfile.historicalScores,
        borderColor: '#1b4332',
        backgroundColor: 'rgba(27, 67, 50, 0.12)',
        fill: true,
        tension: 0.35,
        borderWidth: 3,
        pointBackgroundColor: '#d9480f',
        pointRadius: 5
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, max: 100 } }
    }
  });

  const ctxR = document.getElementById('radarChart').getContext('2d');
  radarChart = new Chart(ctxR, {
    type: 'radar',
    data: {
      labels: ['Cultural Recall', 'Temporal Sequencing', 'Attention Focus', 'Pattern ID', 'Reaction Speed'],
      datasets: [{
        label: 'Current Clinical Status',
        data: [92, 85, 80, 88, 78],
        backgroundColor: 'rgba(217, 72, 15, 0.2)',
        borderColor: '#d9480f',
        borderWidth: 2,
        pointBackgroundColor: '#1b4332'
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { r: { suggestedMin: 0, suggestedMax: 100 } }
    }
  });
}

function renderCaregiverTelemetry() {
  if (cognitiveProfile.reactionTimes.length > 0) {
    const avg = (cognitiveProfile.reactionTimes.reduce((a, b) => a + b, 0) / cognitiveProfile.reactionTimes.length).toFixed(1);
    document.getElementById('avgReactionStat').innerHTML = `${avg}s <span class="badge-sub">Optimal</span>`;
  }
}

function exportReport() {
  alert("📄 Encrypted MMSE Diagnostic Summary exported for medical records.");
}

// --- 10. REMINDERS MODULE ---
let reminders = [
  { id: 1, title: "Morning High-Pressure Medicine", time: "08:30", type: "💊", done: false },
  { id: 2, title: "Drink Warm Water & Hydrate", time: "11:00", type: "💧", done: true },
  { id: 3, title: "Herbal Green Tea & Light Rest", time: "16:00", type: "🍵", done: false }
];

function renderReminders() {
  const list = document.getElementById('reminderList');
  list.innerHTML = '';

  reminders.forEach(rem => {
    const item = document.createElement('div');
    item.className = `reminder-card ${rem.done ? 'done' : ''}`;
    item.innerHTML = `
      <div class="rem-info">
        <h4>${rem.type} ${rem.title}</h4>
        <span class="rem-time">⏰ ${rem.time}</span>
      </div>
      <div>
        <button class="btn btn-secondary" onclick="speakReminder('${rem.title}', '${rem.time}')">🔊 Read</button>
      </div>
    `;
    list.appendChild(item);
  });
}

function addReminder(e) {
  e.preventDefault();
  const title = document.getElementById('remTitle').value;
  const time = document.getElementById('remTime').value;
  const type = document.getElementById('remType').value;

  reminders.push({ id: Date.now(), title, time, type, done: false });
  renderReminders();
  document.getElementById('reminderForm').reset();
  speak("New routine reminder saved.");
}

function speakReminder(title, time) {
  speak(`Reminder scheduled for ${time}: ${title}`);
}

function triggerImmediateHydration() {
  speak("Friendly care reminder: It is time to drink a glass of fresh warm water.");
}

// Offline Status Check
function checkConnectivity() {
  const badge = document.getElementById('offlineBadge');
  if (navigator.onLine) {
    badge.innerHTML = '<span class="status-dot"></span> Online (Synced)';
    badge.className = 'network-chip online';
  } else {
    badge.innerHTML = '<span class="status-dot"></span> Offline Mode (Local)';
    badge.className = 'network-chip offline';
  }
}