// Top-level configuration constants
const TARGET_SITE_URL = 'https://wejagtech.com'; // Replace with live site URL
const DESKTOP_BG = './assets/launch-bg.webp';
const MOBILE_BG = './assets/launch-bg-mobile.webp';

(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------------------
  // 1. Apply Responsive Dual-Image Sources & Align Countdown Over 12:00 AM
  // ---------------------------------------------------------------------------
  const desktopSource = document.getElementById('bg-source-desktop');
  const mobileImg = document.getElementById('bg-img-mobile');
  const countdownWrapper = document.getElementById('countdown-wrapper');

  if (desktopSource) desktopSource.setAttribute('srcset', DESKTOP_BG);
  if (mobileImg) mobileImg.setAttribute('src', MOBILE_BG);

  function positionCountdownOverPoster() {
    if (!countdownWrapper || !mobileImg) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isDesktop = vw >= 768;

    // Use loaded natural dimensions, or standard 16:9 / 9:16 fallbacks
    const natW = mobileImg.naturalWidth || (isDesktop ? 1920 : 1080);
    const natH = mobileImg.naturalHeight || (isDesktop ? 1080 : 1920);

    const scale = Math.max(vw / natW, vh / natH);
    const renderedW = natW * scale;
    const renderedH = natH * scale;
    const offsetX = (vw - renderedW) / 2;
    const offsetY = (vh - renderedH) / 2;

    // Exact center of the 12:00 AM pill in each poster
    const targetYRatio = isDesktop ? 0.525 : 0.48;
    const screenX = offsetX + 0.5 * renderedW;
    const screenY = offsetY + targetYRatio * renderedH;

    // Scale pill proportionally to match the poster's 12:00 AM pill size
    const baseHeight = isDesktop ? 820 : 900;
    const uiScale = Math.max(0.62, Math.min(1.35, renderedH / baseHeight));

    countdownWrapper.style.left = `${screenX}px`;
    countdownWrapper.style.top = `${screenY}px`;
    countdownWrapper.style.transform = `translate(-50%, -50%) scale(${uiScale})`;
  }

  if (mobileImg) {
    mobileImg.addEventListener('load', positionCountdownOverPoster);
  }
  window.addEventListener('resize', positionCountdownOverPoster);
  positionCountdownOverPoster();

  // ---------------------------------------------------------------------------
  // 2. Midnight Countdown (12:00 AM IST) & Locked Launch Button
  // ---------------------------------------------------------------------------
  const year = new Date().getFullYear();
  // Target: Tonight 12:00 AM IST (Dec 25 00:00:00+05:30)
  const launchTargetMs = new Date(`${year}-12-25T00:00:00+05:30`).getTime();

  const countdownDisplay = document.getElementById('countdown-display');
  const launchBtn = document.getElementById('launch-btn');
  const btnSubtitle = launchBtn ? launchBtn.querySelector('.btn-subtitle') : null;
  const btnTitle = launchBtn ? launchBtn.querySelector('.btn-title') : null;

  function updateLaunchState() {
    const diffMs = launchTargetMs - Date.now();
    const isUnlocked = diffMs <= 0;

    if (launchBtn) {
      launchBtn.disabled = !isUnlocked;
      launchBtn.title = isUnlocked
        ? 'Open WeJAG Technologies'
        : 'Available after 12:00 AM IST tonight';
    }

    if (isUnlocked) {
      if (countdownDisplay) {
        countdownDisplay.textContent = 'WE ARE LIVE!';
        countdownDisplay.classList.add('gold-countdown-live');
      }
      if (btnSubtitle) btnSubtitle.textContent = 'JOIN THE LAUNCH';
      if (btnTitle) btnTitle.textContent = 'NOW!';
      return;
    }

    const totalSec = Math.floor(diffMs / 1000);
    const hrs = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');

    if (countdownDisplay) {
      countdownDisplay.textContent = `${hrs}:${mins}:${secs}`;
      countdownDisplay.classList.remove('gold-countdown-live');
    }
    if (btnSubtitle) btnSubtitle.textContent = 'OPENS AT 12:00 AM';
    if (btnTitle) btnTitle.textContent = 'TONIGHT';
  }

  updateLaunchState();
  window.setInterval(updateLaunchState, 1000);

  if (launchBtn) {
    launchBtn.addEventListener('click', function () {
      if (Date.now() < launchTargetMs) return;
      window.open(TARGET_SITE_URL, '_self');
    });
  }

  const reminderLink = document.getElementById('reminder-link');
  if (reminderLink) {
    // Dec 25, 12:00 AM IST (+05:30) = Dec 24, 18:30:00 UTC
    const startUtc = `${year}1224T183000Z`;
    const endUtc = `${year}1224T193000Z`;
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: 'WeJAG Technologies — Christmas Night Launch (12:00 AM IST)',
      dates: `${startUtc}/${endUtc}`,
      details: 'We Launch Our Company on Xmas Night! A New Chapter Begins with WeJAG Technologies.',
      location: TARGET_SITE_URL,
    });
    reminderLink.href = `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  // ---------------------------------------------------------------------------
  // 3. Single Full-Screen Silent Canvas (Sky Crackers + Multi-Depth Snowfall)
  // ---------------------------------------------------------------------------
  const canvas = document.getElementById('fx-canvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const colors = ['#FFD54F', '#FF9800', '#00E5FF', '#FF3D00', '#FFF8E1'];
  const rockets = [];
  const sparks = [];
  let lastLaunchTime = 0;

  const motionScale = prefersReducedMotion ? 0.25 : 1;
  let flakes = createFlakes();
  let tick = 0;

  function createFlakes() {
    const count = Math.min(95, Math.max(50, Math.floor(width / 16)));
    const list = [];
    for (let i = 0; i < count; i++) {
      const isMedium = Math.random() >= 0.6;
      list.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: isMedium ? 1.8 + Math.random() * 1.6 : 0.9 + Math.random() * 1.1,
        speedY: (isMedium ? 0.7 + Math.random() * 0.65 : 0.32 + Math.random() * 0.4) * motionScale,
        driftPhase: Math.random() * Math.PI * 2,
        driftAmp: isMedium ? 0.55 : 0.22,
        driftFreq: 0.008 + Math.random() * 0.012,
        opacity: isMedium ? 0.5 + Math.random() * 0.35 : 0.3 + Math.random() * 0.3,
      });
    }
    return list;
  }

  window.addEventListener('resize', function () {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    flakes = createFlakes();
  });

  function launchRocket(forceFlank) {
    const flank = forceFlank || (Math.random() < 0.5 ? 'left' : 'right');
    // Upper-left and upper-right night sky framing the headline
    const startX =
      flank === 'left'
        ? width * (0.06 + Math.random() * 0.16)
        : width * (0.78 + Math.random() * 0.16);
    const startY = height * 0.54;
    const targetY = height * (0.08 + Math.random() * 0.18);
    const travelY = startY - targetY;
    const speedY = -(Math.sqrt(2 * 0.13 * travelY) + 0.4);

    rockets.push({
      x: startX,
      y: startY,
      vx: (Math.random() - 0.5) * 1.1,
      vy: speedY,
      targetY: targetY,
      color: colors[Math.floor(Math.random() * colors.length)],
      trail: [],
    });
  }

  function explodeRocket(r) {
    const count = 48;
    const secondary = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
      const speed = 1.4 + Math.random() * 4.2;
      sparks.push({
        x: r.x,
        y: r.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.012,
        color: i % 3 === 0 ? secondary : r.color,
        size: 1.5 + Math.random() * 1.9,
        gravity: 0.055,
      });
    }
  }

  if (!prefersReducedMotion) {
    setTimeout(() => launchRocket('left'), 350);
    setTimeout(() => launchRocket('right'), 1050);
  }

  function render(time) {
    ctx.clearRect(0, 0, width, height);
    tick += 1;

    // Update & draw snowfall
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.speedY;
      f.x += Math.sin(tick * f.driftFreq * motionScale + f.driftPhase) * f.driftAmp;

      if (f.y > height + 8) {
        f.y = -8;
        f.x = Math.random() * width;
      }
      if (f.x > width + 8) f.x = -8;
      if (f.x < -8) f.x = width + 8;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
      ctx.fill();
    }

    // Launch & update sky crackers
    if (!prefersReducedMotion && time - lastLaunchTime > 1900) {
      launchRocket();
      lastLaunchTime = time;
    }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 9) r.trail.shift();

      r.x += r.vx;
      r.y += r.vy;
      r.vy += 0.13;

      for (let t = 0; t < r.trail.length; t++) {
        const pt = r.trail[t];
        const progress = (t + 1) / r.trail.length;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.4 * progress, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 213, 79, ${progress * 0.72})`;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = '#FFF8E1';
      ctx.shadowBlur = 10;
      ctx.shadowColor = r.color;
      ctx.fill();
      ctx.shadowBlur = 0;

      if (r.vy >= -0.7 || r.y <= r.targetY) {
        explodeRocket(r);
        rockets.splice(i, 1);
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.vx *= 0.985;
      s.vy *= 0.985;
      s.vy += s.gravity;
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, s.alpha);
      ctx.fillStyle = s.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
})();
