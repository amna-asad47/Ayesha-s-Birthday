/* ══════════════════════════════════════
   AYESHA BIRTHDAY — script.js
══════════════════════════════════════ */

// ─── SCREEN MANAGER ───────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const next = document.getElementById(id);
  next.classList.add('active');

  if (id === 'screen-letter')  startTypewriter();
  if (id === 'screen-wish')    resetWishScreen();
  if (id === 'screen-final')   launchFinalStars();
}

// ─── STARS ────────────────────────────
function buildStars(containerId, count) {
  count = count || 60;
  var c = document.getElementById(containerId);
  if (!c) return;
  // clear existing so re-entry doesn't double them
  c.innerHTML = '';
  for (var i = 0; i < count; i++) {
    var s = document.createElement('div');
    s.className = 'star';
    var size = Math.random() * 2.5 + 0.5;
    s.style.cssText =
      'width:'  + size + 'px;' +
      'height:' + size + 'px;' +
      'left:'   + (Math.random() * 100) + '%;' +
      'top:'    + (Math.random() * 100) + '%;' +
      'animation-duration:' + (Math.random() * 3 + 2) + 's;' +
      'animation-delay:'    + (Math.random() * 4)     + 's;';
    c.appendChild(s);
  }
}

// ─── PETALS ───────────────────────────
function buildPetals(containerId, count) {
  count = count || 18;
  var c = document.getElementById(containerId);
  if (!c) return;
  c.innerHTML = '';
  var emojis = ['🌸', '🌺', '🌹', '✨', '🌷'];
  for (var i = 0; i < count; i++) {
    var p = document.createElement('div');
    p.className = 'petal';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.cssText =
      'left:'              + (Math.random() * 100)       + '%;' +
      'font-size:'         + (Math.random() * 0.8 + 0.7) + 'rem;' +
      'animation-duration:'+ (Math.random() * 6 + 5)     + 's;' +
      'animation-delay:'   + (Math.random() * 6)         + 's;';
    c.appendChild(p);
  }
}

// ─── FAIRY LIGHTS ─────────────────────
function buildFairyLights() {
  var c = document.getElementById('fairy-lights');
  if (!c) return;
  c.innerHTML = '';

  var colors = ['#FF6B6B', '#FFD700', '#7EC8E3', '#B388FF', '#80DEEA', '#F48FB1'];

  // wire
  var wire = document.createElement('div');
  wire.style.cssText = 'position:absolute;top:18px;left:0;right:0;height:2px;background:rgba(255,255,255,.12)';
  c.appendChild(wire);

  // bulbs
  for (var i = 0; i < 22; i++) {
    var b = document.createElement('div');
    b.className = 'bulb';
    b.style.cssText =
      'background:'        + colors[i % colors.length] + ';' +
      'box-shadow:0 0 10px '+ colors[i % colors.length] + ';' +
      'animation-delay:'   + (Math.random() * 2)       + 's;' +
      'animation-duration:'+ (Math.random() + 1)       + 's;';
    c.appendChild(b);
  }
}

// ─── TYPEWRITER ───────────────────────
var letterMsg = 'On ur special day i just want to tell u are more than just a friend--You somehow manage to make every ordinary day feel like an adventure. Every joke u crack, every memory we create, and every moment we spend together reminds me how lucky I am to have u as my best friend. Stay exactly the way u are—funny, crazy, and unforgettable. Wishing u endless happiness, lots of cake, and a year full of amazing memories.No matter where life take us, I hope our friendship always stays this strong Happy Birthday, Ayesha! 🎉❤️ \uD83C\uDF38';

var typewriterTimer = null;

function startTypewriter() {
  // cancel any previous run
  if (typewriterTimer) { clearTimeout(typewriterTimer); typewriterTimer = null; }

  var el  = document.getElementById('letter-text');
  var btn = document.getElementById('letter-btn');

  // hide button until typing is done
  btn.style.display = 'none';
  el.innerHTML = '<span class="cursor"></span>';

  var i = 0;
  var speed = 38;

  function type() {
    if (i < letterMsg.length) {
      el.innerHTML = letterMsg.slice(0, ++i) + '<span class="cursor"></span>';
      typewriterTimer = setTimeout(type, speed);
    } else {
      el.innerHTML = letterMsg + '<span class="cursor"></span>';
      typewriterTimer = setTimeout(function () {
        btn.style.display = 'inline-flex';
      }, 400);
    }
  }
  typewriterTimer = setTimeout(type, 400);
}

// ─── GIFT OPEN ────────────────────────
var giftOpened = false;

function openGift() {
  if (giftOpened) return;
  giftOpened = true;

  document.getElementById('gift-box').classList.add('opened');
  document.getElementById('gift-tap').textContent = '\u2728 Unwrapping\u2026';

  // sparkles burst
  var sp = document.getElementById('gift-sparkles');
  sp.classList.add('show');
  sp.innerHTML = ''; // clear previous sparkles if any

  var sparkEmojis = ['\u2728', '\uD83C\uDF38', '\uD83D\uDC96', '\u2B50', '\uD83C\uDF89', '\uD83D\uDCAB'];
  for (var i = 0; i < 10; i++) {
    var s = document.createElement('span');
    s.className = 'sparkle';
    s.textContent = sparkEmojis[i % sparkEmojis.length];
    var angle = (i / 10) * 360;
    var dist  = 60 + Math.random() * 40;
    var tx = Math.cos(angle * Math.PI / 180) * dist;
    var ty = Math.sin(angle * Math.PI / 180) * dist;
    s.style.cssText =
      'left:50%;top:50%;' +
      'animation-delay:' + (i * 0.06) + 's;' +
      '--tx:' + tx + 'px;' +
      '--ty:' + ty + 'px;';
    sp.appendChild(s);
  }

  setTimeout(function () { showScreen('screen-letter'); }, 1400);
}

// ─── WISH SCREEN — reset on each visit ─
function resetWishScreen() {
  // re-enable blow button
  var btn = document.getElementById('blow-btn');
  btn.textContent = '\uD83D\uDD6F\uFE0F Blow The Candles';
  btn.disabled = false;
  buildCandles();
}

// ─── CANDLES ──────────────────────────
function buildCandles() {
  var c = document.getElementById('candles');
  c.innerHTML = '';
  for (var i = 0; i < 5; i++) {
    var f = document.createElement('div');
    f.className = 'candle-flame';
    f.id = 'flame-' + i;
    f.style.animationDelay = (i * 0.12) + 's';
    c.appendChild(f);
  }
}

function blowCandles() {
  var btn = document.getElementById('blow-btn');
  btn.textContent = '\uD83D\uDCA8 Blowing\u2026';
  btn.disabled = true;

  for (var i = 0; i < 5; i++) {
    (function (idx) {
      setTimeout(function () {
        var f = document.getElementById('flame-' + idx);
        if (f) f.classList.add('out');
      }, idx * 180);
    })(i);
  }

  setTimeout(function () {
    btn.textContent = '\uD83C\uDF89 Wish Made!';
    startConfetti();
  }, 1200);

  setTimeout(function () {
    stopConfetti();
    showScreen('screen-final');
  }, 3800);
}

// ─── CONFETTI ─────────────────────────
var confettiAnim   = null;
var confettiStop   = false;

function startConfetti() {
  var canvas = document.getElementById('confetti-canvas');
  canvas.style.display = 'block';
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  var ctx = canvas.getContext('2d');
  confettiStop = false;

  var pieces = [];
  for (var n = 0; n < 120; n++) {
    pieces.push({
      x:         Math.random() * canvas.width,
      y:         Math.random() * canvas.height - canvas.height,
      r:         Math.random() * 7 + 3,
      d:         Math.random() * 120 + 40,
      color:     'hsl(' + Math.floor(Math.random() * 360) + ',80%,65%)',
      tilt:      Math.random() * 10 - 5,
      tiltAngle: 0,
      tiltSpeed: Math.random() * 0.08 + 0.02
    });
  }

  function draw() {
    if (confettiStop) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var j = 0; j < pieces.length; j++) {
      var p = pieces[j];
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(p.x + p.tilt, p.y, p.r, p.r * 0.4, p.tiltAngle, 0, 2 * Math.PI);
      ctx.fill();
      ctx.restore();
      p.y          += Math.cos(p.d) + 2;
      p.tiltAngle  += p.tiltSpeed;
      p.tilt        = Math.sin(p.tiltAngle) * 12;
      if (p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }
    }
    confettiAnim = requestAnimationFrame(draw);
  }
  draw();
}

function stopConfetti() {
  confettiStop = true;
  if (confettiAnim) { cancelAnimationFrame(confettiAnim); confettiAnim = null; }
  var canvas = document.getElementById('confetti-canvas');
  canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
  canvas.style.display = 'none';
}

// ─── FINAL STARS ──────────────────────
function launchFinalStars() {
  buildStars('final-stars', 100);
}

// ─── INIT ─────────────────────────────
(function init() {
  // stars
  buildStars('loader-stars',  80);
  buildStars('welcome-stars', 60);
  buildStars('gift-stars',    50);
  buildStars('letter-stars',  50);
  buildStars('mem-stars',     60);
  buildStars('wish-stars',    60);

  // petals
  buildPetals('loader-petals');
  buildPetals('welcome-petals');
  buildPetals('gift-petals');
  buildPetals('wish-petals');

  // fairy lights
  buildFairyLights();

  // auto-advance loader → welcome
  setTimeout(function () { showScreen('screen-welcome'); }, 2200);

  // responsive confetti canvas
  window.addEventListener('resize', function () {
    var c = document.getElementById('confetti-canvas');
    c.width  = window.innerWidth;
    c.height = window.innerHeight;
  });
})();