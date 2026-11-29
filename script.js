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
    if (this.ripples.length > 5) return;
    this.ripples.push({
      x: cx,
      y: cy,
      radius: 8,
      maxRadius: Math.max(this.canvas.width, this.canvas.height) * 0.45,
      speed: 13,
      alpha: 1.0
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

  // --- Continuous Rotating Single-Skill Showcase ---
  setupSkillsShowcase() {
    const container = document.getElementById('skillsRotatorModule');
    const contentArea = document.getElementById('skillsActiveCardContent');
    const counterEl = document.getElementById('skillDomainCounter');
    const modePill = document.getElementById('rotatorModePill');
    const progressBar = document.getElementById('skillsProgressBar');
    const prevBtn = document.getElementById('prevSkillDomainBtn');
    const nextBtn = document.getElementById('nextSkillDomainBtn');
    const tabBtns = document.querySelectorAll('.domain-tab-btn');
    const dotPips = document.querySelectorAll('.indicator-dot');

    if (!container || !contentArea) return;

    const skillDomains = [
      {
        id: '01',
        tier: 'Client Architecture',
        tierIcon: 'fa-solid fa-code',
        title: 'Frontend Development & Modern Web',
        description: 'Architecting responsive, high-performance web applications using modern component ecosystems, type-safe data contracts, and fluid state management.',
        skills: [
          { name: 'React.js', icon: 'fa-brands fa-react', iconColor: '#61DAFB', desc: 'Component Architecture, Custom Hooks & Context', tag: 'MODERN SPA' },
          { name: 'TypeScript', icon: 'fa-solid fa-code', iconColor: '#3178C6', desc: 'Static Typing, Interfaces & Scalable Contracts', tag: 'TYPE SAFETY' },
          { name: 'Next.js', icon: 'fa-solid fa-bolt', iconColor: '#ffffff', desc: 'Server-Side Rendering, App Router & Static Gen', tag: 'SSR / SSG' },
          { name: 'JavaScript (ES6+)', icon: 'fa-brands fa-js', iconColor: '#F7DF1E', desc: 'Async / Await, Promises & Functional Patterns', tag: 'CORE LOGIC' },
          { name: 'Tailwind CSS & SCSS', icon: 'fa-brands fa-css3-alt', iconColor: '#38BDF8', desc: 'Utility-First Systems & Responsive Layouts', tag: 'DESIGN SYSTEMS' },
          { name: 'HTML5 & Semantic Web', icon: 'fa-brands fa-html5', iconColor: '#E34F26', desc: 'Accessible Markup, SEO & Semantic Structure', tag: 'STANDARDS' },
          { name: 'State Management', icon: 'fa-solid fa-layer-group', iconColor: '#764ABC', desc: 'Redux Toolkit, Context API & Reactive Stores', tag: 'GLOBAL STATE' },
          { name: 'Responsive UI/UX', icon: 'fa-solid fa-wand-magic-sparkles', iconColor: '#00ff66', desc: 'Mobile-First Adaptation & Fluid Transitions', tag: 'ADAPTIVE UX' }
        ]
      },
      {
        id: '02',
        tier: 'Server & Services',
        tierIcon: 'fa-solid fa-server',
        title: 'Backend Engineering & Distributed Systems',
        description: 'Engineering robust server-side architectures, high-throughput RESTful APIs, event-driven pipelines, and secure authentication protocols.',
        skills: [
          { name: 'Node.js & Express.js', icon: 'fa-brands fa-node-js', iconColor: '#68A063', desc: 'Asynchronous Event Loop & High-Throughput APIs', tag: 'RUNTIME & APIS' },
          { name: 'Python & FastAPI', icon: 'fa-brands fa-python', iconColor: '#3776AB', desc: 'Microservices, Data Scripts & Async Routing', tag: 'BACKEND SERVICES' },
          { name: 'Java & OOP Architecture', icon: 'fa-brands fa-java', iconColor: '#f89820', desc: 'Object-Oriented Design & Desktop Application Logic', tag: 'ENTERPRISE OOP' },
          { name: 'C Language', icon: 'fa-solid fa-c', iconColor: '#00599C', desc: 'Low-Level Memory Management & Systems Programming', tag: 'SYSTEMS CODE' },
          { name: 'RESTful API Engineering', icon: 'fa-solid fa-network-wired', iconColor: '#00ff66', desc: 'Stateless Endpoints, CRUD Operations & Status Protocols', tag: 'API PROTOCOLS' },
          { name: 'Microservices Design', icon: 'fa-solid fa-cubes', iconColor: '#00E5FF', desc: 'Decoupled Service Boundaries & Inter-Service Messaging', tag: 'DISTRIBUTED' },
          { name: 'Authentication & Security', icon: 'fa-solid fa-shield-halved', iconColor: '#5dff2e', desc: 'JWT Tokens, OAuth2 Handshakes & Role-Based Access', tag: 'SECURE AUTH' },
          { name: 'WebSockets & Event Streams', icon: 'fa-solid fa-bolt-lightning', iconColor: '#F7DF1E', desc: 'Real-Time Bi-Directional Feeds & Event Pipelines', tag: 'REAL-TIME' }
        ]
      },
      {
        id: '03',
        tier: 'Data Storage',
        tierIcon: 'fa-solid fa-database',
        title: 'Database Architecture & High-Speed Caching',
        description: 'Structuring normalized relational schemas, NoSQL document clusters, query execution plans, and fast in-memory key-value caching.',
        skills: [
          { name: 'PostgreSQL', icon: 'fa-solid fa-database', iconColor: '#336791', desc: 'Complex Joins, Window Functions & CTE Execution', tag: 'RELATIONAL SQL' },
          { name: 'MySQL', icon: 'fa-solid fa-table', iconColor: '#00758F', desc: 'ACID Transactions, Table Indexing & Referential Integrity', tag: 'ACID STORAGE' },
          { name: 'MongoDB', icon: 'fa-solid fa-leaf', iconColor: '#47A248', desc: 'Document Modeling, Aggregation Pipelines & Sharding', tag: 'NOSQL CLUSTERS' },
          { name: 'Redis Cache', icon: 'fa-solid fa-memory', iconColor: '#DC382D', desc: 'In-Memory Key-Value Caching, Pub/Sub & Session Storage', tag: 'FAST CACHING' },
          { name: 'Schema Design & 3NF', icon: 'fa-solid fa-diagram-project', iconColor: '#00ff66', desc: 'Normalization, Entity Relationships & Foreign Keys', tag: 'DATA MODELING' },
          { name: 'Query Optimization', icon: 'fa-solid fa-gauge-high', iconColor: '#FFA116', desc: 'Index Profiling, Query Execution Plans & Latency Trimming', tag: 'PERFORMANCE' },
          { name: 'Data Integrity & Migrations', icon: 'fa-solid fa-lock', iconColor: '#5dff2e', desc: 'Safe Migration Scripts, Constraints & Schema Versioning', tag: 'INTEGRITY' },
          { name: 'ORM & Data Access', icon: 'fa-solid fa-bezier-curve', iconColor: '#68A063', desc: 'Type-Safe ORM Mappings, Query Builders & DB Clients', tag: 'DATA ACCESS' }
        ]
      },
      {
        id: '04',
        tier: 'Cloud & Infrastructure',
        tierIcon: 'fa-solid fa-cloud',
        title: 'DevOps, Cloud Platforms & CI/CD Automation',
        description: 'Streamlining automated delivery pipelines, containerizing applications with Docker, and provisioning resilient cloud deployment environments.',
        skills: [
          { name: 'Docker & Containers', icon: 'fa-brands fa-docker', iconColor: '#2496ED', desc: 'Multi-Stage Dockerfiles, Isolation & Composition', tag: 'CONTAINERIZATION' },
          { name: 'CI/CD Pipelines', icon: 'fa-solid fa-infinity', iconColor: '#2088FF', desc: 'GitHub Actions Automated Testing, Linting & Build Workflows', tag: 'CONTINUOUS INTEGRATION' },
          { name: 'Linux & Shell Scripting', icon: 'fa-brands fa-linux', iconColor: '#FCC624', desc: 'Bash Scripting, Permissions, Processes & Sysadmin', tag: 'UNIX SYSTEMS' },
          { name: 'Cloud Deployments', icon: 'fa-solid fa-cloud', iconColor: '#FF9900', desc: 'Vercel, AWS EC2 / S3, Render & Cloudflare Edge', tag: 'CLOUD HOSTING' },
          { name: 'Git Version Control', icon: 'fa-brands fa-git-alt', iconColor: '#F05032', desc: 'Git Flow, Trunk-Based Development, Rebase & Hooks', tag: 'VERSION CONTROL' },
          { name: 'Reverse Proxies & Nginx', icon: 'fa-solid fa-server', iconColor: '#009639', desc: 'Routing, SSL Certificates, Gzip Compression & Load Proxy', tag: 'WEB PROXIES' },
          { name: 'Environment Security', icon: 'fa-solid fa-key', iconColor: '#5dff2e', desc: 'Isolated Secrets, Environment Variables & Config Walls', tag: 'APP SECURITY' },
          { name: 'Runtime Health & Monitoring', icon: 'fa-solid fa-chart-line', iconColor: '#00ff66', desc: 'Structured Logging, Metrics & Error Tracking', tag: 'OBSERVABILITY' }
        ]
      },
      {
        id: '05',
        tier: 'Computer Science Core',
        tierIcon: 'fa-solid fa-microchip',
        title: 'Algorithms, Data Structures & System Architecture',
        description: 'Solving complex computational problems with optimized algorithmic efficiency, robust data structures, and maintainable software patterns.',
        skills: [
          { name: 'Data Structures', icon: 'fa-solid fa-sitemap', iconColor: '#00ff66', desc: 'Trees, Graphs, Hash Maps, Stacks, Queues & Heaps', tag: 'CORE CS' },
          { name: 'Algorithmic Optimization', icon: 'fa-solid fa-microchip', iconColor: '#5dff2e', desc: 'Dynamic Programming, Binary Search, DFS/BFS & Greedy', tag: 'EFFICIENCY' },
          { name: 'System Design Fundamentals', icon: 'fa-solid fa-network-wired', iconColor: '#61DAFB', desc: 'Horizontal Scaling, Caching Layers & Load Distribution', tag: 'SCALABILITY' },
          { name: 'Object-Oriented Design', icon: 'fa-solid fa-cube', iconColor: '#f89820', desc: 'SOLID Principles, Design Patterns & Encapsulation', tag: 'ARCHITECTURE' },
          { name: 'Big-O Complexity Analysis', icon: 'fa-solid fa-calculator', iconColor: '#FFA116', desc: 'Time & Space Complexity Benchmarks & Optimization', tag: 'COMPUTATION' },
          { name: 'Test-Driven Development', icon: 'fa-solid fa-vial-circle-check', iconColor: '#47A248', desc: 'Unit Testing, Integration Verification & Test Suites', tag: 'SOFTWARE QA' },
          { name: 'Competitive Problem Solving', icon: 'fa-solid fa-brain', iconColor: '#DC382D', desc: 'High-Pressure Hackathon Logic & Rapid Algorithm Prototyping', tag: 'HACKATHONS' },
          { name: 'Clean Code & Refactoring', icon: 'fa-solid fa-code-commit', iconColor: '#00ff66', desc: 'Readability, Modularity & Maintainable Architecture', tag: 'CODE QUALITY' }
        ]
      },
      {
        id: '06',
        tier: 'Productivity & Tooling',
        tierIcon: 'fa-solid fa-toolbox',
        title: 'Developer Tooling, UI/UX Prototyping & Workflow',
        description: 'Utilizing modern developer environments, interface prototyping suites, API inspection platforms, and collaborative engineering pipelines.',
        skills: [
          { name: 'Figma UI/UX Prototyping', icon: 'fa-brands fa-figma', iconColor: '#F24E1E', desc: 'Wireframing, High-Fidelity Mockups & Interactive Prototypes', tag: 'UI/UX DESIGN' },
          { name: 'VS Code & Dev Environment', icon: 'fa-solid fa-code', iconColor: '#007ACC', desc: 'Debugger Breakpoints, Custom Tooling & Linting Config', tag: 'IDE WORKFLOW' },
          { name: 'Postman & API Client Testing', icon: 'fa-solid fa-paper-plane', iconColor: '#FF6C37', desc: 'Mock Servers, Automated Endpoint Tests & Header Auth', tag: 'API TESTING' },
          { name: 'Godot Engine', icon: 'fa-solid fa-gamepad', iconColor: '#478CBF', desc: '2D/3D Node Hierarchy, Physics & Game Logic Scripting', tag: 'SIMULATION' },
          { name: 'NPM & Modern Bundlers', icon: 'fa-brands fa-npm', iconColor: '#CB3837', desc: 'Vite, Webpack, Package Scripts & Dependency Audits', tag: 'BUILD TOOLS' },
          { name: 'GitHub Collaboration & PRs', icon: 'fa-brands fa-github', iconColor: '#ffffff', desc: 'Pull Requests, Code Review Etiquette & Issue Tracking', tag: 'TEAM WORKFLOW' },
          { name: 'Browser DevTools Profiling', icon: 'fa-brands fa-chrome', iconColor: '#4285F4', desc: 'Network Waterfalls, Memory Profiling & DOM Performance', tag: 'PERFORMANCE' },
          { name: 'Agile & Rapid Sprints', icon: 'fa-solid fa-list-check', iconColor: '#00ff66', desc: 'Iterative Delivery, Milestone Tracking & Fast Turnaround', tag: 'EXECUTION' }
        ]
      }
    ];

    let currentIndex = 0;
    const ROTATION_INTERVAL = 4500; // 4.5s per domain
    let isPaused = false;
    let elapsed = 0;
    let lastTimestamp = performance.now();

    const renderDomain = (index, isManual = false) => {
      currentIndex = index;
      const domain = skillDomains[currentIndex];

      if (counterEl) {
        counterEl.textContent = `${domain.id} / 06`;
      }

      // Update tabs
      tabBtns.forEach((btn, idx) => {
        const isActive = idx === currentIndex;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      // Update indicator dots
      dotPips.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });

      // Build HTML
      const skillsHtml = domain.skills.map(skill => `
        <div class="domain-skill-pill">
          <div class="skill-pill-left">
            <div class="skill-icon-wrap">
              <i class="${skill.icon}" style="color: ${skill.iconColor};"></i>
            </div>
            <div class="skill-info">
              <span class="skill-title">${skill.name}</span>
              <span class="skill-desc">${skill.desc}</span>
            </div>
          </div>
          <span class="skill-level-badge">${skill.tag}</span>
        </div>
      `).join('');

      contentArea.innerHTML = `
        <div class="domain-card-header">
          <div class="domain-badge-row">
            <span class="domain-code-id">DOMAIN // ${domain.id}</span>
            <span class="domain-tier-tag"><i class="${domain.tierIcon}"></i> ${domain.tier}</span>
          </div>
          <h3 class="domain-title">${domain.title}</h3>
          <p class="domain-desc">${domain.description}</p>
        </div>
        <div class="domain-skills-grid">
          ${skillsHtml}
        </div>
      `;

      // Trigger animation restart
      contentArea.style.animation = 'none';
      contentArea.offsetHeight; // trigger reflow
      contentArea.style.animation = 'domainFadeIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards';

      // Reset progress
      elapsed = 0;
      if (progressBar) {
        progressBar.style.width = '0%';
      }

      if (isManual && this.audio) {
        this.audio.playDialClick();
      }
    };

    // Render initial domain
    renderDomain(0);

    // Continuous Animation Loop via requestAnimationFrame
    const loop = (timestamp) => {
      const delta = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      if (!isPaused) {
        elapsed += delta;
        const progressPct = Math.min((elapsed / ROTATION_INTERVAL) * 100, 100);
        if (progressBar) {
          progressBar.style.width = `${progressPct.toFixed(1)}%`;
        }

        if (elapsed >= ROTATION_INTERVAL) {
          currentIndex = (currentIndex + 1) % skillDomains.length;
          renderDomain(currentIndex);
        }
      }

      requestAnimationFrame(loop);
    };

    requestAnimationFrame(loop);

    // Tab buttons click handler
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        if (!isNaN(idx) && idx !== currentIndex) {
          renderDomain(idx, true);
        }
      });
    });

    // Indicator dots click handler
    dotPips.forEach(dot => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.getAttribute('data-index'), 10);
        if (!isNaN(idx) && idx !== currentIndex) {
          renderDomain(idx, true);
        }
      });
    });

    // Nav Arrows
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const prevIdx = (currentIndex - 1 + skillDomains.length) % skillDomains.length;
        renderDomain(prevIdx, true);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const nextIdx = (currentIndex + 1) % skillDomains.length;
        renderDomain(nextIdx, true);
      });
    }

    // Hover pause / resume handling
    container.addEventListener('mouseenter', () => {
      isPaused = true;
      if (modePill) {
        modePill.classList.add('paused');
        modePill.innerHTML = '<i class="fas fa-pause"></i> PAUSED (HOVER)';
      }
    });

    container.addEventListener('mouseleave', () => {
      isPaused = false;
      lastTimestamp = performance.now();
      if (modePill) {
        modePill.classList.remove('paused');
        modePill.innerHTML = '<i class="fas fa-arrows-rotate fa-spin-pulse"></i> AUTO-ROTATING';
      }
    });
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
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SENDING MESSAGE...';

      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check-circle"></i> MESSAGE SENT!';
        btn.classList.add('btn-success');

        if (feedback) {
          feedback.textContent = "Thank you! Your message has been sent successfully. I will get back to you soon.";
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
