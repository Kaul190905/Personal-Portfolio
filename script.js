/**
 * Sakthi S - Ben 10 Omnitrix Experience & Developer Portfolio Engine
 * Inspired by: kushalnaidu246/ben10-portfolio-site
 * 
 * Features:
 * - High-Performance Galvanic Canvas VFX (Energy Codons, Circuit Filaments & Shockwaves)
 * - Pure Web Audio API Omnitrix Synthesizer (Mechanical Dial Clicks & Activation Hums)
 * - Transformation Flash Trigger
 * - Real-time 3D Card Tilt with Holographic Spotlight Glare
 * - Dynamic Omnitrix Role Typing
 * - Interactive Plumber Mission Filtering
 * - Smooth HUD Navigation & Mobile Drawer
 * - Circular SVG Omnitrix Back-to-Top Progress
 */

// ============================================================================
// OMNITRIX AUDIO SYNTHESIZER (Pure Web Audio API - Zero External Audio Files)
// ============================================================================
class OmnitrixAudioEngine {
  constructor() {
    this.ctx = null;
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
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('omnitrix_audio_enabled', this.enabled ? 'true' : 'false');
    if (this.enabled) {
      this.playDialClick();
    }
    return this.enabled;
  }

  // Mechanical Dial Click on bezel rotation or filter change
  playDialClick() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'square';
      osc.frequency.setValueAtTime(850, t);
      osc.frequency.exponentialRampToValueAtTime(140, t + 0.045);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1300, t);
      filter.Q.setValueAtTime(3.5, t);

      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.05);
    } catch (e) {
      // AudioContext not allowed before user gesture
    }
  }

  // Omnitrix Pop-up Activation sound
  playActivate() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;

      // Primary rising energetic tone
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, t);
      osc.frequency.exponentialRampToValueAtTime(880, t + 0.22);
      osc.frequency.exponentialRampToValueAtTime(1100, t + 0.38);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.25, t + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);

      // Sub-bass thump
      const subOsc = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      subOsc.type = 'triangle';
      subOsc.frequency.setValueAtTime(120, t);
      subOsc.frequency.exponentialRampToValueAtTime(45, t + 0.3);

      subGain.gain.setValueAtTime(0.2, t);
      subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      subOsc.connect(subGain);
      subGain.connect(this.ctx.destination);

      osc.start(t);
      subOsc.start(t);
      osc.stop(t + 0.5);
      subOsc.stop(t + 0.35);
    } catch (e) {
      // Silently handle audio restriction
    }
  }
}

// ============================================================================
// GALVANIC CANVAS VFX ENGINE (Interactive Energy Sparks & Shockwaves)
// ============================================================================
class GalvanicParticleEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.particles = [];
    this.shockwaves = [];
    this.mouse = { x: null, y: null, radius: 180 };
    this.colors = ['#00ff66', '#39ff14', '#5dff2e', '#00e5a3', '#a4ffd0'];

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
      this.addShockwave(e.clientX, e.clientY);
    });

    this.createParticles();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createParticles() {
    this.particles = [];
    const count = Math.min(Math.floor((window.innerWidth * window.innerHeight) / 14000), 85);

    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 1.1,
        vy: (Math.random() - 0.5) * 1.1,
        size: Math.random() * 2.2 + 1,
        baseColor: this.colors[Math.floor(Math.random() * this.colors.length)],
        alpha: Math.random() * 0.7 + 0.3
      });
    }
  }

  addShockwave(cx, cy) {
    if (this.shockwaves.length > 6) return;
    this.shockwaves.push({
      x: cx,
      y: cy,
      radius: 5,
      maxRadius: Math.max(window.innerWidth, window.innerHeight) * 0.4,
      alpha: 0.85,
      speed: 12
    });

    // Push nearby particles outward
    const force = 9;
    this.particles.forEach(p => {
      const dx = p.x - cx;
      const dy = p.y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 260 && dist > 0) {
        const angle = Math.atan2(dy, dx);
        p.vx += Math.cos(angle) * (force * (1 - dist / 260));
        p.vy += Math.sin(angle) * (force * (1 - dist / 260));
      }
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    const connectDist = 120;
    const mouseConnectDist = 180;

    // Draw Shockwaves
    for (let s = this.shockwaves.length - 1; s >= 0; s--) {
      const sw = this.shockwaves[s];
      sw.radius += sw.speed;
      sw.alpha *= 0.94;

      this.ctx.beginPath();
      this.ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      this.ctx.strokeStyle = `rgba(0, 255, 102, ${sw.alpha})`;
      this.ctx.lineWidth = 2.5;
      this.ctx.stroke();

      if (sw.alpha < 0.03 || sw.radius > sw.maxRadius) {
        this.shockwaves.splice(s, 1);
      }
    }

    // Update & Render Particles
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      p.x += p.vx;
      p.y += p.vy;

      // Friction damping
      p.vx *= 0.99;
      p.vy *= 0.99;

      // Ambient drift
      if (Math.abs(p.vx) < 0.2) p.vx += (Math.random() - 0.5) * 0.1;
      if (Math.abs(p.vy) < 0.2) p.vy += (Math.random() - 0.5) * 0.1;

      // Screen boundary bounce
      if (p.x < 0) { p.x = 0; p.vx *= -1; }
      if (p.x > this.canvas.width) { p.x = this.canvas.width; p.vx *= -1; }
      if (p.y < 0) { p.y = 0; p.vy *= -1; }
      if (p.y > this.canvas.height) { p.y = this.canvas.height; p.vy *= -1; }

      // Mouse Galvanic Connection
      if (this.mouse.x !== null && this.mouse.y !== null) {
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouseConnectDist) {
          const alpha = 1 - dist / mouseConnectDist;
          this.ctx.strokeStyle = `rgba(0, 255, 102, ${alpha * 0.65})`;
          this.ctx.lineWidth = 1.4;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(this.mouse.x, this.mouse.y);
          this.ctx.stroke();

          // Magnetic pull toward cursor
          p.vx += (dx / dist) * 0.04;
          p.vy += (dy / dist) * 0.04;
        }
      }

      // Inter-particle Galvanic Filaments
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectDist) {
          const alpha = 1 - dist / connectDist;
          this.ctx.strokeStyle = `rgba(0, 255, 102, ${alpha * 0.28})`;
          this.ctx.lineWidth = 0.8;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.stroke();
        }
      }

      // Draw Energy Node
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = p.baseColor;
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = '#00ff66';
      this.ctx.fill();
      this.ctx.shadowBlur = 0;
    }

    requestAnimationFrame(() => this.animate());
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
        audioBtn.title = this.audio.enabled ? 'Mute Omnitrix Sound FX' : 'Enable Omnitrix Sound FX';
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

    // Attach click audio triggers to interactive CTA buttons
    document.querySelectorAll('.btn-primary, .nav-resume-btn, .btn-view-work').forEach(btn => {
      btn.addEventListener('click', () => {
        this.audio.playActivate();
        this.triggerFlash();
      });
    });

    // Dial click on navigation and filter clicks
    document.querySelectorAll('nav a, .filter-btn, .mobile-nav a, .omni-pip, .omni-nav-arrow').forEach(el => {
      el.addEventListener('click', () => {
        this.audio.playDialClick();
      });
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

  // --- Canvas VFX ---
  setupVFX() {
    const canvas = document.getElementById('vfx-canvas');
    if (canvas) {
      this.vfx = new GalvanicParticleEngine(canvas);
    }
  }

  // --- Dynamic Role Typing ---
  setupTypingEffect() {
    const target = document.getElementById('typingRole');
    if (!target) return;

    const roles = [
      'Full Stack Developer',
      'Galvanic UI/UX (Upgrade) Engineer',
      'Grey Matter Problem Solver',
      'Plumber Hackathon Strike Lead',
      'Game Dev & Simulation Creator'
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

  // --- Interactive Omnitrix Project Showcase ---
  setupOmnitrixProjectShowcase() {
    const projects = [
      {
        id: 'aura-hackathon',
        number: '01',
        meta: 'MISSION 01 // CAPGEMINI HACKATHON PROTOCOL',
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
        meta: 'MISSION 02 // FULL-STACK ARCHITECTURE',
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
        meta: 'MISSION 03 // EVALUATION ENGINE',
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
        meta: 'MISSION 04 // RIPJAWS MARINE PROTOCOL',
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
        meta: 'MISSION 05 // SYSTEMS & RELATIONAL DB',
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
        meta: 'MISSION 06 // GALVANIC WEB PORTAL',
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
        meta: 'MISSION 07 // GIG ECONOMY PLATFORM',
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
        meta: 'MISSION 08 // DIGITAL STOREFRONT',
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

    const renderProject = (idx, direction = 'next') => {
      const p = projects[idx];
      if (!p) return;

      currentIndex = idx;
      rotationAngle += (direction === 'prev' ? -90 : 90);

      // Audio feedback & flash
      this.audio.playDialClick();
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
        telemetryStatus.textContent = `DIAL LOCKED // MISSION ${p.number} OF 0${projects.length}`;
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

    // Initial render
    renderProject(0);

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

  // --- Scroll Reveal Animations ---
  setupScrollAnimations() {
    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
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

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn = form.querySelector('.submit-btn');
      const feedback = document.getElementById('formFeedback');
      const originalText = btn.innerHTML;

      this.audio.playActivate();
      this.triggerFlash();

      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> TRANSMITTING COMM SIGNAL...';

      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check-circle"></i> TRANSMISSION CONFIRMED!';
        btn.classList.add('btn-success');

        if (feedback) {
          feedback.textContent = "SIGNAL RECEIVED // PLUMBER COMM LINK ESTABLISHED WITH SAKTHI S";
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
        }, 4500);
      }, 1300);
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
            alert("OMNITRIX NOTICE: Place 'resume.pdf' in the portfolio root directory to enable direct download. Redirecting to Comm Link!");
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
