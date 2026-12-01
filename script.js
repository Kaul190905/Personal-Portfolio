/**
 * Sakthi S - Full Stack Developer Portfolio Engine
 * 
 * Features:
 * - High-Performance Canvas Energy VFX (Particles, Circuit Filaments & Interactive Waves)
 * - Pure Web Audio API Synthesizer (Mechanical Dial Clicks & Activation Hums)
 * - Transformation Energy Flash Trigger
 * - Real-time 3D Card Tilt with Holographic Spotlight Glare
 * - Dynamic Role Typing
 * - Interactive Watch Dial Project Showcase
 * - Smooth HUD Navigation & Mobile Drawer
 * - Circular SVG Back-to-Top Progress Indicator
 */

// ============================================================================
// CLASSIC BEN 10 OMNITRIX AUDIO SYNTHESIZER (Multi-Layered Web Audio API)
// ============================================================================
class OmnitrixAudioEngine {
  constructor() {
    this.ctx = null;
    this.noiseBuffer = null;
    this.lastPlayMs = 0;
    this.enabled = localStorage.getItem('omnitrix_audio_enabled') !== 'false';
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && !this.noiseBuffer) {
      const sampleRate = this.ctx.sampleRate;
      const length = Math.floor(sampleRate * 0.5);
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('omnitrix_audio_enabled', this.enabled ? 'true' : 'false');
    if (this.enabled) {
      this.playRecharge();
    }
    return this.enabled;
  }

  // Classic 2005 Ben 10 Omnitrix Bezel Turn / Selector Click (Mechanical Ratchet + Crisp Dual-Tone Watch Chirp)
  playDialClick() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      this.lastPlayMs = performance.now();
      const t = this.ctx.currentTime;

      // 1. Classic mechanical gear-tooth detent snap
      if (this.noiseBuffer) {
        const noise = this.ctx.createBufferSource();
        noise.buffer = this.noiseBuffer;
        const hp = this.ctx.createBiquadFilter();
        hp.type = 'bandpass';
        hp.frequency.setValueAtTime(2600, t);
        hp.frequency.exponentialRampToValueAtTime(1150, t + 0.024);
        hp.Q.setValueAtTime(3.4, t);

        const nGain = this.ctx.createGain();
        nGain.gain.setValueAtTime(0.18, t);
        nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.026);

        noise.connect(hp);
        hp.connect(nGain);
        nGain.connect(this.ctx.destination);
        noise.start(t);
        noise.stop(t + 0.03);
      }

      // 2. Classic Ben 10 OS Omnitrix selector chirp (filtered square-sine + crystal harmonic)
      const sq = this.ctx.createOscillator();
      const sqFilter = this.ctx.createBiquadFilter();
      const sqGain = this.ctx.createGain();

      sq.type = 'square';
      sq.frequency.setValueAtTime(980, t + 0.006);
      sq.frequency.exponentialRampToValueAtTime(1480, t + 0.042);
      sq.frequency.exponentialRampToValueAtTime(1180, t + 0.092);

      sqFilter.type = 'bandpass';
      sqFilter.frequency.setValueAtTime(1650, t);
      sqFilter.Q.setValueAtTime(2.6, t);

      sqGain.gain.setValueAtTime(0.001, t);
      sqGain.gain.linearRampToValueAtTime(0.14, t + 0.015);
      sqGain.gain.exponentialRampToValueAtTime(0.001, t + 0.105);

      sq.connect(sqFilter);
      sqFilter.connect(sqGain);
      sqGain.connect(this.ctx.destination);
      sq.start(t + 0.006);
      sq.stop(t + 0.115);

      // Pure crystal overtone ring
      const chime = this.ctx.createOscillator();
      const cGain = this.ctx.createGain();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(2180, t + 0.01);
      chime.frequency.exponentialRampToValueAtTime(2560, t + 0.055);
      cGain.gain.setValueAtTime(0.001, t + 0.01);
      cGain.gain.linearRampToValueAtTime(0.08, t + 0.02);
      cGain.gain.exponentialRampToValueAtTime(0.001, t + 0.095);

      chime.connect(cGain);
      cGain.connect(this.ctx.destination);
      chime.start(t + 0.01);
      chime.stop(t + 0.105);
    } catch (e) {
      // AudioContext blocked prior to user interaction
    }
  }

  // Classic Omnitrix Core Pop-Up Latch Release Sound
  playPopup() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      this.lastPlayMs = performance.now();
      const t = this.ctx.currentTime;

      // 1. Pneumatic spring-latch release hiss
      if (this.noiseBuffer) {
        const noise = this.ctx.createBufferSource();
        noise.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(3600, t);
        bp.frequency.exponentialRampToValueAtTime(1400, t + 0.12);
        bp.Q.setValueAtTime(2.5, t);

        const nGain = this.ctx.createGain();
        nGain.gain.setValueAtTime(0.2, t);
        nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.13);

        noise.connect(bp);
        bp.connect(nGain);
        nGain.connect(this.ctx.destination);
        noise.start(t);
        noise.stop(t + 0.14);
      }

      // 2. Classic rising dual-harmonic chime
      [520, 780].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = idx === 0 ? 'sawtooth' : 'sine';
        osc.frequency.setValueAtTime(freq, t + 0.015);
        osc.frequency.exponentialRampToValueAtTime(freq * 2, t + 0.22);

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1800, t);
        filter.frequency.exponentialRampToValueAtTime(4200, t + 0.2);

        gain.gain.setValueAtTime(0.001, t + 0.015);
        gain.gain.linearRampToValueAtTime(idx === 0 ? 0.11 : 0.15, t + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t + 0.015);
        osc.stop(t + 0.3);
      });
    } catch (e) {
      // Silently handle audio restriction
    }
  }

  // Classic Omnitrix Slam & Green Transformation Energy Surge
  playActivate() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      this.lastPlayMs = performance.now();
      const t = this.ctx.currentTime;

      // 1. Heavy mechanical watch slam impact + sub drop
      const subOsc = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      subOsc.type = 'triangle';
      subOsc.frequency.setValueAtTime(165, t);
      subOsc.frequency.exponentialRampToValueAtTime(36, t + 0.28);

      subGain.gain.setValueAtTime(0.32, t);
      subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);

      subOsc.connect(subGain);
      subGain.connect(this.ctx.destination);
      subOsc.start(t);
      subOsc.stop(t + 0.34);

      if (this.noiseBuffer) {
        const impactNoise = this.ctx.createBufferSource();
        impactNoise.buffer = this.noiseBuffer;
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(2200, t);
        lp.frequency.exponentialRampToValueAtTime(240, t + 0.16);

        const iGain = this.ctx.createGain();
        iGain.gain.setValueAtTime(0.24, t);
        iGain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);

        impactNoise.connect(lp);
        lp.connect(iGain);
        iGain.connect(this.ctx.destination);
        impactNoise.start(t);
        impactNoise.stop(t + 0.2);
      }

      // 2. Iconic rising green energy transform chord
      const masterFilter = this.ctx.createBiquadFilter();
      masterFilter.type = 'lowpass';
      masterFilter.frequency.setValueAtTime(420, t + 0.02);
      masterFilter.frequency.exponentialRampToValueAtTime(4800, t + 0.42);
      masterFilter.Q.setValueAtTime(4.5, t);
      masterFilter.connect(this.ctx.destination);

      const voices = [
        { start: 220, end: 440, type: 'sawtooth', vol: 0.11 },
        { start: 330, end: 660, type: 'sawtooth', vol: 0.09 },
        { start: 554, end: 1108, type: 'sine', vol: 0.14 }
      ];

      voices.forEach(v => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = v.type;
        osc.frequency.setValueAtTime(v.start, t + 0.02);
        osc.frequency.exponentialRampToValueAtTime(v.end, t + 0.45);

        g.gain.setValueAtTime(0.001, t + 0.02);
        g.gain.linearRampToValueAtTime(v.vol, t + 0.12);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.62);

        osc.connect(g);
        g.connect(masterFilter);
        osc.start(t + 0.02);
        osc.stop(t + 0.65);
      });

      // 3. Crystal energy tail shimmer
      const shimmer = this.ctx.createOscillator();
      const sGain = this.ctx.createGain();
      shimmer.type = 'sine';
      shimmer.frequency.setValueAtTime(1760, t + 0.14);
      shimmer.frequency.exponentialRampToValueAtTime(2217, t + 0.65);
      sGain.gain.setValueAtTime(0.001, t + 0.14);
      sGain.gain.linearRampToValueAtTime(0.08, t + 0.24);
      sGain.gain.exponentialRampToValueAtTime(0.001, t + 0.68);
      shimmer.connect(sGain);
      sGain.connect(this.ctx.destination);
      shimmer.start(t + 0.14);
      shimmer.stop(t + 0.7);
    } catch (e) {
      // Silently handle audio restriction
    }
  }

  // Classic 3-Step Omnitrix Ready / Recharged Chime
  playRecharge() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      this.lastPlayMs = performance.now();
      const t = this.ctx.currentTime;
      const notes = [660, 880, 1320];

      notes.forEach((freq, idx) => {
        const start = t + idx * 0.085;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.14, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.16);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(start);
        osc.stop(start + 0.17);
      });
    } catch (e) {
      // Silently handle audio restriction
    }
  }
}

// ============================================================================
// MATRIX DIGITAL RAIN BACKGROUND ENGINE
// ============================================================================
class MatrixRainEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.fontSize = 15;
    this.columns = 0;
    this.drops = [];
    this.speeds = [];
    this.streamLengths = [];
    this.characters = 'ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}[];:+=*~#$';
    this.mouse = { x: null, y: null, radius: 140 };
    this.ripples = [];
    this.lastTime = 0;
    this.interval = 1000 / 34; // Smooth cinematic 34 FPS Matrix terminal refresh

    if (this.canvas && this.ctx) {
      this.init();
    }
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });

    window.addEventListener('click', (e) => {
      this.addRipple(e.clientX, e.clientY);
    });

    // Fill initial canvas with deep background
    this.ctx.fillStyle = '#050805';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.animate(0);
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.columns = Math.floor(this.canvas.width / this.fontSize);
    this.drops = [];
    this.speeds = [];
    this.streamLengths = [];

    for (let i = 0; i < this.columns; i++) {
      // Stagger drops across and above screen so rainfall flows naturally
      this.drops[i] = Math.floor(Math.random() * -55);
      this.speeds[i] = Math.random() * 0.55 + 0.65;
      this.streamLengths[i] = Math.floor(Math.random() * 18 + 10);
    }
  }

  addRipple(cx, cy) {
    if (this.ripples.length > 6) return;
    this.ripples.push({
      x: cx,
      y: cy,
      radius: 8,
      maxRadius: Math.max(this.canvas.width, this.canvas.height) * 0.45,
      speed: 13,
      alpha: 1.0
    });
  }

  triggerScrollSurge(cx, cy) {
    if (this.ripples.length > 6) return;
    this.ripples.push({
      x: cx,
      y: cy,
      radius: 14,
      maxRadius: Math.max(this.canvas.width, this.canvas.height) * 0.35,
      speed: 16,
      alpha: 0.85
    });
  }

  getRandomChar() {
    return this.characters.charAt(Math.floor(Math.random() * this.characters.length));
  }

  animate(time) {
    requestAnimationFrame((t) => this.animate(t));

    // Throttle frame rate for iconic Matrix phosphor-decay speed
    if (time - this.lastTime < this.interval) return;
    this.lastTime = time;

    // Fading dark veil creates luminous trailing phosphorescence
    this.ctx.fillStyle = 'rgba(5, 8, 5, 0.082)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.font = `${this.fontSize}px 'Fira Code', 'Courier New', monospace`;

    // Process click ripples
    for (let r = this.ripples.length - 1; r >= 0; r--) {
      const rip = this.ripples[r];
      rip.radius += rip.speed;
      rip.alpha *= 0.94;
      if (rip.alpha < 0.03 || rip.radius > rip.maxRadius) {
        this.ripples.splice(r, 1);
      }
    }

    for (let i = 0; i < this.columns; i++) {
      const char = this.getRandomChar();
      const x = i * this.fontSize;
      const y = this.drops[i] * this.fontSize;

      // Mouse proximity interaction: glyphs near cursor energize
      let isNearMouse = false;
      if (this.mouse.x !== null && this.mouse.y !== null) {
        const dx = x - this.mouse.x;
        const dy = y - this.mouse.y;
        if (dx * dx + dy * dy < this.mouse.radius * this.mouse.radius) {
          isNearMouse = true;
        }
      }

      // Ripple proximity: characters light up along shockwave front
      let isNearRipple = false;
      for (const rip of this.ripples) {
        const dx = x - rip.x;
        const dy = y - rip.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (Math.abs(dist - rip.radius) < 28) {
          isNearRipple = true;
          break;
        }
      }

      // Head character / Lead drop is bright white with neon glow
      if (isNearMouse || isNearRipple) {
        this.ctx.fillStyle = '#ffffff';
        this.ctx.shadowBlur = 12;
        this.ctx.shadowColor = '#00ff66';
      } else if (Math.random() > 0.86) {
        // Glowing lead character
        this.ctx.fillStyle = '#eaffea';
        this.ctx.shadowBlur = 9;
        this.ctx.shadowColor = '#39ff14';
      } else {
        // Classic Matrix green trailing code stream
        this.ctx.fillStyle = '#00ff66';
        this.ctx.shadowBlur = 3;
        this.ctx.shadowColor = '#00aa33';
      }

      // Render character glyph
      if (y > 0) {
        this.ctx.fillText(char, x, y);
      }

      this.ctx.shadowBlur = 0;

      // Advance stream downward
      this.drops[i] += this.speeds[i];

      // Reset when column stream scrolls below screen with random delay
      if (this.drops[i] * this.fontSize > this.canvas.height && Math.random() > 0.972) {
        this.drops[i] = Math.floor(Math.random() * -16);
        this.speeds[i] = Math.random() * 0.55 + 0.65;
      }
    }
  }
}

// ============================================================================
// PORTFOLIO APPLICATION CONTROLLER
// ============================================================================
class OmnitrixPortfolio {
  constructor() {
    this.audio = new OmnitrixAudioEngine();
    this.vfx = null;
    this.init();
  }

  init() {
    this.setupPageLoader();
    this.setupAudioControls();
    this.setupVFX();
    this.setupTypingEffect();
    this.setup3DTilt();
    this.setupSkillsShowcase();
    this.setupOmnitrixProjectShowcase();
    this.setupNavigation();
    this.setupScrollProgress();
    this.setupScrollAnimations();
    this.setupStatsCounter();
    this.setupContactForm();
    this.setupResumeFallback();
  }

  // --- Page Loader ---
  setupPageLoader() {
    const loader = document.getElementById('pageLoader');
    if (!loader) return;

    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('fade-out');
        setTimeout(() => {
          loader.style.display = 'none';
        }, 600);
      }, 500);
    });

    if (document.readyState === 'complete') {
      setTimeout(() => {
        loader.classList.add('fade-out');
        setTimeout(() => {
          loader.style.display = 'none';
        }, 600);
      }, 500);
    }
  }

  // --- Audio Control & Toggle ---
  setupAudioControls() {
    const audioBtn = document.getElementById('audioToggle');
    const dockAudioBtn = document.getElementById('dockAudioBtn');

    const updateAudioIcon = () => {
      if (audioBtn) {
        const icon = audioBtn.querySelector('i');
        if (icon) {
          icon.className = this.audio.enabled ? 'fas fa-volume-high' : 'fas fa-volume-xmark';
        }
        audioBtn.title = this.audio.enabled ? 'Mute Sound FX' : 'Enable Sound FX';
      }
      if (dockAudioBtn) {
        const span = dockAudioBtn.querySelector('span');
        const icon = dockAudioBtn.querySelector('i');
        if (span) span.textContent = this.audio.enabled ? 'Audio: ON' : 'Audio: OFF';
        if (icon) icon.className = this.audio.enabled ? 'fas fa-volume-high' : 'fas fa-volume-xmark';
      }
    };

    updateAudioIcon();

    const handleToggle = () => {
      this.audio.toggle();
      updateAudioIcon();
    };

    if (audioBtn) audioBtn.addEventListener('click', handleToggle);
    if (dockAudioBtn) dockAudioBtn.addEventListener('click', handleToggle);

    // Unlock Web Audio cleanly on first user gesture
    const unlockAudio = () => {
      if (this.audio.enabled) this.audio.init();
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });

    // Attach click audio triggers to interactive CTA buttons
    document.querySelectorAll('.btn-primary, .nav-resume-btn, .btn-view-work').forEach(btn => {
      btn.addEventListener('click', () => {
        this.audio.playActivate();
        this.triggerFlash();
      });
    });

    // Omnitrix pop-up latch sound on logo & hologram dial base
    const logoLink = document.querySelector('header .logo');
    const holoDialBase = document.getElementById('hologramDialBase');
    if (logoLink) logoLink.addEventListener('click', () => this.audio.playPopup());
    if (holoDialBase) holoDialBase.addEventListener('click', () => this.audio.playPopup());

    // Global Classic Ben 10 Omnitrix sound for all clicks across the portfolio
    document.addEventListener('click', (e) => {
      if (!this.audio.enabled) return;
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;

      // Skip if handled by dedicated Omnitrix toggle, activation, or pop-up handlers
      if (target.closest('#audioToggle, #dockAudioBtn, #omniWatchHousing, .btn-primary, .nav-resume-btn, .btn-view-work, header .logo, #hologramDialBase')) {
        return;
      }

      // Avoid double-triggering if a widget handler already fired within this click bubble
      if (performance.now() - this.audio.lastPlayMs < 45) {
        return;
      }

      this.audio.playDialClick();
    });
  }

  // --- Green Transformation Flash ---
  triggerFlash() {
    const flash = document.getElementById('transformation-flash');
    if (!flash) return;
    flash.classList.add('active');
    setTimeout(() => {
      flash.classList.remove('active');
    }, 150);
  }

  // --- Canvas VFX: Matrix Digital Rain ---
  setupVFX() {
    const canvas = document.getElementById('vfx-canvas');
    if (canvas) {
      this.vfx = new MatrixRainEngine(canvas);
    }
  }

  // --- Dynamic Role Typing ---
  setupTypingEffect() {
    const target = document.getElementById('typingRole');
    if (!target) return;

    const roles = [
      'Full Stack Developer',
      'UI/UX Design Specialist',
      'Creative Web Developer',
      'Backend & Database Architect',
      'Interactive Frontend Engineer'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let speed = 90;

    const type = () => {
      const current = roles[roleIndex];

      if (isDeleting) {
        target.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        speed = 45;
      } else {
        target.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        speed = 90;
      }

      if (!isDeleting && charIndex === current.length) {
        speed = 1900;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
      }

      setTimeout(type, speed);
    };


    type();
  }

  // --- 3D Card Tilt with Holographic Spotlight Glare ---
  setup3DTilt() {
    const cards = document.querySelectorAll('.card-tilt');
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;

        const rx = ((y - cy) / cy) * -8;
        const ry = ((x - cx) / cx) * 8;

        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        card.style.setProperty('--mouse-x', '-999px');
        card.style.setProperty('--mouse-y', '-999px');
      });
    });
  }

  // --- 3D Circular Holographic Skills Carousel ("Omnitrix Hologram Matrix") ---
  setupSkillsShowcase() {
    const stage = document.getElementById('skillsHologramStage');
    const chamber = document.getElementById('hologramChamber');
    const ring = document.getElementById('hologramCarouselRing');
    const readoutEl = document.getElementById('hologramIndexReadout');
    const modeBadge = document.getElementById('hologramModeBadge');
    const telemetryContainer = document.getElementById('hologramFocusedTelemetry');
    const pipsContainer = document.getElementById('hologramPipsSelector');
    const prevBtn = document.getElementById('holoPrevBtn');
    const nextBtn = document.getElementById('holoNextBtn');
    const spinToggleBtn = document.getElementById('holoSpinToggleBtn');
    const spinIcon = document.getElementById('holoSpinIcon');
    const spinText = document.getElementById('holoSpinText');

    if (!stage || !ring || !chamber) return;

    const hologramSkills = [
      {
        id: '01',
        title: 'React.js & Modern Frontend',
        category: 'Client Architecture',
        categoryIcon: 'fa-brands fa-react',
        categoryColor: '#61DAFB',
        roleTag: 'MODERN SPA & HOOKS',
        statScore: 96,
        description: 'Engineering responsive, high-performance web applications with modular React component hierarchies, custom hooks, reactive state machines, and Next.js server-side rendering.',
        subSkills: [
          { name: 'React.js', icon: 'fa-brands fa-react', color: '#61DAFB', tag: 'V18+ Hooks & Context' },
          { name: 'Next.js', icon: 'fa-solid fa-bolt', color: '#ffffff', tag: 'App Router & SSR' },
          { name: 'TypeScript', icon: 'fa-solid fa-code', color: '#3178C6', tag: 'Type Contracts' },
          { name: 'Tailwind CSS', icon: 'fa-brands fa-css3-alt', color: '#38BDF8', tag: 'Responsive Design' },
          { name: 'State Stores', icon: 'fa-solid fa-layer-group', color: '#764ABC', tag: 'Redux Toolkit' },
          { name: 'Semantic Web', icon: 'fa-brands fa-html5', color: '#E34F26', tag: 'HTML5 & Accessible UX' }
        ]
      },
      {
        id: '02',
        title: 'Node.js & Backend Architecture',
        category: 'Server & Services',
        categoryIcon: 'fa-brands fa-node-js',
        categoryColor: '#68A063',
        roleTag: 'RUNTIME & APIS',
        statScore: 94,
        description: 'Designing high-throughput asynchronous backend architectures, stateless RESTful APIs, event-driven pipelines, secure JWT handshakes, and microservices.',
        subSkills: [
          { name: 'Node.js', icon: 'fa-brands fa-node-js', color: '#68A063', tag: 'Event Loop & Non-Blocking' },
          { name: 'Express.js', icon: 'fa-solid fa-server', color: '#00ff66', tag: 'Middleware & Routes' },
          { name: 'REST APIs', icon: 'fa-solid fa-network-wired', color: '#00ff66', tag: 'JSON / CRUD Specs' },
          { name: 'JWT & OAuth2', icon: 'fa-solid fa-shield-halved', color: '#5dff2e', tag: 'Authentication' },
          { name: 'WebSockets', icon: 'fa-solid fa-bolt-lightning', color: '#F7DF1E', tag: 'Real-Time Streams' },
          { name: 'Microservices', icon: 'fa-solid fa-cubes', color: '#00E5FF', tag: 'Decoupled Modules' }
        ]
      },
      {
        id: '03',
        title: 'Python & Intelligent Logic',
        category: 'Data & Automation',
        categoryIcon: 'fa-brands fa-python',
        categoryColor: '#3776AB',
        roleTag: 'ALGORITHMS & DATA',
        statScore: 95,
        description: 'Developing high-speed data analytics pipelines, asynchronous service routers, predictive evaluation models, and hackathon-winning automation engines.',
        subSkills: [
          { name: 'Python 3', icon: 'fa-brands fa-python', color: '#3776AB', tag: 'Core Logic & Scripting' },
          { name: 'FastAPI / Flask', icon: 'fa-solid fa-feather', color: '#009688', tag: 'Async Microservices' },
          { name: 'Data Processing', icon: 'fa-solid fa-chart-line', color: '#FF9900', tag: 'Analytics Pipelines' },
          { name: 'Automation Logic', icon: 'fa-solid fa-gears', color: '#5dff2e', tag: 'Workflow Automation' },
          { name: 'Sustainability AI', icon: 'fa-solid fa-leaf', color: '#47A248', tag: 'Capgemini Hackathon' },
          { name: 'API Integration', icon: 'fa-solid fa-cloud-arrow-down', color: '#61DAFB', tag: 'External Services' }
        ]
      },
      {
        id: '04',
        title: 'Database & High-Speed Caching',
        category: 'Data Storage',
        categoryIcon: 'fa-solid fa-database',
        categoryColor: '#336791',
        roleTag: 'ACID & NOSQL',
        statScore: 93,
        description: 'Structuring normalized relational schemas with MySQL & PostgreSQL, managing NoSQL document clusters in MongoDB, and implementing in-memory caching with Redis.',
        subSkills: [
          { name: 'PostgreSQL', icon: 'fa-solid fa-database', color: '#336791', tag: 'Complex Joins & CTE' },
          { name: 'MySQL', icon: 'fa-solid fa-table', color: '#00758F', tag: 'ACID Transactions' },
          { name: 'MongoDB', icon: 'fa-solid fa-leaf', color: '#47A248', tag: 'NoSQL Document Store' },
          { name: 'Redis Cache', icon: 'fa-solid fa-memory', color: '#DC382D', tag: 'In-Memory Key-Value' },
          { name: 'Schema 3NF', icon: 'fa-solid fa-diagram-project', color: '#00ff66', tag: 'Data Normalization' },
          { name: 'Query Tuning', icon: 'fa-solid fa-gauge-high', color: '#FFA116', tag: 'Indexing & Profiling' }
        ]
      },
      {
        id: '05',
        title: 'DevOps & Cloud Infrastructure',
        category: 'Deployment & CI/CD',
        categoryIcon: 'fa-brands fa-docker',
        categoryColor: '#2496ED',
        roleTag: 'CONTAINERS & CLOUD',
        statScore: 91,
        description: 'Streamlining automated delivery pipelines, containerizing applications with multi-stage Dockerfiles, and provisioning resilient cloud deployment environments.',
        subSkills: [
          { name: 'Docker', icon: 'fa-brands fa-docker', color: '#2496ED', tag: 'Containerization' },
          { name: 'CI/CD Pipelines', icon: 'fa-solid fa-infinity', color: '#2088FF', tag: 'GitHub Actions' },
          { name: 'Linux & Bash', icon: 'fa-brands fa-linux', color: '#FCC624', tag: 'Unix Sysadmin' },
          { name: 'Cloud Deploy', icon: 'fa-solid fa-cloud', color: '#FF9900', tag: 'Vercel, AWS & Render' },
          { name: 'Git Versioning', icon: 'fa-brands fa-git-alt', color: '#F05032', tag: 'Git Flow & Branching' },
          { name: 'Nginx Proxy', icon: 'fa-solid fa-server', color: '#009639', tag: 'SSL & Reverse Proxy' }
        ]
      },
      {
        id: '06',
        title: 'Algorithms & Computer Science Core',
        category: 'Computational Logic',
        categoryIcon: 'fa-solid fa-microchip',
        categoryColor: '#00ff66',
        roleTag: 'DSA & ARCHITECTURE',
        statScore: 96,
        description: 'Applying optimal algorithmic strategies, balanced data structures, object-oriented SOLID principles, and Big-O computational complexity reduction.',
        subSkills: [
          { name: 'Data Structures', icon: 'fa-solid fa-sitemap', color: '#00ff66', tag: 'Trees, Graphs, Maps' },
          { name: 'Algorithms', icon: 'fa-solid fa-microchip', color: '#5dff2e', tag: 'DP, Search, Greedy' },
          { name: 'System Design', icon: 'fa-solid fa-network-wired', color: '#61DAFB', tag: 'Scalability & Caching' },
          { name: 'OOP Principles', icon: 'fa-solid fa-cube', color: '#f89820', tag: 'SOLID & Patterns' },
          { name: 'Big-O Analysis', icon: 'fa-solid fa-calculator', color: '#FFA116', tag: 'Time & Space Bounds' },
          { name: 'Software QA', icon: 'fa-solid fa-vial-circle-check', color: '#47A248', tag: 'Test-Driven (TDD)' }
        ]
      },
      {
        id: '07',
        title: 'Java & Systems Engineering',
        category: 'Systems & Desktop',
        categoryIcon: 'fa-brands fa-java',
        categoryColor: '#f89820',
        roleTag: 'OOP & LOW-LEVEL',
        statScore: 92,
        description: 'Engineering structured desktop software with Java & JavaFX and low-level system modules in C with strict memory allocation and clean separation of concerns.',
        subSkills: [
          { name: 'Java', icon: 'fa-brands fa-java', color: '#f89820', tag: 'Core OOP & Concurrency' },
          { name: 'JavaFX', icon: 'fa-solid fa-window-maximize', color: '#E76F00', tag: 'Desktop UI & MVC' },
          { name: 'C Language', icon: 'fa-solid fa-c', color: '#00599C', tag: 'Memory & Pointers' },
          { name: 'Architecture', icon: 'fa-solid fa-cubes-stacked', color: '#00ff66', tag: 'Modular Software' },
          { name: 'File I/O & Sockets', icon: 'fa-solid fa-folder-tree', color: '#61DAFB', tag: 'Low-Level Streams' },
          { name: 'Code Quality', icon: 'fa-solid fa-code-commit', color: '#5dff2e', tag: 'Clean Code Standards' }
        ]
      },
      {
        id: '08',
        title: 'UI/UX Design & Developer Tooling',
        category: 'Design & Workflow',
        categoryIcon: 'fa-brands fa-figma',
        categoryColor: '#F24E1E',
        roleTag: 'PROTOTYPING & TOOLS',
        statScore: 94,
        description: 'Bridging user interface design with development workflows: creating high-fidelity interactive wireframes in Figma and utilizing modern development and testing tools.',
        subSkills: [
          { name: 'Figma', icon: 'fa-brands fa-figma', color: '#F24E1E', tag: 'Wireframes & UI Kits' },
          { name: 'VS Code', icon: 'fa-solid fa-code', color: '#007ACC', tag: 'Extensions & Debuggers' },
          { name: 'Postman', icon: 'fa-solid fa-paper-plane', color: '#FF6C37', tag: 'Endpoint Verification' },
          { name: 'Godot Engine', icon: 'fa-solid fa-gamepad', color: '#478CBF', tag: '2D/3D Game Mechanics' },
          { name: 'Chrome Profiler', icon: 'fa-brands fa-chrome', color: '#4285F4', tag: 'DOM & Network Audits' },
          { name: 'Agile Workflow', icon: 'fa-solid fa-list-check', color: '#00ff66', tag: 'Sprint Delivery' }
        ]
      }
    ];

    const totalItems = hologramSkills.length;
    const angleStep = 360 / totalItems; // 45 degrees
    let currentRotation = 0; // In degrees
    let targetRotation = 0;
    let isAutoSpinning = true;
    let isPausedHover = false;
    let isDragging = false;
    let startX = 0;
    let lastDragX = 0;
    let dragVelocity = 0;
    let activeIndex = -1;

    const computeRadius = () => {
      const w = window.innerWidth;
      if (w < 600) return 205;
      if (w < 900) return 270;
      return 350;
    };

    let radius = computeRadius();
    window.addEventListener('resize', () => {
      radius = computeRadius();
      positionCards();
    });

    // Generate 3D Hologram Cards HTML
    ring.innerHTML = hologramSkills.map((skill, idx) => `
      <div class="holo-card" data-index="${idx}" id="holoCard-${idx}">
        <div class="holo-card-top">
          <span class="holo-card-index">NODE // ${skill.id}</span>
          <span class="holo-card-blip"></span>
        </div>
        <div class="holo-icon-chamber">
          <i class="${skill.categoryIcon}" style="color: ${skill.categoryColor};"></i>
        </div>
        <div class="holo-card-title">${skill.title.split('&')[0].trim()}</div>
        <div class="holo-card-tag">${skill.roleTag}</div>
        <div class="holo-card-stats">
          <div class="holo-stat-bar">
            <div class="holo-stat-fill" style="width: ${skill.statScore}%;"></div>
          </div>
        </div>
      </div>
    `).join('');

    // Generate Indicator Pips
    if (pipsContainer) {
      pipsContainer.innerHTML = hologramSkills.map((_, idx) => `
        <span class="holo-pip ${idx === 0 ? 'active' : ''}" data-index="${idx}" title="Hologram Node ${idx + 1}"></span>
      `).join('');
    }

    const cardElements = ring.querySelectorAll('.holo-card');
    const pips = pipsContainer ? pipsContainer.querySelectorAll('.holo-pip') : [];

    // Position cards circularly in 3D
    const positionCards = () => {
      cardElements.forEach((card, idx) => {
        const baseAngle = idx * angleStep;
        card.style.transform = `rotateY(${baseAngle}deg) translateZ(${radius}px)`;
      });
    };

    positionCards();

    // Render Focused Skill Telemetry Details
    const renderTelemetry = (idx) => {
      if (idx === activeIndex) return;
      activeIndex = idx;
      const skill = hologramSkills[activeIndex];

      if (readoutEl) {
        readoutEl.textContent = `NODE ${skill.id} / 08`;
      }

      // Update Pips
      pips.forEach((pip, pIdx) => {
        pip.classList.toggle('active', pIdx === activeIndex);
      });

      // Update Subgrid chips
      const chipsHtml = skill.subSkills.map(sub => `
        <div class="telemetry-skill-chip">
          <span class="telemetry-chip-icon"><i class="${sub.icon}" style="color: ${sub.color};"></i></span>
          <span class="telemetry-chip-name">${sub.name}</span>
          <span class="telemetry-chip-tag">${sub.tag}</span>
        </div>
      `).join('');

      if (telemetryContainer) {
        telemetryContainer.innerHTML = `
          <div class="telemetry-card-header">
            <div class="telemetry-badge-row">
              <span class="telemetry-node-code">HOLOGRAM NODE // ${skill.id}</span>
              <span class="telemetry-tier-badge"><i class="${skill.categoryIcon}"></i> ${skill.category}</span>
            </div>
            <h3 class="telemetry-main-title">${skill.title}</h3>
            <p class="telemetry-desc">${skill.description}</p>
          </div>
          <div class="telemetry-skills-subgrid">
            ${chipsHtml}
          </div>
        `;

        telemetryContainer.style.animation = 'none';
        telemetryContainer.offsetHeight; // trigger reflow
        telemetryContainer.style.animation = 'holoFocusFadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards';
      }
    };

    // Update 3D Visual Depths (Scale, Opacity, Blur based on distance to front)
    const updateCardDepths = () => {
      let closestIdx = 0;
      let minDiff = 999999;

      cardElements.forEach((card, idx) => {
        const baseAngle = idx * angleStep;
        // Total effective angle relative to camera
        const effAngle = (baseAngle + currentRotation) % 360;
        // Normalized diff to front center (0 deg)
        let diff = ((effAngle + 180) % 360 + 360) % 360 - 180;
        const absDiff = Math.abs(diff);

        if (absDiff < minDiff) {
          minDiff = absDiff;
          closestIdx = idx;
        }

        // Apply scale, opacity, blur
        if (absDiff < 28) {
          card.classList.add('is-front-center');
          card.style.opacity = '1';
          card.style.filter = 'none';
          card.style.zIndex = '50';
        } else if (absDiff < 85) {
          card.classList.remove('is-front-center');
          card.style.opacity = '0.68';
          card.style.filter = 'none';
          card.style.zIndex = '25';
        } else {
          card.classList.remove('is-front-center');
          card.style.opacity = '0.25';
          card.style.filter = 'blur(1.5px)';
          card.style.zIndex = '10';
        }
      });

      renderTelemetry(closestIdx);
    };

    // Rotate Carousel smoothly
    const applyRotation = () => {
      ring.style.transform = `rotateY(${currentRotation}deg)`;
      updateCardDepths();
    };

    // Main Animation Loop
    // Auto-rotates right to left smoothly (currentRotation decreases continuously)
    const spinLoop = () => {
      if (isAutoSpinning && !isPausedHover && !isDragging) {
        // Continuous smooth right-to-left rotation
        currentRotation -= 0.22;
        targetRotation = currentRotation;
      } else if (!isDragging) {
        // Smooth interpolation towards target snap if button or card clicked
        currentRotation += (targetRotation - currentRotation) * 0.1;
      }

      applyRotation();
      requestAnimationFrame(spinLoop);
    };

    requestAnimationFrame(spinLoop);

    // Rotate specifically to a given node index
    const rotateToNode = (targetIndex, playSound = true) => {
      // Node base angle is: targetIndex * angleStep
      // To bring this node to front (effAngle = 0):
      // (targetIndex * angleStep + targetRotation) % 360 = 0
      // targetRotation = -targetIndex * angleStep + k * 360
      const desiredAngle = -targetIndex * angleStep;
      // Find closest k * 360 to currentRotation to avoid wild spin
      const currentMod = currentRotation % 360;
      let diff = desiredAngle - currentMod;
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;

      targetRotation = currentRotation + diff;
      if (playSound && this.audio) {
        this.audio.playDialClick();
      }
    };

    // Card Click Handler
    cardElements.forEach(card => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.getAttribute('data-index'), 10);
        if (!isNaN(idx)) {
          rotateToNode(idx, true);
        }
      });
    });

    // Pips Click Handler
    pips.forEach(pip => {
      pip.addEventListener('click', () => {
        const idx = parseInt(pip.getAttribute('data-index'), 10);
        if (!isNaN(idx)) {
          rotateToNode(idx, true);
        }
      });
    });

    // Navigation Buttons
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        targetRotation += angleStep;
        if (this.audio) this.audio.playDialClick();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        targetRotation -= angleStep;
        if (this.audio) this.audio.playDialClick();
      });
    }

    // Toggle Spin Button
    if (spinToggleBtn) {
      spinToggleBtn.addEventListener('click', () => {
        isAutoSpinning = !isAutoSpinning;
        if (spinIcon && spinText) {
          if (isAutoSpinning) {
            spinIcon.className = 'fas fa-pause';
            spinText.textContent = 'PAUSE ORBIT';
            if (modeBadge) {
              modeBadge.classList.remove('paused');
              modeBadge.innerHTML = '<i class="fas fa-arrows-spin fa-spin"></i> 3D ORBIT ACTIVE';
            }
          } else {
            spinIcon.className = 'fas fa-play';
            spinText.textContent = 'RESUME ORBIT';
            if (modeBadge) {
              modeBadge.classList.add('paused');
              modeBadge.innerHTML = '<i class="fas fa-pause"></i> ORBIT PAUSED';
            }
          }
        }
        if (this.audio) this.audio.playDialClick();
      });
    }

    // Mouse Enter / Leave for Smart Pause
    chamber.addEventListener('mouseenter', () => {
      isPausedHover = true;
      if (modeBadge && isAutoSpinning) {
        modeBadge.classList.add('paused');
        modeBadge.innerHTML = '<i class="fas fa-pause"></i> PAUSED (HOVER)';
      }
    });

    chamber.addEventListener('mouseleave', () => {
      isPausedHover = false;
      if (modeBadge && isAutoSpinning) {
        modeBadge.classList.remove('paused');
        modeBadge.innerHTML = '<i class="fas fa-arrows-spin fa-spin"></i> 3D ORBIT ACTIVE';
      }
    });

    // Drag / Swipe Horizontal Rotation
    const onDragStart = (clientX) => {
      isDragging = true;
      startX = clientX;
      lastDragX = clientX;
    };

    const onDragMove = (clientX) => {
      if (!isDragging) return;
      const dx = clientX - lastDragX;
      lastDragX = clientX;
      dragVelocity = dx;
      currentRotation += dx * 0.45;
      targetRotation = currentRotation;
    };

    const onDragEnd = () => {
      if (!isDragging) return;
      isDragging = false;
      // Slight snap towards nearest node
      const nearestIdx = Math.round(-currentRotation / angleStep);
      targetRotation = -nearestIdx * angleStep;
    };

    chamber.addEventListener('mousedown', (e) => onDragStart(e.clientX));
    window.addEventListener('mousemove', (e) => onDragMove(e.clientX));
    window.addEventListener('mouseup', onDragEnd);

    chamber.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) onDragStart(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (isDragging && e.touches.length === 1) onDragMove(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('touchend', onDragEnd);
  }

  // --- Interactive Omnitrix Project Showcase ---
  setupOmnitrixProjectShowcase() {
    const projects = [
      {
        id: 'aura-hackathon',
        number: '01',
        meta: 'PROJECT 01 // CAPGEMINI HACKATHON',
        title: 'AURA — TECH 4 POSITIVE FUTURE',
        role: 'AI & Python Backend Architect',
        domain: 'Environmental & Social Sustainability AI',
        arch: 'Python, AI/ML Analytics & Asynchronous Engine',
        status: 'CAPGEMINI HACKATHON',
        description: 'An intelligent sustainability platform engineered for Capgemini\'s Tech 4 Positive Future Hackathon. Harnesses Python-based analytics and data models to drive measurable positive social and environmental impact.',
        metrics: [
          { name: 'Python & Logic Architecture', value: 97 },
          { name: 'Algorithm & Data Pipeline', value: 94 },
          { name: 'Sustainability Impact Modeling', value: 95 },
          { name: 'System Optimization & Latency', value: 92 }
        ],
        highlights: [
          'Engineered for the Capgemini Tech 4 Positive Future Hackathon',
          'Python-driven data processing pipeline for real-time impact evaluation',
          'Predictive modeling and automated sustainability metric reporting'
        ],
        tech: ['Python', 'AI / ML', 'Data Analytics', 'Hackathon Sprint', 'Automation'],
        codeUrl: 'https://github.com/Kaul190905/AURA',
        demoUrl: '#contact',
        glyphSvg: `
          <svg viewBox="0 0 100 100" class="omni-glyph-svg">
            <!-- AI Spark / Neural Energy Core Glyph -->
            <path d="M50 12 L58 38 L84 42 L64 60 L70 86 L50 72 L30 86 L36 60 L16 42 L42 38 Z" fill="#000000"/>
            <circle cx="50" cy="50" r="7" fill="#5dff2e"/>
            <circle cx="50" cy="50" r="3" fill="#000000"/>
          </svg>
        `
      },
      {
        id: 'smartstack-impactx',
        number: '02',
        meta: 'PROJECT 02 // FULL-STACK ARCHITECTURE',
        title: 'SMARTSTACK IMPACTX',
        role: 'Lead System Architect & Core Dev',
        domain: 'Developer Tooling & Cloud Stack',
        arch: 'Modular Multi-Tier Platform',
        status: 'PRODUCTION ARCHITECTURE',
        description: 'A modular developer ecosystem and application framework engineered to streamline multi-tier stack integration, deployment pipelines, and scalable enterprise workflows.',
        metrics: [
          { name: 'Full-Stack Multi-Tier Design', value: 96 },
          { name: 'Modularity & Microservices', value: 93 },
          { name: 'Workflow Automation', value: 91 },
          { name: 'Performance & High Throughput', value: 94 }
        ],
        highlights: [
          'Architectural multi-tier application stack for high-throughput scaling',
          'Standardized API abstractions and modular service integration',
          'Optimized execution pipeline designed for rapid developer onboarding'
        ],
        tech: ['Full-Stack', 'System Architecture', 'Modular APIs', 'Cloud Stack', 'DevTools'],
        codeUrl: 'https://github.com/Kaul190905/Smartstack-impactx',
        demoUrl: '#contact',
        glyphSvg: `
          <svg viewBox="0 0 100 100" class="omni-glyph-svg">
            <!-- Interconnected Multi-Tier Stack Glyph -->
            <polygon points="50,16 82,32 50,48 18,32" fill="#000000"/>
            <polygon points="50,38 82,54 50,70 18,54" fill="#000000" opacity="0.8"/>
            <polygon points="50,60 82,76 50,92 18,76" fill="#000000" opacity="0.6"/>
            <circle cx="50" cy="32" r="3.5" fill="#5dff2e"/>
          </svg>
        `
      },
      {
        id: 'online-test-portal',
        number: '03',
        meta: 'PROJECT 03 // EVALUATION ENGINE',
        title: 'ONLINE ASSESSMENT & TESTING PORTAL',
        role: 'Frontend & Evaluation Engine Developer',
        domain: 'EdTech & Automated Evaluation',
        arch: 'Single-Page App & Timed Assessment Engine',
        status: 'VERIFIED STABLE',
        description: 'An interactive, timed examination and skill verification platform featuring automated grading, randomized question banks, real-time countdown timers, and instant performance analytics.',
        metrics: [
          { name: 'State Management & Timers', value: 96 },
          { name: 'Real-Time Grading Logic', value: 94 },
          { name: 'Anti-Cheating & Focus Validation', value: 92 },
          { name: 'Responsive Candidate UX', value: 95 }
        ],
        highlights: [
          'Synchronous countdown timers and automated test submission protocols',
          'Dynamic scoring calculation with immediate competency matrix breakdowns',
          'Responsive examination interface with accessibility and focus validation'
        ],
        tech: ['JavaScript', 'HTML5', 'CSS3', 'State Management', 'DOM Manipulation', 'EdTech'],
        codeUrl: 'https://github.com/Kaul190905/Online-test-app',
        demoUrl: '#contact',
        glyphSvg: `
          <svg viewBox="0 0 100 100" class="omni-glyph-svg">
            <!-- Assessment Clipboard & Checklist Glyph -->
            <rect x="22" y="20" width="56" height="68" rx="8" fill="#000000"/>
            <rect x="36" y="12" width="28" height="12" rx="4" fill="#5dff2e"/>
            <line x1="32" y1="36" x2="68" y2="36" stroke="#5dff2e" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="32" y1="50" x2="68" y2="50" stroke="#5dff2e" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="32" y1="64" x2="52" y2="64" stroke="#5dff2e" stroke-width="4.5" stroke-linecap="round"/>
          </svg>
        `
      },
      {
        id: 'ocean-game',
        number: '04',
        meta: 'PROJECT 04 // 2D SIMULATION & GAME',
        title: 'OCEAN LITERACY GAME',
        role: 'Game Designer & GDScript Engineer',
        domain: 'Marine Ecology Education',
        arch: 'Godot Engine & 2D Physics',
        status: 'PLAYABLE DEMO',
        description: 'An interactive, educational video game developed in Godot Engine that immerses players in marine ecosystems, teaching ocean literacy, ecological awareness, and environmental conservation through gameplay mechanics.',
        metrics: [
          { name: '2D Game Physics & Collision Engine', value: 95 },
          { name: 'GDScript Architecture & State Machine', value: 92 },
          { name: 'Educational Narrative Engagement', value: 94 },
          { name: '60 FPS Performance Optimization', value: 96 }
        ],
        highlights: [
          '2D physics-based oceanic exploration with currents and dynamic obstacles',
          'Gamified marine conservation objectives and interactive educational checkpoints',
          'Custom GDScript game state loop with particle effects and interactive audio triggers'
        ],
        tech: ['Godot Engine', 'GDScript', '2D Physics', 'Game Mechanics', 'Game Design', 'Interactive Audio'],
        codeUrl: 'https://github.com/Kaul190905',
        demoUrl: '#contact',
        glyphSvg: `
          <svg viewBox="0 0 100 100" class="omni-glyph-svg">
            <!-- Marine Wave Crest & Game Controller Glyph -->
            <path d="M14 66 C28 44, 42 44, 50 54 C58 64, 72 64, 86 44 C76 76, 44 78, 14 66 Z" fill="#000000"/>
            <path d="M30 40 H70 C78 40, 84 46, 80 56 L76 72 C74 78, 66 80, 60 74 L52 66 H48 L40 74 C34 80, 26 78, 24 72 L20 56 C16 46, 22 40, 30 40 Z" fill="#000000" opacity="0.3"/>
            <circle cx="50" cy="50" r="4.5" fill="#5dff2e"/>
          </svg>
        `
      },
      {
        id: 'hospital-mgmt',
        number: '05',
        meta: 'PROJECT 05 // DATABASE APPLICATION',
        title: 'HOSPITAL MANAGEMENT SYSTEM',
        role: 'Lead Full-Stack & DB Architect',
        domain: 'Healthcare Infrastructure',
        arch: 'JavaFX GUI & MySQL Persistence',
        status: 'PRODUCTION READY',
        description: 'A comprehensive desktop management software that coordinates patient medical records, doctor scheduling, and appointment workflows with seamless relational MySQL database persistence, built using Java and JavaFX.',
        metrics: [
          { name: 'Database Architecture (ACID)', value: 96 },
          { name: 'Java & JavaFX Desktop GUI', value: 92 },
          { name: 'Scheduling Algorithm Efficiency', value: 90 },
          { name: 'Data Security & Role Validation', value: 94 }
        ],
        highlights: [
          'Automated Doctor-Patient appointment scheduling and conflict resolver',
          'Normalized relational MySQL schema with foreign key integrity and audit logs',
          'Role-based authentication interface for receptionists, doctors, and administrators'
        ],
        tech: ['Java', 'JavaFX', 'MySQL', 'Desktop GUI', 'JDBC', 'OOP Design'],
        codeUrl: 'https://github.com/Kaul190905',
        demoUrl: '#contact',
        glyphSvg: `
          <svg viewBox="0 0 100 100" class="omni-glyph-svg">
            <!-- Medical Cross & Database Core Glyph -->
            <path d="M42 16 H58 V42 H84 V58 H58 V84 H42 V58 H16 V42 H42 Z" fill="#000000"/>
            <ellipse cx="50" cy="14" rx="20" ry="5.5" fill="#000000" opacity="0.35"/>
            <circle cx="50" cy="50" r="4.5" fill="#5dff2e"/>
          </svg>
        `
      },
      {
        id: 'healthcare-portal',
        number: '06',
        meta: 'PROJECT 06 // HEALTHCARE PLATFORM',
        title: 'HEALTHCARE MANAGEMENT INTERFACE',
        role: 'Frontend & UI/UX Developer',
        domain: 'Clinical Team Engagement',
        arch: 'Modular Web Standards & Figma UI',
        status: 'LIVE PROTOTYPE',
        description: 'A responsive, modern web interface engineered for clinical teams and patient dashboards. Features intuitive navigation, interactive metric widgets, and responsive layouts designed in Figma and coded with modern web standards.',
        metrics: [
          { name: 'Responsive Web Layouts', value: 98 },
          { name: 'Frontend Architecture & DOM Speed', value: 95 },
          { name: 'Figma UI/UX & Design Systems', value: 92 },
          { name: 'Accessibility & User Journey', value: 90 }
        ],
        highlights: [
          'Real-time vitals, consultation logs, and medical appointment dashboards',
          'Modular component system built with semantic HTML5, modern CSS3 & JavaScript',
          'Custom interactive patient metric charts and responsive clinical tables'
        ],
        tech: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Figma', 'UI/UX Design', 'Dashboard'],
        codeUrl: 'https://github.com/Kaul190905/HealthcareManagement',
        demoUrl: '#contact',
        glyphSvg: `
          <svg viewBox="0 0 100 100" class="omni-glyph-svg">
            <!-- Heartbeat ECG Pulse & Web Monitor Glyph -->
            <rect x="14" y="22" width="72" height="56" rx="8" fill="none" stroke="#000000" stroke-width="7"/>
            <path d="M22 50 H36 L43 30 L53 70 L60 40 L66 54 L71 50 H78" fill="none" stroke="#000000" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="50" cy="85" r="3.5" fill="#000000"/>
          </svg>
        `
      },
      {
        id: 'freelance-platform',
        number: '07',
        meta: 'PROJECT 07 // FREELANCE PLATFORM',
        title: 'FREELANCE JOB PLATFORM',
        role: 'Backend & Core Systems Engineer',
        domain: 'Gig Economy & Talent Matching',
        arch: 'Java OOP & Data Management',
        status: 'FEATURE COMPLETE',
        description: 'A robust job matching and gig contracting platform engineered in Java. Connects independent clients with skilled developers, featuring applicant tracking, bid management, and secure workflow verification.',
        metrics: [
          { name: 'Java OOP & Service Layer', value: 94 },
          { name: 'Talent Matching Algorithm', value: 91 },
          { name: 'Data Model & Transaction Flow', value: 93 },
          { name: 'Security & Access Verification', value: 90 }
        ],
        highlights: [
          'Dynamic bidding and proposal management engine for freelance contracts',
          'Multi-role user model supporting separate employer and freelancer workflows',
          'Transactional state tracking for milestones, deliverables, and reviews'
        ],
        tech: ['Java', 'OOP Architecture', 'Data Structures', 'Contract Flow', 'Backend Logic'],
        codeUrl: 'https://github.com/Kaul190905/Freelance_Job_Platform',
        demoUrl: '#contact',
        glyphSvg: `
          <svg viewBox="0 0 100 100" class="omni-glyph-svg">
            <!-- Briefcase & Connected Handshake Glyph -->
            <rect x="18" y="32" width="64" height="50" rx="8" fill="#000000"/>
            <path d="M34 32 V22 C34 16, 66 16, 66 22 V32" fill="none" stroke="#000000" stroke-width="7"/>
            <circle cx="50" cy="54" r="5" fill="#5dff2e"/>
            <line x1="18" y1="54" x2="82" y2="54" stroke="#5dff2e" stroke-width="3"/>
          </svg>
        `
      },
      {
        id: 'ecommerce-app',
        number: '08',
        meta: 'PROJECT 08 // E-COMMERCE PLATFORM',
        title: 'E-COMMERCE WEB PLATFORM',
        role: 'Full-Stack Web Engineer',
        domain: 'Online Retail & Checkout Systems',
        arch: 'Client-Side SPA & Catalog State',
        status: 'FUNCTIONAL STOREFRONT',
        description: 'A modern e-commerce storefront web application featuring interactive product filtering, dynamic cart state management, promotional discounting, and a multi-step checkout workflow.',
        metrics: [
          { name: 'Cart State Management', value: 96 },
          { name: 'Filter & Search Responsiveness', value: 94 },
          { name: 'Checkout & Form Validation', value: 92 },
          { name: 'Mobile First Shopping UX', value: 95 }
        ],
        highlights: [
          'Dynamic client-side shopping cart with real-time tax and shipping calculations',
          'Fast category filtering, product search, and responsive gallery previews',
          'Clean checkout validation with order summary and payment confirmation'
        ],
        tech: ['JavaScript', 'HTML5', 'CSS3', 'State Storage', 'Responsive UI', 'E-Commerce'],
        codeUrl: 'https://github.com/Kaul190905/E-Commerce',
        demoUrl: '#contact',
        glyphSvg: `
          <svg viewBox="0 0 100 100" class="omni-glyph-svg">
            <!-- Shopping Cart & Digital Checkout Glyph -->
            <path d="M18 24 H28 L40 62 H74 L84 34 H32" fill="none" stroke="#000000" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="44" cy="76" r="6" fill="#000000"/>
            <circle cx="70" cy="76" r="6" fill="#000000"/>
            <circle cx="56" cy="48" r="4.5" fill="#5dff2e"/>
          </svg>
        `
      }
    ];

    let currentIndex = 0;
    let rotationAngle = 0;

    const glyphContainer = document.getElementById('watchGlyphContainer');
    const diamondFace = document.getElementById('watchDiamondFace');
    const dialRing = document.getElementById('watchDialRing');
    const telemetryStatus = document.getElementById('telemetryStatus');
    const pips = document.querySelectorAll('.omni-pip');
    const prevBtn = document.getElementById('prevProjectBtn');
    const nextBtn = document.getElementById('nextProjectBtn');
    const viewport = document.getElementById('omniShowcaseViewport');

    // Dossier Elements
    const metaBadge = document.getElementById('dossierMetaBadge');
    const statusText = document.getElementById('dossierStatusText');
    const title = document.getElementById('dossierTitle');
    const role = document.getElementById('dossierRole');
    const domain = document.getElementById('dossierDomain');
    const arch = document.getElementById('dossierArch');
    const desc = document.getElementById('dossierDesc');
    const matrixContainer = document.getElementById('dossierMatrix');
    const highlightsContainer = document.getElementById('dossierHighlights');
    const techStackContainer = document.getElementById('dossierTechStack');
    const codeBtn = document.getElementById('dossierCodeBtn');
    const demoBtn = document.getElementById('dossierDemoBtn');
    const dossierCard = document.getElementById('dossierCard');

    const renderProject = (idx, direction = 'next', silent = false) => {
      const p = projects[idx];
      if (!p) return;

      currentIndex = idx;
      rotationAngle += (direction === 'prev' ? -90 : 90);

      // Audio feedback & flash
      if (!silent) {
        this.audio.playDialClick();
      }
      if (diamondFace) {
        diamondFace.classList.add('flash');
        setTimeout(() => diamondFace.classList.remove('flash'), 300);
      }
      if (dialRing) {
        dialRing.style.transform = `rotate(${rotationAngle}deg)`;
      }

      // Morph Glyph inside diamond
      if (glyphContainer) {
        glyphContainer.classList.add('morph');
        setTimeout(() => {
          glyphContainer.innerHTML = p.glyphSvg;
          glyphContainer.classList.remove('morph');
        }, 180);
      }

      // Update Telemetry
      if (telemetryStatus) {
        telemetryStatus.textContent = `PROJECT ${p.number} OF 0${projects.length}`;
      }

      // Update Pips
      pips.forEach((pip, pIdx) => {
        if (pIdx === idx) pip.classList.add('active');
        else pip.classList.remove('active');
      });

      // Animate Dossier Card
      if (dossierCard) {
        dossierCard.style.opacity = '0';
        dossierCard.style.transform = 'translateY(15px)';

        setTimeout(() => {
          if (metaBadge) metaBadge.textContent = p.meta;
          if (statusText) statusText.textContent = p.status;
          if (title) title.textContent = p.title;
          if (role) role.textContent = p.role;
          if (domain) domain.textContent = p.domain;
          if (arch) arch.textContent = p.arch;
          if (desc) desc.textContent = p.description;

          // Render Performance Matrix Bars
          if (matrixContainer) {
            matrixContainer.innerHTML = p.metrics.map(m => `
              <div class="matrix-bar-item">
                <div class="matrix-bar-header">
                  <span>${m.name}</span>
                  <span>${m.value}%</span>
                </div>
                <div class="matrix-bar-track">
                  <div class="matrix-bar-fill" style="width: 0%;" data-fill="${m.value}%"></div>
                </div>
              </div>
            `).join('');

            // Animate progress bar fill
            setTimeout(() => {
              matrixContainer.querySelectorAll('.matrix-bar-fill').forEach(bar => {
                bar.style.width = bar.getAttribute('data-fill');
              });
            }, 60);
          }

          // Render Highlights
          if (highlightsContainer) {
            highlightsContainer.innerHTML = p.highlights.map(h => `
              <li><i class="fas fa-circle-check"></i> ${h}</li>
            `).join('');
          }

          // Render Tech Stack
          if (techStackContainer) {
            techStackContainer.innerHTML = p.tech.map(t => `
              <span class="tech-tag">${t}</span>
            `).join('');
          }

          if (codeBtn) codeBtn.href = p.codeUrl;
          if (demoBtn) demoBtn.href = p.demoUrl;

          dossierCard.style.opacity = '1';
          dossierCard.style.transform = 'translateY(0)';
          dossierCard.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        }, 180);
      }
    };

    // Initial render (silent before user gesture)
    renderProject(0, 'next', true);

    // Clicking the Omnitrix Watch Dial slams/activates and cycles project
    const watchHousing = document.getElementById('omniWatchHousing');
    if (watchHousing) {
      watchHousing.addEventListener('click', () => {
        const nextIdx = (currentIndex + 1) % projects.length;
        renderProject(nextIdx, 'next', true);
        this.audio.playActivate();
        this.triggerFlash();
      });
    }

    // Pip click listeners
    pips.forEach((pip, idx) => {
      pip.addEventListener('click', () => {
        if (currentIndex === idx) return;
        renderProject(idx, idx > currentIndex ? 'next' : 'prev');
      });
    });

    // Arrow buttons
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const nextIdx = (currentIndex - 1 + projects.length) % projects.length;
        renderProject(nextIdx, 'prev');
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const nextIdx = (currentIndex + 1) % projects.length;
        renderProject(nextIdx, 'next');
      });
    }

    // Scroll Wheel dial turning inside showcase viewport
    if (viewport) {
      let isWheelThrottled = false;
      viewport.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) < 30) return;

        if (!isWheelThrottled) {
          if (e.deltaY > 0 && currentIndex < projects.length - 1) {
            e.preventDefault();
            isWheelThrottled = true;
            renderProject(currentIndex + 1, 'next');
            setTimeout(() => { isWheelThrottled = false; }, 550);
          } else if (e.deltaY < 0 && currentIndex > 0) {
            e.preventDefault();
            isWheelThrottled = true;
            renderProject(currentIndex - 1, 'prev');
            setTimeout(() => { isWheelThrottled = false; }, 550);
          }
        }
      }, { passive: false });

      // Touch swipe support for mobile
      let touchStartX = 0;
      viewport.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
      }, { passive: true });

      viewport.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const diffX = touchEndX - touchStartX;
        if (Math.abs(diffX) > 50) {
          if (diffX < 0) {
            const nextIdx = (currentIndex + 1) % projects.length;
            renderProject(nextIdx, 'next');
          } else {
            const nextIdx = (currentIndex - 1 + projects.length) % projects.length;
            renderProject(nextIdx, 'prev');
          }
        }
      }, { passive: true });
    }
  }

  // --- Navigation & Active Tracking ---
  setupNavigation() {
    const header = document.querySelector('header');
    const navLinks = document.querySelectorAll('nav.desktop-nav a, .mobile-nav a');
    const sections = document.querySelectorAll('section');
    const hamburger = document.getElementById('hamburgerBtn');
    const mobileNav = document.getElementById('mobileNav');

    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }

      let currentId = '';
      sections.forEach(sec => {
        const top = sec.offsetTop - 140;
        const height = sec.clientHeight;
        if (window.scrollY >= top && window.scrollY < top + height) {
          currentId = sec.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentId}`) {
          link.classList.add('active');
        }
      });
    });

    if (hamburger && mobileNav) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('is-active');
        mobileNav.classList.toggle('open');
        this.audio.playDialClick();
      });

      mobileNav.querySelectorAll('a').forEach(l => {
        l.addEventListener('click', () => {
          hamburger.classList.remove('is-active');
          mobileNav.classList.remove('open');
        });
      });
    }

    // Smooth scroll for anchor tags
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => {
        const targetId = a.getAttribute('href');
        if (targetId === '#') return;
        const el = document.querySelector(targetId);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // --- Scroll Progress & Back-to-Top ---
  setupScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    const topBtn = document.getElementById('backToTop');
    const circle = document.querySelector('.progress-ring-circle');
    const circumference = circle ? 2 * Math.PI * 20 : 0;

    if (circle) {
      circle.style.strokeDasharray = `${circumference} ${circumference}`;
      circle.style.strokeDashoffset = circumference;
    }

    window.addEventListener('scroll', () => {
      const scrollTop = document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const percent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

      if (bar) bar.style.width = `${percent}%`;

      if (topBtn) {
        if (scrollTop > 400) {
          topBtn.classList.add('visible');
        } else {
          topBtn.classList.remove('visible');
        }

        if (circle) {
          const offset = circumference - (percent / 100) * circumference;
          circle.style.strokeDashoffset = offset;
        }
      }
    });

    if (topBtn) {
      topBtn.addEventListener('click', () => {
        this.audio.playDialClick();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // --- Scroll Reveal Animations (Matrix Digital Materialization & Decode) ---
  setupScrollAnimations() {
    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const matrixGlyphs = 'ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈ0123456789ABCDEF<>/{}#*';
    let lastSurgeAt = 0;

    // Assign stagger delays for siblings inside grid / timeline containers
    const groupedParents = new Set();
    revealEls.forEach(el => {
      const parent = el.parentElement;
      if (parent && !groupedParents.has(parent)) {
        groupedParents.add(parent);
        const siblings = Array.from(parent.children).filter(c => c.classList.contains('reveal-on-scroll'));
        siblings.forEach((sib, idx) => {
          sib.style.setProperty('--reveal-delay', `${Math.min(idx * 130, 480)}ms`);
        });
      }
    });

    const decodeMatrixElement = (rootEl, delayMs = 0) => {
      if (prefersReducedMotion) return;
      const selector = [
        '.section-tag', '.heading', '.sub-heading',
        '.hero-script-greeting', '.hero-headline-name', '.hero-headline-role', '.hero-summary-text',
        '.metric-percentage', '.metric-headline', '.metric-subdetail',
        '.service-card h3', '.service-card p', '.service-badge', '.tech-tag',
        '.timeline-title', '.timeline-subtitle', '.timeline-desc', '.timeline-badge',
        '.contact-card-item h4', '.contact-card-item p'
      ].join(', ');

      const targets = rootEl.matches(selector)
        ? [rootEl]
        : Array.from(rootEl.querySelectorAll(selector));

      targets.forEach((target, tIdx) => {
        if (target.dataset.matrixDecoded) return;
        target.dataset.matrixDecoded = 'true';

        // Collect all non-whitespace text nodes while preserving spans & icons
        const textNodes = [];
        const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT, null);
        let node;
        while ((node = walker.nextNode())) {
          if (node.nodeValue && node.nodeValue.trim().length > 0) {
            textNodes.push({ node, original: node.nodeValue });
          }
        }
        if (textNodes.length === 0) return;

        // Immediately seed text as scrambled Matrix glyphs so words materialize from Matrix code
        textNodes.forEach(({ node: textNode, original }) => {
          let seeded = '';
          for (let i = 0; i < original.length; i++) {
            const ch = original[i];
            seeded += (ch === ' ' || ch === '\n' || ch === '\t')
              ? ch
              : matrixGlyphs.charAt(Math.floor(Math.random() * matrixGlyphs.length));
          }
          textNode.nodeValue = seeded;
        });

        target.classList.add('matrix-decoding-text');
        const totalChars = textNodes.reduce((sum, item) => sum + item.original.length, 0);
        const duration = Math.min(1350, Math.max(750, totalChars * 11));
        const stagger = Math.min(delayMs, 220) + Math.min(tIdx * 35, 160);

        setTimeout(() => {
          let startTime = null;
          let lastScrambleTick = 0;

          const step = (now) => {
            if (startTime === null) startTime = now;
            const progress = Math.min((now - startTime) / duration, 1);
            // Refresh unsolved Matrix glyphs every ~65ms so characters flicker like Matrix rain
            const shouldFlicker = (now - lastScrambleTick) > 65;
            if (shouldFlicker) lastScrambleTick = now;

            textNodes.forEach(({ node: textNode, original }) => {
              const len = original.length;
              const resolvedCount = Math.floor(progress * len);
              const current = textNode.nodeValue || original;
              let output = '';

              for (let i = 0; i < len; i++) {
                const ch = original[i];
                if (ch === ' ' || ch === '\n' || ch === '\t') {
                  output += ch;
                } else if (i < resolvedCount || progress >= 1) {
                  output += ch;
                } else if (shouldFlicker || !current[i]) {
                  output += matrixGlyphs.charAt(Math.floor(Math.random() * matrixGlyphs.length));
                } else {
                  output += current[i];
                }
              }
              textNode.nodeValue = output;
            });

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              textNodes.forEach(({ node: textNode, original }) => {
                textNode.nodeValue = original;
              });
              target.classList.remove('matrix-decoding-text');
            }
          };

          requestAnimationFrame(step);
        }, stagger);
      });
    };

    const spawnRevealBeam = (el) => {
      if (prefersReducedMotion) return;
      const beamHost = el.classList.contains('timeline-item')
        ? el.querySelector('.timeline-content')
        : (el.classList.contains('contact-container')
          ? el.querySelector('.contact-form-panel')
          : (el.matches('.service-card, .skills-hologram-stage-wrap, .omni-showcase-viewport') ? el : null));

      if (!beamHost) return;
      const prevPosition = getComputedStyle(beamHost).position;
      if (prevPosition === 'static') {
        beamHost.style.position = 'relative';
      }

      const beam = document.createElement('div');
      beam.className = 'matrix-reveal-beam';
      beam.setAttribute('aria-hidden', 'true');
      beamHost.appendChild(beam);

      setTimeout(() => {
        beam.remove();
      }, 1250);
    };

    const triggerReveal = (el) => {
      if (el.classList.contains('revealed')) return;
      const rawDelay = el.style.getPropertyValue('--reveal-delay') || '0ms';
      const delayMs = parseInt(rawDelay, 10) || 0;

      el.classList.add('revealed');
      spawnRevealBeam(el);
      decodeMatrixElement(el, Math.min(delayMs, 200));

      // Pulse Matrix rain background on scroll reveal
      const now = performance.now();
      if (this.vfx && typeof this.vfx.triggerScrollSurge === 'function' && now - lastSurgeAt > 240) {
        lastSurgeAt = now;
        const rect = el.getBoundingClientRect();
        const cx = Math.max(80, Math.min(window.innerWidth - 80, rect.left + rect.width / 2));
        const cy = Math.max(80, Math.min(window.innerHeight - 80, rect.top + Math.min(rect.height / 2, 120)));
        this.vfx.triggerScrollSurge(cx, cy);
      }
    };

    const checkVisibleElements = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      revealEls.forEach(el => {
        if (el.classList.contains('revealed')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96 && rect.bottom > 0) {
          triggerReveal(el);
        }
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          triggerReveal(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

    revealEls.forEach(el => observer.observe(el));

    // Guarantee initial landing viewport & fast scroll fallback never leave elements hidden
    requestAnimationFrame(checkVisibleElements);
    window.addEventListener('load', checkVisibleElements);
    window.addEventListener('scroll', checkVisibleElements, { passive: true });
  }

  // --- Telemetry Numbers / Stats Counter ---
  setupStatsCounter() {
    const counters = document.querySelectorAll('.stat-number');
    let counted = false;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counted) {
          counted = true;
          counters.forEach(c => {
            const target = parseInt(c.getAttribute('data-target'), 10) || 0;
            const suffix = c.getAttribute('data-suffix') || '';
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 40));
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                c.textContent = target + suffix;
                clearInterval(timer);
              } else {
                c.textContent = current + suffix;
              }
            }, 30);
          });
        }
      });
    }, { threshold: 0.4 });

    const statsSec = document.querySelector('.hero-stats');
    if (statsSec) observer.observe(statsSec);
  }

  // --- Contact Form Handling ---
  setupContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const recipientEmail = 'kaul190905@gmail.com';
    const endpoint = `https://formsubmit.co/ajax/${recipientEmail}`;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btn = form.querySelector('.submit-btn');
      const feedback = document.getElementById('formFeedback');
      const originalText = btn.innerHTML;

      const name = (document.getElementById('userName')?.value || '').trim();
      const email = (document.getElementById('userEmail')?.value || '').trim();
      const subject = (document.getElementById('userSubject')?.value || '').trim();
      const message = (document.getElementById('userMessage')?.value || '').trim();

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!name || !emailPattern.test(email) || !subject || message.length < 5) {
        if (feedback) {
          feedback.textContent = 'Please enter your name, a valid email, a subject, and a message (at least 5 characters).';
          feedback.className = 'form-feedback error';
        }
        return;
      }

      this.audio.playDialClick();
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SENDING MESSAGE...';
      if (feedback) {
        feedback.textContent = '';
        feedback.className = 'form-feedback';
      }

      const showMailtoFallback = (reasonText) => {
        const mailSubject = encodeURIComponent(`[Portfolio] ${subject}`);
        const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        const mailtoHref = `mailto:${recipientEmail}?subject=${mailSubject}&body=${mailBody}`;

        btn.disabled = false;
        btn.innerHTML = originalText;
        btn.classList.remove('btn-success');

        if (feedback) {
          feedback.className = 'form-feedback warning';
          feedback.innerHTML = '';

          const msgSpan = document.createElement('span');
          msgSpan.textContent = reasonText;
          feedback.appendChild(msgSpan);

          const actions = document.createElement('div');
          actions.className = 'feedback-actions';

          const mailLink = document.createElement('a');
          mailLink.href = mailtoHref;
          mailLink.className = 'feedback-action-btn';
          mailLink.innerHTML = '<i class="fas fa-envelope-open-text"></i> Open Email App';

          const copyBtn = document.createElement('button');
          copyBtn.type = 'button';
          copyBtn.className = 'feedback-action-btn';
          copyBtn.innerHTML = `<i class="fas fa-copy"></i> Copy ${recipientEmail}`;
          copyBtn.addEventListener('click', async () => {
            try {
              await navigator.clipboard.writeText(recipientEmail);
              copyBtn.innerHTML = '<i class="fas fa-check"></i> Email Copied!';
            } catch {
              copyBtn.textContent = recipientEmail;
            }
          });

          actions.appendChild(mailLink);
          actions.appendChild(copyBtn);
          feedback.appendChild(actions);
        }
      };

      try {
        if (window.location.protocol === 'file:') {
          showMailtoFallback('Direct web delivery requires a web server. Use your email app or copy my address below:');
          return;
        }

        const payload = { name, email, subject, message };
        let delivered = false;
        let activationRequired = false;

        // 1. Primary: Same-origin Vercel Serverless endpoint (/api/contact)
        try {
          const apiRes = await fetch('/api/contact', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
          });

          if (apiRes.ok) {
            const apiData = await apiRes.json().catch(() => ({}));
            if (apiData.ok) {
              delivered = true;
            }
          } else if (apiRes.status !== 404 && apiRes.status !== 405) {
            const apiErr = await apiRes.json().catch(() => ({}));
            if (apiErr.activationRequired) {
              activationRequired = true;
            }
          }
        } catch {
          // Fall through to client-side FormData relay if /api/contact is unavailable
        }

        // 2. Secondary fallback for purely static hosts (GitHub Pages / Live Server)
        if (!delivered && !activationRequired) {
          const formData = new FormData();
          formData.append('name', name);
          formData.append('email', email);
          formData.append('_replyto', email);
          formData.append('_subject', `Portfolio Inquiry: ${subject}`);
          formData.append('subject', subject);
          formData.append('message', message);
          formData.append('_template', 'table');

          const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: formData
          });

          const result = await response.json().catch(() => ({}));
          if (!response.ok || result.success === false || result.success === 'false') {
            if (/activat/i.test(String(result.message || ''))) {
              activationRequired = true;
            } else {
              throw new Error(result.message || 'Submission service returned an error.');
            }
          } else {
            delivered = true;
          }
        }

        if (activationRequired) {
          showMailtoFallback(`One-time form activation was sent to ${recipientEmail}. Click "Activate Form" in your inbox, or use the quick options below:`);
          return;
        }

        if (!delivered) {
          throw new Error('Delivery failed.');
        }

        this.audio.playActivate();
        this.triggerFlash();
        btn.innerHTML = '<i class="fas fa-check-circle"></i> MESSAGE SENT!';
        btn.classList.add('btn-success');

        if (feedback) {
          feedback.textContent = `Thank you! Your message has been sent to ${recipientEmail}. I will get back to you soon.`;
          feedback.className = 'form-feedback success';
        }

        form.reset();

        setTimeout(() => {
          btn.disabled = false;
          btn.innerHTML = originalText;
          btn.classList.remove('btn-success');
          if (feedback) {
            feedback.className = 'form-feedback';
            feedback.textContent = '';
          }
        }, 5000);
      } catch (err) {
        showMailtoFallback('Could not reach mail relay directly. Click below to send via your email app or copy my address:');
      }
    });
  }

  // --- Resume Fallback ---
  setupResumeFallback() {
    const links = document.querySelectorAll('a[href="resume.pdf"]');
    links.forEach(l => {
      l.addEventListener('click', async (e) => {
        try {
          const res = await fetch('resume.pdf', { method: 'HEAD' });
          if (!res.ok) {
            e.preventDefault();
            alert("Notice: Please place 'resume.pdf' in the portfolio directory to enable direct download. Redirecting to Contact section!");
            const contact = document.getElementById('contact');
            if (contact) contact.scrollIntoView({ behavior: 'smooth' });
          }
        } catch (err) {
          // Allow default download attempt
        }
      });
    });
  }
}

// Instantiate on DOM readiness
document.addEventListener('DOMContentLoaded', () => {
  window.omnitrixApp = new OmnitrixPortfolio();
});
