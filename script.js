/* =====================================================
   EVReady - app logic
   ===================================================== */

// Set to false if you want to open the quiz without finishing the lessons first
var QUIZ_LOCK = true;

function $(id) {
  return document.getElementById(id);
}

/* ---------- Saved data (stays in the browser) ---------- */
var store = {
  get: function (key, fallback) {
    try {
      var v = localStorage.getItem('evready_' + key);
      return v === null ? fallback : JSON.parse(v);
    } catch (e) {
      return fallback;
    }
  },
  set: function (key, value) {
    try {
      localStorage.setItem('evready_' + key, JSON.stringify(value));
    } catch (e) {}
  },
  remove: function (key) {
    try {
      localStorage.removeItem('evready_' + key);
    } catch (e) {}
  }
};

var settings = store.get('settings', { dark: false, notif: true, sound: true });
var lang = store.get('lang', 'en');

/* ---------- Text in two languages ---------- */
var I18N = {
  en: {
    tagline: 'Learn · Compare · Drive Green',
    skip: 'Skip', next: 'Next', start: 'Get started',
    ob1t: 'Learn the Basics of EV Charging', ob1p: 'Understand how EV charging works, easily!',
    ob2t: 'Compare Costs with Confidence', ob2p: 'See how an EV stacks up against a petrol car.',
    ob3t: "What's your name?", namePh: 'Type your name', nameErr: 'Please enter your name',
    hdrSub: 'Drive smarter. Go greener.',
    gMorn: 'Good morning', gAft: 'Good afternoon', gEve: 'Good evening',
    contLearn: 'Continue Learning', resume: 'Resume', min: 'min', allDone: 'All lessons completed',
    tLearn: 'Lessons', tCost: 'Compare Costs', tAR: 'Try AR at Home',
    takeQuiz: 'Take a Quiz', testKnow: 'Test your knowledge!',
    navHome: 'Home', navLearn: 'Learn', navCosts: 'Costs', navAR: 'AR', navProfile: 'Profile',
    lessonsTitle: 'EV Charging Basics', lessonsSub: 'Learn step by step',
    unlockQuiz: 'Complete all lessons to unlock the quiz!',
    quizUnlocked: 'Quiz unlocked! Tap to test your knowledge.',
    quizLocked: 'Complete all lessons to unlock the quiz.',
    lessonBar: 'Lesson', about: 'About', takeaways: 'Key Takeaways', completeNext: 'Complete & Next',
    videoSoon: 'Video coming soon', allDoneToast: 'All lessons completed!',
    costTitle: 'Cost Comparison', monthly: 'Monthly', yearly: 'Yearly',
    whichCost: 'Which is more cost-effective?', evName: 'Electric Vehicle', petrolName: 'Petrol Car',
    perMonth: '/ month', perYear: '/ year', distance: 'Distance per month',
    saveMsg: 'You could save about RM {a} ({n}%) every {p}.',
    noSaveMsg: 'At these rates the petrol car costs about RM {a} less every {p}.',
    wordMonth: 'month', wordYear: 'year',
    breakdown: 'EV Cost Breakdown', charging: 'Charging', maint: 'Maintenance',
    estimate: 'Estimates based on sample rates.',
    arTitle: 'Try at Home (AR)', arHint: 'Point your camera at a flat surface to place the 3D EV.',
    arBtn: 'View in your space', arMissing: '3D model not found. Add your file as models/ev.glb',
    quizTitle: 'Quiz Time', correct: 'Correct!', wrong: 'Not quite.', seeResult: 'See result',
    quizDone: 'Quiz Completed!', youScored: 'You scored',
    msgHigh: "Great job! You're now an EV pro!",
    msgMid: 'Good effort! Review the lessons and try again.',
    msgLow: 'Keep learning! Revisit the lessons and try again.',
    reviewAns: 'Review Answers', backHome: 'Back to Home',
    yourAnswer: 'Your answer', correctAnswer: 'Correct answer',
    profileTitle: 'Profile', progress: 'Progress', bestScore: 'Best quiz score',
    myProgress: 'My Progress', settings: 'Settings', aboutApp: 'About EVReady',
    help: 'Help & Support', logout: 'Log Out',
    lvl1: 'Beginner Explorer', lvl2: 'EV Learner', lvl3: 'EV Pro',
    aboutMsg: 'EVReady v1.0 · Final Year Project', helpMsg: 'Help & Support is coming soon.',
    settingsTitle: 'Settings', dark: 'Dark Mode', notif: 'Notifications', sound: 'Sound Effects',
    language: 'Language', appVersion: 'App Version', languageTitle: 'Select Language',
    logoutTitle: 'Log out?', logoutText: 'Your name and progress will be cleared.',
    cancel: 'Cancel', confirmLogout: 'Log Out',
    exploreTitle: 'Explore',
    exEvTitle: 'Explore the EV', exEvSub: 'Tap the parts to learn more',
    exBatTitle: 'Inside the Battery', exBatSub: 'See how energy moves',
    exChTitle: 'How Charging Works', exChSub: 'Animated, step by step',
    exTimeTitle: 'Charging Time Estimator', exTimeSub: 'Pick a charger and watch it fill',
    exFindTitle: 'Find Chargers Nearby', exFindSub: 'Opens Google Maps',
    dailyTip: 'Daily EV Tip',
    partsHint: 'Tap a glowing dot to learn about that part.', didYouKnow: 'Good to know',
    batCharging: 'Charging', batDriving: 'Driving', batBraking: 'Braking',
    batCharger: 'Charger', batMotor: 'Motor',
    stepLabel: 'Step', prev: 'Back', replay: 'Replay',
    evModel: 'EV model', petrolModel: 'Petrol car',
    elecRate: 'Electricity rate', battSize: 'Battery size',
    fullCharge: 'Full charge', rangeLabel: 'Range', per100: 'Cost per 100 km',
    petrolNote: 'Petrol price used: RM {p} per litre (sample).',
    hsHint: 'Tap a hotspot on the car, or pick one below.',
    hsOpenLesson: 'Open lesson', hsOpenCost: 'See cost comparison', close: 'Close',
    chHome: 'Home AC', chPublic: 'Public AC', chDC: 'DC Fast',
    startPct: 'Start level', targetPct: 'Target level', timeNeeded: 'Estimated time',
    startCharge: 'Start charging', chargingNow: 'Charging...', replayCharge: 'Charge again',
    estNote: 'Estimate only. Real charging slows near full and depends on your car.',
    myCert: 'My Certificate', getCert: 'Get Certificate',
    certLocked: 'Finish all lessons and score 80% or more on the quiz to earn your certificate.',
    certKicker: 'Certificate of Completion', certCertified: 'EVReady Certified',
    certThat: 'This certifies that', certDone: 'has completed the EV Charging Basics course',
    certDate: 'Date', certScore: 'Quiz score', certPrint: 'Save as PDF / Print'
  },
  ms: {
    tagline: 'Belajar · Banding · Pandu Hijau',
    skip: 'Langkau', next: 'Seterusnya', start: 'Mulakan',
    ob1t: 'Pelajari Asas Pengecasan EV', ob1p: 'Fahami cara pengecasan EV berfungsi dengan mudah!',
    ob2t: 'Banding Kos dengan Yakin', ob2p: 'Lihat perbandingan EV dengan kereta petrol.',
    ob3t: 'Siapa nama anda?', namePh: 'Taip nama anda', nameErr: 'Sila masukkan nama anda',
    hdrSub: 'Memandu lebih bijak. Lebih hijau.',
    gMorn: 'Selamat pagi', gAft: 'Selamat petang', gEve: 'Selamat malam',
    contLearn: 'Teruskan Belajar', resume: 'Sambung', min: 'min', allDone: 'Semua pelajaran selesai',
    tLearn: 'Pelajaran', tCost: 'Banding Kos', tAR: 'Cuba AR di Rumah',
    takeQuiz: 'Ambil Kuiz', testKnow: 'Uji pengetahuan anda!',
    navHome: 'Utama', navLearn: 'Belajar', navCosts: 'Kos', navAR: 'AR', navProfile: 'Profil',
    lessonsTitle: 'Asas Pengecasan EV', lessonsSub: 'Belajar langkah demi langkah',
    unlockQuiz: 'Selesaikan semua pelajaran untuk membuka kuiz!',
    quizUnlocked: 'Kuiz dibuka! Ketik untuk uji pengetahuan anda.',
    quizLocked: 'Selesaikan semua pelajaran untuk membuka kuiz.',
    lessonBar: 'Pelajaran', about: 'Mengenai', takeaways: 'Perkara Penting', completeNext: 'Selesai & Seterusnya',
    videoSoon: 'Video akan datang', allDoneToast: 'Semua pelajaran selesai!',
    costTitle: 'Perbandingan Kos', monthly: 'Bulanan', yearly: 'Tahunan',
    whichCost: 'Mana yang lebih jimat?', evName: 'Kenderaan Elektrik', petrolName: 'Kereta Petrol',
    perMonth: '/ bulan', perYear: '/ tahun', distance: 'Jarak sebulan',
    saveMsg: 'Anda boleh jimat kira-kira RM {a} ({n}%) setiap {p}.',
    noSaveMsg: 'Pada kadar ini, kereta petrol lebih murah kira-kira RM {a} setiap {p}.',
    wordMonth: 'bulan', wordYear: 'tahun',
    breakdown: 'Pecahan Kos EV', charging: 'Pengecasan', maint: 'Penyelenggaraan',
    estimate: 'Anggaran berdasarkan kadar contoh.',
    arTitle: 'Cuba di Rumah (AR)', arHint: 'Halakan kamera ke permukaan rata untuk meletakkan EV 3D.',
    arBtn: 'Lihat di ruang anda', arMissing: 'Model 3D tidak dijumpai. Letakkan fail anda di models/ev.glb',
    quizTitle: 'Masa Kuiz', correct: 'Betul!', wrong: 'Kurang tepat.', seeResult: 'Lihat keputusan',
    quizDone: 'Kuiz Selesai!', youScored: 'Skor anda',
    msgHigh: 'Syabas! Anda kini pakar EV!',
    msgMid: 'Usaha yang baik! Ulang kaji pelajaran dan cuba lagi.',
    msgLow: 'Teruskan belajar! Ulang pelajaran dan cuba lagi.',
    reviewAns: 'Semak Jawapan', backHome: 'Kembali ke Utama',
    yourAnswer: 'Jawapan anda', correctAnswer: 'Jawapan betul',
    profileTitle: 'Profil', progress: 'Kemajuan', bestScore: 'Skor kuiz terbaik',
    myProgress: 'Kemajuan Saya', settings: 'Tetapan', aboutApp: 'Mengenai EVReady',
    help: 'Bantuan & Sokongan', logout: 'Log Keluar',
    lvl1: 'Peneroka Baharu', lvl2: 'Pelajar EV', lvl3: 'Pakar EV',
    aboutMsg: 'EVReady v1.0 · Projek Tahun Akhir', helpMsg: 'Bantuan & Sokongan akan datang.',
    settingsTitle: 'Tetapan', dark: 'Mod Gelap', notif: 'Notifikasi', sound: 'Kesan Bunyi',
    language: 'Bahasa', appVersion: 'Versi Aplikasi', languageTitle: 'Pilih Bahasa',
    logoutTitle: 'Log keluar?', logoutText: 'Nama dan kemajuan anda akan dipadam.',
    cancel: 'Batal', confirmLogout: 'Log Keluar',
    exploreTitle: 'Teroka',
    exEvTitle: 'Teroka EV', exEvSub: 'Ketik bahagian untuk ketahui lebih lanjut',
    exBatTitle: 'Dalam Bateri', exBatSub: 'Lihat pergerakan tenaga',
    exChTitle: 'Cara Pengecasan Berfungsi', exChSub: 'Animasi, langkah demi langkah',
    exTimeTitle: 'Anggaran Masa Mengecas', exTimeSub: 'Pilih pengecas dan lihat ia terisi',
    exFindTitle: 'Cari Pengecas Berdekatan', exFindSub: 'Buka Google Maps',
    dailyTip: 'Tip EV Harian',
    partsHint: 'Ketik titik bercahaya untuk ketahui bahagian itu.', didYouKnow: 'Tahukah anda',
    batCharging: 'Mengecas', batDriving: 'Memandu', batBraking: 'Brek',
    batCharger: 'Pengecas', batMotor: 'Motor',
    stepLabel: 'Langkah', prev: 'Kembali', replay: 'Main semula',
    evModel: 'Model EV', petrolModel: 'Kereta petrol',
    elecRate: 'Kadar elektrik', battSize: 'Saiz bateri',
    fullCharge: 'Cas penuh', rangeLabel: 'Jarak', per100: 'Kos setiap 100 km',
    petrolNote: 'Harga petrol digunakan: RM {p} seliter (contoh).',
    hsHint: 'Ketik titik panas pada kereta, atau pilih di bawah.',
    hsOpenLesson: 'Buka pelajaran', hsOpenCost: 'Lihat perbandingan kos', close: 'Tutup',
    chHome: 'AC Rumah', chPublic: 'AC Awam', chDC: 'DC Pantas',
    startPct: 'Tahap mula', targetPct: 'Tahap sasaran', timeNeeded: 'Anggaran masa',
    startCharge: 'Mula mengecas', chargingNow: 'Mengecas...', replayCharge: 'Cas semula',
    estNote: 'Anggaran sahaja. Pengecasan sebenar menjadi perlahan hampir penuh dan bergantung pada kereta anda.',
    myCert: 'Sijil Saya', getCert: 'Dapatkan Sijil',
    certLocked: 'Selesaikan semua pelajaran dan dapatkan 80% atau lebih dalam kuiz untuk mendapat sijil anda.',
    certKicker: 'Sijil Penyempurnaan', certCertified: 'EVReady Bersijil',
    certThat: 'Ini mengesahkan bahawa', certDone: 'telah menamatkan kursus Asas Pengecasan EV',
    certDate: 'Tarikh', certScore: 'Skor kuiz', certPrint: 'Simpan PDF / Cetak'
  }
};

function t(key) {
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

/* ---------- Lessons (edit the text, add videos, add more here) ---------- */
var lessons = [
  {
    title: 'How Charging Works',
    icon: 'plug',
    duration: 3,
    video: 'videos/lesson1.mp4',
    text: "An EV charges when you plug it into a charger, which sends electricity to the car's battery. The charger and the car communicate to control how much power flows, so the battery is charged safely.",
    takeaways: [
      'Electricity flows from the charger into the car battery.',
      'The car and charger communicate to keep charging safe.',
      'You can charge at home or at public stations.',
      'Charging stops automatically when the battery is full.'
    ]
  },
  {
    title: 'Types of Chargers',
    icon: 'car',
    duration: 3,
    video: 'videos/lesson2.mp4',
    text: "AC chargers are slower and common at homes, offices and car parks. The car's onboard charger converts the power for the battery. DC fast chargers send power straight to the battery, so they are much quicker and are usually found along highways.",
    takeaways: [
      'AC charging is slower and suits everyday use.',
      'DC fast charging is for quick top-ups on trips.',
      "The car's onboard charger limits AC charging speed.",
      "Not every car can use a fast charger's top speed."
    ]
  },
  {
    title: 'Charging Speed & Time',
    icon: 'clock',
    duration: 3,
    video: 'videos/lesson3.mp4',
    text: 'Charging time depends on the battery size, the power of the charger and how full the battery already is. Charging is fastest when the battery is low and slows down as it gets close to full, to protect the battery.',
    takeaways: [
      'A bigger battery takes longer to fill.',
      'A more powerful charger fills the battery faster.',
      'Fast chargers usually slow down after about 80%.',
      'Charging to 80% is often enough for a trip.'
    ]
  },
  {
    title: 'Plugs & Connectors',
    icon: 'learn',
    duration: 3,
    video: 'videos/lesson4.mp4',
    text: 'Different cars use different plugs. Type 2 is a common connector for AC charging, and CCS2 is widely used for DC fast charging in Malaysia. Always check which connector your car supports before you charge.',
    takeaways: [
      'Type 2 is common for AC charging.',
      'CCS2 is common for DC fast charging.',
      'Check the connector your car supports.',
      'Some stations offer more than one plug type.'
    ]
  }
];

/* ---------- Quiz questions (answer = position of the right option, starting at 0) ---------- */
var questions = [
  {
    q: 'Which charger type is commonly used for faster public charging?',
    options: ['Type 1', 'CCS', 'CHAdeMO', 'Type 2'],
    answer: 1,
    why: 'CCS supports faster charging and is widely used in Malaysia.'
  },
  {
    q: 'Where is an AC charger most useful?',
    options: ['Only on long highway trips', 'At home, offices and car parks', 'Only inside shopping malls', 'Only at petrol stations'],
    answer: 1,
    why: 'AC charging is slower, which suits places where the car stays parked for hours.'
  },
  {
    q: 'A fast charger usually slows down once the battery reaches about...',
    options: ['20%', '50%', '80%', '100%'],
    answer: 2,
    why: 'Charging slows near full to protect the battery, so 80% is often enough for a trip.'
  },
  {
    q: 'Which two things mostly decide how long charging takes?',
    options: ['Car colour and brand', 'Tyre type and car length', 'Battery size and charger power', 'Weather and time of day'],
    answer: 2,
    why: 'A bigger battery takes longer, and a more powerful charger fills it faster.'
  },
  {
    q: 'What is a benefit of charging an EV at home?',
    options: ['It is always faster than a fast charger', 'It needs no connector', 'It is always free', 'It is convenient, for example overnight'],
    answer: 3,
    why: 'You can plug in when you park and have a full battery in the morning.'
  }
];

/* ---------- Images: show a picture if the file exists, otherwise keep the icon ---------- */
function setupArt(root) {
  (root || document).querySelectorAll('.art img').forEach(function (img) {
    var box = img.parentNode;
    function ok() { box.classList.add('has-img'); }
    function fail() { img.remove(); }
    if (img.complete) {
      if (img.naturalWidth > 0) ok(); else fail();
    } else {
      img.addEventListener('load', ok);
      img.addEventListener('error', fail);
    }
  });
}

/* ---------- Moving between screens ---------- */
var NAV_SCREENS = ['home', 'lessons', 'cost', 'profile'];
var current = 'splash';
var stack = [];

var screenHooks = {
  home: function () { renderHome(); },
  lessons: function () { renderLessons(); },
  cost: function () { updateCost(); },
  profile: function () { renderProfile(); },
  settings: function () { syncSettings(); },
  language: function () { syncSettings(); },
  review: function () { renderReview(); },
  explore: function () { selectPart(currentPart); },
  battery: function () { setBatMode(batMode); startBat(); },
  charging: function () { setStep(0, true); },
  estimator: function () { $('estBatt').value = $('battRange').value; updateEst(); },
  certificate: function () { renderCert(); }
};

function updateNav(id) {
  var nav = $('bottomNav');
  nav.classList.toggle('show', NAV_SCREENS.indexOf(id) !== -1);
  nav.querySelectorAll('button').forEach(function (b) {
    b.classList.toggle('active', b.dataset.target === id);
  });
}

function go(id, opts) {
  opts = opts || {};
  if (id === current) return;
  var dir = opts.dir || 'forward';

  if (current === 'lessonDetail') $('lessonVideo').pause();
  if (current === 'battery') stopBat();
  if (current === 'estimator') stopEst();

  if (opts.root) {
    stack = [];
  } else if (dir === 'forward') {
    stack.push(current);
  }

  var from = $(current);
  var to = $(id);
  from.classList.remove('active');
  to.classList.remove('enter-forward', 'enter-back', 'enter-fade');
  void to.offsetWidth;
  to.classList.add('active', 'enter-' + dir);
  to.scrollTop = 0;
  current = id;
  updateNav(id);

  if (screenHooks[id]) screenHooks[id]();
}

function goBack() {
  var prev = stack.pop() || 'home';
  go(prev, { dir: 'back' });
}

/* ---------- Small helpers ---------- */
var toastTimer;
function toast(message) {
  var el = $('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    el.classList.remove('show');
  }, 2300);
}

function completedLessons() {
  return store.get('completed', []);
}

function nextLessonIndex() {
  var done = completedLessons();
  for (var i = 0; i < lessons.length; i++) {
    if (done.indexOf(i) === -1) return i;
  }
  return 0;
}

/* ---------- Splash ---------- */
setTimeout(function () {
  if (store.get('name', '')) {
    go('home', { root: true, dir: 'fade' });
  } else {
    go('onboarding', { root: true, dir: 'fade' });
  }
}, 2600);

/* ---------- Onboarding ---------- */
var currentSlide = 0;
var slides = document.querySelectorAll('.slide');
var dots = document.querySelectorAll('.dot');
var nextBtn = $('nextBtn');
var skipBtn = $('skipBtn');
var nameInput = $('nameInput');
var nameError = $('nameError');

function updateSlide() {
  var isLast = currentSlide === slides.length - 1;
  slides.forEach(function (s, i) {
    s.classList.toggle('active', i === currentSlide);
  });
  dots.forEach(function (d, i) {
    d.classList.toggle('active', i === currentSlide);
  });
  $('nextLabel').textContent = t(isLast ? 'start' : 'next');
  skipBtn.style.visibility = isLast ? 'hidden' : 'visible';
}

skipBtn.addEventListener('click', function () {
  currentSlide = slides.length - 1;
  updateSlide();
});

nameInput.addEventListener('input', function () {
  nameError.textContent = '';
});

nameInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') nextBtn.click();
});

nextBtn.addEventListener('click', function () {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    updateSlide();
    return;
  }
  var name = nameInput.value.trim();
  if (name === '') {
    nameError.textContent = t('nameErr');
    return;
  }
  store.set('name', name);
  go('home', { root: true, dir: 'fade' });
});

/* ---------- Home ---------- */
function setGreeting() {
  var h = new Date().getHours();
  var part = t(h < 12 ? 'gMorn' : (h < 18 ? 'gAft' : 'gEve'));
  var name = store.get('name', '');
  $('greeting').textContent = part + (name ? ', ' + name : '') + '!';
}

function renderHome() {
  setGreeting();
  var done = completedLessons();
  var allDone = done.length >= lessons.length;
  var l = lessons[nextLessonIndex()];
  $('continueTitle').textContent = l.title;
  $('continueMeta').textContent = allDone
    ? t('allDone')
    : t('resume') + ' · ' + l.duration + ' ' + t('min');
  $('tipText').textContent = todaysTip();
}

// A different tip each day (it repeats after the list runs out)
var TIPS = [
  'Charging to about 80% is usually enough for daily driving. It is quicker and gentler on the battery.',
  'Smooth acceleration and gentle braking help you get more range.',
  'Regenerative braking sends energy back to the battery when you slow down.',
  'Keep your tyres at the recommended pressure. It helps your range.',
  'Plan long trips by checking the chargers along your route first.',
  'Charging at home is usually the most convenient way to charge, for example overnight.',
  'AC charging is slower but gentle on the battery. DC fast charging is best for trips.',
  'Try not to leave your EV at 0% or 100% for long periods.',
  'Fast chargers slow down near full, so unplugging at about 80% on a trip can save time.',
  'Using the air-conditioner uses energy too. A comfortable temperature, not too cold, helps your range.',
  'Check that your car\'s connector (Type 2 or CCS2) matches the charger before you arrive.',
  'Take off roof racks and extra weight to improve your range.',
  'Very high speeds use much more energy than steady, moderate speeds.',
  'Park in the shade when you can. A cooler car needs less air-conditioning.'
];

function todaysTip() {
  var d = new Date();
  var day = Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86400000);
  return TIPS[day % TIPS.length];
}

/* ---------- Lessons list ---------- */
function renderLessons() {
  var list = $('lessonList');
  list.innerHTML = '';
  var done = completedLessons();

  lessons.forEach(function (lesson, i) {
    var isDone = done.indexOf(i) !== -1;
    var card = document.createElement('button');
    card.className = 'lesson-card';
    card.innerHTML =
      '<div class="thumb art"><svg class="icon fallback"><use href="#i-' + lesson.icon + '"/></svg>' +
      '<img src="images/lesson' + (i + 1) + '.png" alt=""></div>' +
      '<div class="lesson-info"><small>' + (i + 1) + '</small><strong></strong><span></span></div>' +
      '<div class="status' + (isDone ? ' done' : '') + '"><svg class="icon' + (isDone ? '' : ' fill') +
      '"><use href="#i-' + (isDone ? 'check' : 'play') + '"/></svg></div>';
    card.querySelector('strong').textContent = lesson.title;
    card.querySelector('.lesson-info span').textContent = lesson.duration + ' ' + t('min');
    card.addEventListener('click', function () {
      openLesson(i);
    });
    list.appendChild(card);
    setupArt(card);
  });

  var pct = Math.round((done.length / lessons.length) * 100);
  $('unlockText').textContent = done.length >= lessons.length ? t('quizUnlocked') : t('unlockQuiz');
  $('unlockBar').style.width = pct + '%';
}

/* ---------- Lesson detail ---------- */
var lessonIndex = 0;
var video = $('lessonVideo');
var videoMissing = $('videoMissing');

video.addEventListener('error', function () {
  video.classList.add('hidden');
  videoMissing.classList.remove('hidden');
});

function showLesson(i) {
  lessonIndex = i;
  var l = lessons[i];
  $('lessonCount').textContent = (i + 1) + '/' + lessons.length;
  $('lessonTitle').textContent = l.title;
  $('lessonText').textContent = l.text;

  var list = $('tabTake');
  list.innerHTML = '';
  l.takeaways.forEach(function (item) {
    var li = document.createElement('li');
    li.innerHTML = '<svg class="icon"><use href="#i-check"/></svg><span></span>';
    li.querySelector('span').textContent = item;
    list.appendChild(li);
  });

  switchTab('about');

  $('videoMissingText').textContent = t('videoSoon');
  video.classList.remove('hidden');
  videoMissing.classList.add('hidden');
  video.src = l.video;
}

function openLesson(i) {
  showLesson(i);
  go('lessonDetail');
}

function switchTab(name) {
  document.querySelectorAll('[data-tab]').forEach(function (b) {
    b.classList.toggle('active', b.dataset.tab === name);
  });
  $('tabAbout').classList.toggle('hidden', name !== 'about');
  $('tabTake').classList.toggle('hidden', name !== 'takeaways');
}

document.querySelectorAll('[data-tab]').forEach(function (b) {
  b.addEventListener('click', function () {
    switchTab(b.dataset.tab);
  });
});

$('completeBtn').addEventListener('click', function () {
  var done = completedLessons();
  if (done.indexOf(lessonIndex) === -1) {
    done.push(lessonIndex);
    store.set('completed', done);
  }
  if (lessonIndex < lessons.length - 1) {
    showLesson(lessonIndex + 1);
    var screen = $('lessonDetail');
    screen.classList.remove('enter-forward', 'enter-back', 'enter-fade');
    void screen.offsetWidth;
    screen.classList.add('enter-forward');
    screen.scrollTop = 0;
  } else {
    toast(t('allDoneToast'));
    go('lessons', { root: true, dir: 'back' });
  }
});

/* ---------- Cost comparison + charging cost calculator ---------- */
// SAMPLE figures for learning. Check each maker's official specs before you quote them in your report.
// l100 = litres of petrol per 100 km, kwh100 = kWh of electricity per 100 km, battery = battery size in kWh.
var PETROL_PRICE = 2.05; // RM per litre (sample - change it to the current price)

var PETROL_CARS = [
  { name: 'Perodua Myvi', l100: 5.2 },
  { name: 'Proton Saga', l100: 5.5 },
  { name: 'Honda City', l100: 5.8 },
  { name: 'Toyota Vios', l100: 6.0 },
  { name: 'Proton X50', l100: 7.0 }
];

var EV_CARS = [
  { name: 'BYD Atto 3', kwh100: 15.6, battery: 60 },
  { name: 'Tesla Model 3', kwh100: 14.5, battery: 60 },
  { name: 'Hyundai Ioniq 5', kwh100: 17, battery: 73 },
  { name: 'MG4 Electric', kwh100: 16.5, battery: 64 },
  { name: 'Proton e.MAS 7', kwh100: 16.5, battery: 60 }
];

var period = 'month';

function fillSelect(id, list) {
  var sel = $(id);
  list.forEach(function (car, i) {
    var o = document.createElement('option');
    o.value = i;
    o.textContent = car.name;
    sel.appendChild(o);
  });
}

fillSelect('evSelect', EV_CARS);
fillSelect('petrolSelect', PETROL_CARS);
$('battRange').value = EV_CARS[0].battery;

function fmt(n, decimals) {
  return n.toLocaleString('en-MY', {
    minimumFractionDigits: decimals || 0,
    maximumFractionDigits: decimals || 0
  });
}

function money(n, decimals) {
  return 'RM ' + fmt(n, decimals);
}

function updateCost() {
  var ev = EV_CARS[Number($('evSelect').value)] || EV_CARS[0];
  var pc = PETROL_CARS[Number($('petrolSelect').value)] || PETROL_CARS[0];
  var km = Number($('kmRange').value);
  var rate = Number($('rateRange').value);
  var batt = Number($('battRange').value);
  var months = period === 'month' ? 1 : 12;
  var unit = t(period === 'month' ? 'perMonth' : 'perYear');

  var evPerKm = (ev.kwh100 / 100) * rate;
  var petrolPerKm = (pc.l100 / 100) * PETROL_PRICE;
  var evTotal = Math.round(km * evPerKm * months);
  var petrolTotal = Math.round(km * petrolPerKm * months);

  $('kmValue').textContent = fmt(km) + ' km';
  $('rateValue').textContent = 'RM ' + rate.toFixed(2) + ' / kWh';
  $('battValue').textContent = fmt(batt) + ' kWh';

  $('evNameLbl').textContent = ev.name;
  $('petrolNameLbl').textContent = pc.name;
  $('evCost').innerHTML = money(evTotal) + ' <small>' + unit + '</small>';
  $('petrolCost').innerHTML = money(petrolTotal) + ' <small>' + unit + '</small>';

  var saved = petrolTotal - evTotal;
  var pct = petrolTotal > 0 ? Math.round((saved / petrolTotal) * 100) : 0;
  $('saveMsg').textContent = t(saved >= 0 ? 'saveMsg' : 'noSaveMsg')
    .replace('{a}', fmt(Math.abs(saved)))
    .replace('{n}', Math.abs(pct))
    .replace('{p}', t(period === 'month' ? 'wordMonth' : 'wordYear'));

  $('fullCost').textContent = money(batt * rate, 2);
  $('rangeKm').textContent = fmt(Math.round((batt / ev.kwh100) * 100)) + ' km';

  var ev100 = evPerKm * 100;
  var petrol100 = petrolPerKm * 100;
  var top = Math.max(ev100, petrol100, 0.01);
  $('barEvName').textContent = ev.name;
  $('barPetrolName').textContent = pc.name;
  $('barEvVal').textContent = money(ev100, 2);
  $('barPetrolVal').textContent = money(petrol100, 2);
  $('barEv').style.width = (ev100 / top) * 100 + '%';
  $('barPetrol').style.width = (petrol100 / top) * 100 + '%';

  $('rateNote').textContent = t('petrolNote').replace('{p}', PETROL_PRICE.toFixed(2));
}

['kmRange', 'rateRange', 'battRange'].forEach(function (id) {
  $(id).addEventListener('input', updateCost);
});

$('evSelect').addEventListener('change', function () {
  $('battRange').value = EV_CARS[Number($('evSelect').value)].battery;
  updateCost();
});

$('petrolSelect').addEventListener('change', updateCost);

document.querySelectorAll('[data-period]').forEach(function (b) {
  b.addEventListener('click', function () {
    period = b.dataset.period;
    document.querySelectorAll('[data-period]').forEach(function (x) {
      x.classList.toggle('active', x === b);
    });
    updateCost();
  });
});

/* ---------- AR ---------- */
var arViewer = $('arViewer');
arViewer.addEventListener('error', function () {
  $('arMissing').classList.remove('hidden');
});
arViewer.addEventListener('load', function () {
  $('arMissing').classList.add('hidden');
});

/* ---------- Quiz ---------- */
var CHECK = '<svg class="icon"><use href="#i-check"/></svg>';
var qIndex = 0;
var answers = [];

function openQuiz() {
  if (QUIZ_LOCK && completedLessons().length < lessons.length) {
    toast(t('quizLocked'));
    return;
  }
  qIndex = 0;
  answers = [];
  renderQuestion();
  go('quiz');
}

function renderQuestion() {
  var q = questions[qIndex];
  $('quizCount').textContent = (qIndex + 1) + '/' + questions.length;
  $('quizBar').style.width = ((qIndex + 1) / questions.length) * 100 + '%';
  $('quizQuestion').textContent = q.q;

  var box = $('quizOptions');
  box.innerHTML = '';
  q.options.forEach(function (text, i) {
    var b = document.createElement('button');
    b.className = 'opt';
    b.innerHTML = '<span></span>';
    b.firstChild.textContent = text;
    b.addEventListener('click', function () {
      chooseOption(i);
    });
    box.appendChild(b);
  });

  $('quizFeedback').classList.add('hidden');
  $('quizNext').disabled = true;
  $('quizNextLabel').textContent = t(qIndex === questions.length - 1 ? 'seeResult' : 'next');
}

function chooseOption(i) {
  if (answers[qIndex] !== undefined) return;
  var q = questions[qIndex];
  answers[qIndex] = i;

  var opts = $('quizOptions').children;
  for (var k = 0; k < opts.length; k++) {
    opts[k].disabled = true;
    if (k === q.answer) {
      opts[k].classList.add('correct');
      opts[k].insertAdjacentHTML('beforeend', CHECK);
    } else if (k === i) {
      opts[k].classList.add('wrong');
    }
  }

  var good = i === q.answer;
  var fb = $('quizFeedback');
  fb.className = 'feedback ' + (good ? 'good' : 'bad');
  fb.innerHTML = '<strong></strong><span></span>';
  fb.querySelector('strong').textContent = t(good ? 'correct' : 'wrong');
  fb.querySelector('span').textContent = q.why;

  $('quizNext').disabled = false;
}

$('quizNext').addEventListener('click', function () {
  if (answers[qIndex] === undefined) return;
  if (qIndex < questions.length - 1) {
    qIndex++;
    renderQuestion();
    return;
  }
  finishQuiz();
});

function finishQuiz() {
  var score = 0;
  questions.forEach(function (q, i) {
    if (answers[i] === q.answer) score++;
  });
  if (score > store.get('bestScore', 0)) store.set('bestScore', score);

  var ratio = score / questions.length;
  $('scoreText').textContent = score + ' / ' + questions.length;
  $('scoreMsg').textContent = t(ratio >= 0.8 ? 'msgHigh' : (ratio >= 0.5 ? 'msgMid' : 'msgLow'));
  $('certBtn').classList.toggle('hidden', !isCertified());
  go('result');
}

function renderReview() {
  var box = $('reviewList');
  box.innerHTML = '';
  questions.forEach(function (q, i) {
    var right = answers[i] === q.answer;
    var item = document.createElement('div');
    item.className = 'review-item ' + (right ? 'ok' : 'no');
    item.innerHTML = '<small></small><strong></strong><p class="yours"></p><p class="right"></p>';
    item.querySelector('small').textContent = (i + 1) + '/' + questions.length;
    item.querySelector('strong').textContent = q.q;
    var yours = item.querySelector('.yours');
    if (right) {
      yours.remove();
    } else {
      yours.textContent = t('yourAnswer') + ': ' + q.options[answers[i]];
    }
    item.querySelector('.right').textContent = t('correctAnswer') + ': ' + q.options[q.answer];
    box.appendChild(item);
  });
}

/* ---------- Profile ---------- */
function renderProfile() {
  var pct = Math.round((completedLessons().length / lessons.length) * 100);
  $('profName').textContent = store.get('name', '');
  $('profLevel').textContent = t(pct < 25 ? 'lvl1' : (pct < 75 ? 'lvl2' : 'lvl3'));
  $('profPct').textContent = pct + '%';
  $('profBar').style.width = pct + '%';
  $('profBest').textContent = t('bestScore') + ': ' + store.get('bestScore', 0) + '/' + questions.length;
}

/* ---------- Settings ---------- */
function applyTheme() {
  document.body.classList.toggle('dark', !!settings.dark);
}

function syncSettings() {
  $('darkToggle').checked = !!settings.dark;
  $('notifToggle').checked = !!settings.notif;
  $('soundToggle').checked = !!settings.sound;
  $('langName').textContent = lang === 'ms' ? 'Bahasa Melayu' : 'English';
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.classList.toggle('selected', b.dataset.lang === lang);
  });
}

function saveSettings() {
  settings = {
    dark: $('darkToggle').checked,
    notif: $('notifToggle').checked,
    sound: $('soundToggle').checked
  };
  store.set('settings', settings);
  applyTheme();
}

['darkToggle', 'notifToggle', 'soundToggle'].forEach(function (id) {
  $(id).addEventListener('change', saveSettings);
});

/* ---------- Language ---------- */
function applyLang() {
  document.documentElement.lang = lang === 'ms' ? 'ms' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
    el.placeholder = t(el.dataset.i18nPh);
  });
  updateSlide();
  renderHome();
  renderLessons();
  updateCost();
  renderProfile();
  syncSettings();
  $('videoMissingText').textContent = t('videoSoon');
  $('quizNextLabel').textContent = t('next');
  setBatMode(batMode);
  renderStep();
  selectPart(currentPart);
  updateEst();
  renderCert();
}

document.querySelectorAll('[data-lang]').forEach(function (b) {
  b.addEventListener('click', function () {
    lang = b.dataset.lang;
    store.set('lang', lang);
    applyLang();
  });
});

/* ---------- Explore the EV (tap the parts) ---------- */
var parts = {
  battery: {
    name: 'Battery pack',
    text: 'Stores the electrical energy that powers the car. It is made of many small cells and usually sits under the floor, which keeps the car stable.',
    fact: 'Battery size is measured in kWh. A bigger number usually means more range.'
  },
  motor: {
    name: 'Electric motor',
    text: 'Turns electrical energy into motion that drives the wheels. It pulls strongly from a standstill and runs very quietly.',
    fact: 'When you slow down, the motor can work in reverse and send some energy back to the battery.'
  },
  inverter: {
    name: 'Inverter',
    text: "Changes the battery's DC power into AC power for the motor, and controls how fast the motor spins when you press the pedal.",
    fact: 'It is the part that turns your pedal pressure into motor speed.'
  },
  charger: {
    name: 'Onboard charger',
    text: 'Converts AC power from a home or public AC charger into DC power so the battery can store it.',
    fact: 'Its power rating limits how fast the car can charge from AC. DC fast chargers skip this part.'
  },
  port: {
    name: 'Charging port',
    text: 'The socket where you plug in the charging cable. Cars in Malaysia commonly use Type 2 for AC charging and CCS2 for DC fast charging.',
    fact: 'The car and charger communicate through the port to agree on a safe charging speed.'
  }
};
var currentPart = 'battery';

function restart(el) {
  el.classList.remove('swap');
  void el.offsetWidth;
  el.classList.add('swap');
}

function selectPart(key) {
  currentPart = key;
  var p = parts[key];
  $('partName').textContent = p.name;
  $('partText').textContent = p.text;
  $('partFact').textContent = p.fact;
  document.querySelectorAll('[data-part]').forEach(function (b) {
    b.classList.toggle('active', b.dataset.part === key);
  });
  document.querySelectorAll('[data-shape]').forEach(function (shape) {
    shape.classList.toggle('active', shape.dataset.shape === key);
  });
  restart($('partCard'));
}

document.querySelectorAll('[data-part]').forEach(function (b) {
  b.addEventListener('click', function () {
    selectPart(b.dataset.part);
  });
});

/* ---------- Inside the battery (motion graphic) ---------- */
var batMode = 'charge';
var batLevel = 45;
var batTimer = null;

var batInfo = {
  charge: { title: 'batCharging', text: 'Electricity from the charger pushes energy into the battery cells, where it is stored.' },
  drive: { title: 'batDriving', text: 'Stored energy flows out of the battery to the motor, which turns it into movement.' },
  brake: { title: 'batBraking', text: 'When you slow down, the motor works like a generator and sends some energy back into the battery.' }
};

function drawBat() {
  var h = (84 * batLevel) / 100;
  var fill = $('batFill');
  fill.setAttribute('y', 142 - h);
  fill.setAttribute('height', h);
  $('batPct').textContent = Math.round(batLevel) + '%';
}

function setBatMode(mode) {
  batMode = mode;
  $('batSvg').setAttribute('class', 'mode-' + mode);
  document.querySelectorAll('[data-bat]').forEach(function (b) {
    b.classList.toggle('active', b.dataset.bat === mode);
  });
  $('batTitle').textContent = t(batInfo[mode].title);
  $('batText').textContent = batInfo[mode].text;
  restart($('batCard'));
  drawBat();
}

function startBat() {
  stopBat();
  batTimer = setInterval(function () {
    if (batMode === 'charge') {
      batLevel += 0.8;
      if (batLevel >= 100) batLevel = 20;
    } else if (batMode === 'drive') {
      batLevel -= 0.5;
      if (batLevel <= 8) batLevel = 90;
    } else {
      batLevel += 0.2;
      if (batLevel >= 100) batLevel = 55;
    }
    drawBat();
  }, 80);
}

function stopBat() {
  clearInterval(batTimer);
  batTimer = null;
}

document.querySelectorAll('[data-bat]').forEach(function (b) {
  b.addEventListener('click', function () {
    setBatMode(b.dataset.bat);
  });
});

/* ---------- How charging works (animated steps) ---------- */
var steps = [
  { title: 'Park and plug in', text: "Park next to the charger and plug the cable into your car's charging port." },
  { title: 'Car and charger connect', text: 'They exchange information, such as the battery level and the most power the car can accept.' },
  { title: 'Safety check', text: 'The charger checks that the connection is safe before any power flows.' },
  { title: 'Power flows', text: 'Electricity flows into the battery, and the battery level rises.' },
  { title: 'Charging completes', text: 'Charging slows and stops when the battery is full or reaches the limit you set. Unplug and you are ready to drive.' }
];
var stepIdx = 0;

steps.forEach(function () {
  $('stepDots').appendChild(document.createElement('span'));
});

function renderStep() {
  var s = steps[stepIdx];
  $('stepNum').textContent = t('stepLabel') + ' ' + (stepIdx + 1) + ' / ' + steps.length;
  $('stepTitle').textContent = s.title;
  $('stepText').textContent = s.text;
  $('stepDots').querySelectorAll('span').forEach(function (d, i) {
    d.classList.toggle('active', i === stepIdx);
    d.classList.toggle('done', i < stepIdx);
  });
  $('stepPrev').textContent = t('prev');
  $('stepPrev').disabled = stepIdx === 0;
  $('stepNextLabel').textContent = t(stepIdx === steps.length - 1 ? 'replay' : 'next');
}

function setStep(n, replayFromStart) {
  stepIdx = n;
  var svg = $('chargeSvg');
  if (replayFromStart) {
    svg.setAttribute('class', 'step-0');
    void svg.getBoundingClientRect();
  }
  svg.setAttribute('class', 'step-' + (n + 1));
  renderStep();
  restart($('stepCard'));
}

$('stepPrev').addEventListener('click', function () {
  if (stepIdx > 0) setStep(stepIdx - 1);
});

$('stepNext').addEventListener('click', function () {
  if (stepIdx < steps.length - 1) setStep(stepIdx + 1);
  else setStep(0, true);
});

/* ---------- Charging time estimator ---------- */
var estRaf = null;

function chargerPower() {
  return Number(document.querySelector('[data-charger].active').dataset.charger);
}

function fmtTime(hours) {
  var mins = Math.max(0, Math.round(hours * 60));
  var h = Math.floor(mins / 60);
  var m = mins % 60;
  return h > 0 ? h + ' h ' + m + ' ' + t('min') : m + ' ' + t('min');
}

function setEstFill(v) {
  $('estFill').style.width = v + '%';
  $('estPct').textContent = Math.round(v) + '%';
}

function updateEst() {
  stopEst();
  var batt = Number($('estBatt').value);
  var start = Number($('estStart').value);
  var target = Number($('estTarget').value);
  var power = chargerPower();
  var kwh = (batt * (target - start)) / 100;
  var hours = kwh / (power * 0.9); // 0.9 = a rough allowance for charging losses

  $('estBattValue').textContent = fmt(batt) + ' kWh';
  $('estStartValue').textContent = start + '%';
  $('estTargetValue').textContent = target + '%';
  $('estTime').textContent = fmtTime(hours);
  $('estMeta').textContent = power + ' kW · ' + fmt(kwh, 1) + ' kWh';
  setEstFill(start);
}

function stopEst() {
  if (estRaf) cancelAnimationFrame(estRaf);
  estRaf = null;
  $('estGo').disabled = false;
  $('estGoLabel').textContent = t('startCharge');
}

function runEst() {
  stopEst();
  var start = Number($('estStart').value);
  var target = Number($('estTarget').value);
  var t0 = performance.now();
  var duration = 4000;
  $('estGo').disabled = true;
  $('estGoLabel').textContent = t('chargingNow');

  function frame(now) {
    var k = Math.min(1, (now - t0) / duration);
    setEstFill(start + (target - start) * k);
    if (k < 1) {
      estRaf = requestAnimationFrame(frame);
    } else {
      estRaf = null;
      $('estGo').disabled = false;
      $('estGoLabel').textContent = t('replayCharge');
    }
  }
  estRaf = requestAnimationFrame(frame);
}

document.querySelectorAll('[data-charger]').forEach(function (b) {
  b.addEventListener('click', function () {
    document.querySelectorAll('[data-charger]').forEach(function (x) {
      x.classList.toggle('active', x === b);
    });
    updateEst();
  });
});

$('estBatt').addEventListener('input', updateEst);

$('estStart').addEventListener('input', function () {
  if (Number($('estStart').value) >= Number($('estTarget').value)) {
    $('estTarget').value = Math.min(100, Number($('estStart').value) + 5);
  }
  updateEst();
});

$('estTarget').addEventListener('input', function () {
  if (Number($('estTarget').value) <= Number($('estStart').value)) {
    $('estStart').value = Math.max(0, Number($('estTarget').value) - 5);
  }
  updateEst();
});

$('estGo').addEventListener('click', runEst);

/* ---------- AR hotspots linked to lessons ---------- */
// Set to true while you place hotspots: tap the 3D car and the position is shown
// (and printed in the browser console) so you can copy it into "position" below.
var HOTSPOT_HELPER = false;

// position / normal are in metres on YOUR 3D model. Use the helper above to get the right numbers.
// lesson = number in the lessons list (0 is the first lesson). cost: true opens the cost comparison instead.
var AR_HOTSPOTS = [
  {
    id: 'port', label: 'Charging port', position: '0.9 0.55 1.9', normal: '0 0 1', lesson: 3,
    text: 'This is where the charging cable plugs in. Learn which connectors are used in Malaysia.'
  },
  {
    id: 'battery', label: 'Battery', position: '0 0.2 0', normal: '0 -1 0', lesson: 2,
    text: 'The battery stores the energy that powers the car. See how battery size and charger power affect charging time.'
  },
  {
    id: 'charger', label: 'Onboard charger', position: '-0.9 0.7 1.6', normal: '0 1 0', lesson: 1,
    text: 'It converts AC power so the battery can store it. Find out how AC and DC chargers are different.'
  },
  {
    id: 'motor', label: 'Electric motor', position: '0 0.5 -1.9', normal: '0 0 -1', cost: true,
    text: 'The motor turns stored energy into movement very efficiently, which is why an EV often costs less to run per km. Compare the numbers.'
  }
];

var currentHotspot = null;

function openHotspot(id) {
  var h = AR_HOTSPOTS.filter(function (x) { return x.id === id; })[0];
  if (!h) return;
  currentHotspot = h;
  $('hsTitle').textContent = h.label;
  $('hsText').textContent = h.text;
  $('hsOpenLabel').textContent = t(h.cost ? 'hsOpenCost' : 'hsOpenLesson');
  $('hsModal').classList.remove('hidden');
}

function closeHotspot() {
  $('hsModal').classList.add('hidden');
}

AR_HOTSPOTS.forEach(function (h) {
  var dot = document.createElement('button');
  dot.className = 'hs';
  dot.slot = 'hotspot-' + h.id;
  dot.setAttribute('data-position', h.position);
  dot.setAttribute('data-normal', h.normal);
  dot.setAttribute('aria-label', h.label);
  dot.addEventListener('click', function () {
    openHotspot(h.id);
  });
  arViewer.appendChild(dot);

  var chip = document.createElement('button');
  chip.className = 'chip';
  chip.textContent = h.label;
  chip.addEventListener('click', function () {
    openHotspot(h.id);
  });
  $('hsChips').appendChild(chip);
});

$('hsClose').addEventListener('click', closeHotspot);

$('hsModal').addEventListener('click', function (e) {
  if (e.target === $('hsModal')) closeHotspot();
});

$('hsOpen').addEventListener('click', function () {
  var h = currentHotspot;
  closeHotspot();
  if (!h) return;
  if (h.cost) go('cost');
  else openLesson(h.lesson);
});

arViewer.addEventListener('click', function (e) {
  if (!HOTSPOT_HELPER || !arViewer.positionAndNormalFromPoint) return;
  var hit = arViewer.positionAndNormalFromPoint(e.clientX, e.clientY);
  if (!hit) return;
  var pos = hit.position.x.toFixed(2) + ' ' + hit.position.y.toFixed(2) + ' ' + hit.position.z.toFixed(2);
  var nor = hit.normal.x.toFixed(2) + ' ' + hit.normal.y.toFixed(2) + ' ' + hit.normal.z.toFixed(2);
  console.log("position: '" + pos + "', normal: '" + nor + "'");
  toast(pos);
});

/* ---------- Certificate ---------- */
function isCertified() {
  return completedLessons().length >= lessons.length &&
    store.get('bestScore', 0) / questions.length >= 0.8;
}

function renderCert() {
  var when = store.get('certDate', null);
  if (!when && isCertified()) {
    when = new Date().toISOString();
    store.set('certDate', when);
  }
  var date = when ? new Date(when) : new Date();
  $('certName').textContent = store.get('name', '');
  $('certDate').textContent = date.toLocaleDateString(lang === 'ms' ? 'ms-MY' : 'en-MY', {
    day: 'numeric', month: 'long', year: 'numeric'
  });
  $('certScore').textContent = store.get('bestScore', 0) + ' / ' + questions.length;
}

$('certPrint').addEventListener('click', function () {
  window.print();
});

/* ---------- Log out ---------- */
function showModal() {
  $('modal').classList.remove('hidden');
}

function hideModal() {
  $('modal').classList.add('hidden');
}

$('modalCancel').addEventListener('click', hideModal);

$('modal').addEventListener('click', function (e) {
  if (e.target === $('modal')) hideModal();
});

$('modalOk').addEventListener('click', function () {
  store.remove('name');
  store.remove('completed');
  store.remove('bestScore');
  store.remove('certDate');
  hideModal();
  currentSlide = 0;
  nameInput.value = '';
  updateSlide();
  go('onboarding', { root: true, dir: 'fade' });
});

/* ---------- Buttons that do something ---------- */
var actions = {
  quiz: openQuiz,
  continue: function () {
    openLesson(nextLessonIndex());
  },
  logout: showModal,
  certificate: function () {
    if (!isCertified()) {
      toast(t('certLocked'));
      return;
    }
    go('certificate');
  }
};

document.addEventListener('click', function (e) {
  var back = e.target.closest('[data-back]');
  if (back) {
    goBack();
    return;
  }

  var navBtn = e.target.closest('#bottomNav [data-target]');
  if (navBtn) {
    go(navBtn.dataset.target, { root: true, dir: 'fade' });
    return;
  }

  var target = e.target.closest('[data-target]');
  if (target) {
    go(target.dataset.target, target.hasAttribute('data-root') ? { root: true, dir: 'back' } : {});
    return;
  }

  var action = e.target.closest('[data-action]');
  if (action && actions[action.dataset.action]) {
    actions[action.dataset.action]();
    return;
  }

  var message = e.target.closest('[data-toast]');
  if (message) {
    toast(t(message.dataset.toast));
  }
});

/* ---------- Tap ripple ---------- */
document.addEventListener('pointerdown', function (e) {
  var el = e.target.closest('.primary, .btn-soft, .btn-outline, .ghost, .tile, .card, .opt, .lesson-card, .row, .seg, .explore-card, .chip');
  if (!el || el.disabled) return;
  var rect = el.getBoundingClientRect();
  var size = Math.max(rect.width, rect.height);
  var r = document.createElement('span');
  r.className = 'ripple';
  r.style.width = r.style.height = size + 'px';
  r.style.left = e.clientX - rect.left - size / 2 + 'px';
  r.style.top = e.clientY - rect.top - size / 2 + 'px';
  el.appendChild(r);
  setTimeout(function () {
    r.remove();
  }, 600);
});

/* ---------- Tap sound (Settings > Sound Effects) ---------- */
var audioCtx;
function tick() {
  if (!settings.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    var now = audioCtx.currentTime;
    osc.type = 'sine';
    osc.frequency.value = 660;
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  } catch (e) {}
}

document.addEventListener('click', function (e) {
  if (e.target.closest('button, .card')) tick();
});

/* ---------- Start ---------- */
applyTheme();
setupArt();
applyLang();