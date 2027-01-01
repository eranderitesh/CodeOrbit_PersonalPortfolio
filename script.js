/* ============================================================
   Ritesh Vishal Erande — Personal Portfolio Script
   Pure Vanilla JavaScript (ES6+) • Zero Dependencies
   ============================================================ */

/* ---------- 1. Easy Customization Config ----------
   Update your personal details once here and they sync
   across the Hero, About, Contact, Footer, and Resume.
   ---------------------------------------------------- */
const PROFILE_CONFIG = {
  name: "Ritesh Vishal Erande",
  email: "eranderitesh13@gmail.com",
  location: "Pune, Maharashtra 410512",
  githubUrl: "https://github.com/eranderitesh",
  githubLabel: "github.com/eranderitesh",
  linkedinUrl: "https://www.linkedin.com/in/ritesh-erande-6ba666400",
  linkedinLabel: "linkedin.com/in/ritesh-erande-6ba666400",
  internshipId: "COT/IND1/57777",
  batch: "IND1",
};

const ROLES = [
  "Full Stack Developer",
  "Java Full Stack Learner",
  "Frontend UI Builder",
  "Node.js API Learner",
];

/* Interactive Hero Code Editor Tabs */
const CODE_SNIPPETS = {
  profile: {
    lang: "JavaScript",
    raw: `// Developer Profile
const developer = {
  name: "Ritesh Vishal Erande",
  education: "B.Sc. CS (Final Year), SPPU - 2027",
  role: "Full Stack Dev Intern @ CodeOrbit Tech",
  location: "Pune, Maharashtra 410512",
  learning: "Java Full Stack",
  focus: ["HTML5", "CSS3", "JavaScript", "Node.js"],
  openToWork: true,
};`,
    html: `<span class="tok-cmt">// Developer Profile</span>
<span class="tok-kw">const</span> developer = {
  <span class="tok-key">name</span>: <span class="tok-str">"Ritesh Vishal Erande"</span>,
  <span class="tok-key">education</span>: <span class="tok-str">"B.Sc. CS (Final Year), SPPU - 2027"</span>,
  <span class="tok-key">role</span>: <span class="tok-str">"Full Stack Dev Intern @ CodeOrbit Tech"</span>,
  <span class="tok-key">location</span>: <span class="tok-str">"Pune, Maharashtra 410512"</span>,
  <span class="tok-key">learning</span>: <span class="tok-str">"Java Full Stack"</span>,
  <span class="tok-key">focus</span>: [<span class="tok-str">"HTML5"</span>, <span class="tok-str">"CSS3"</span>, <span class="tok-str">"JavaScript"</span>, <span class="tok-str">"Node.js"</span>],
  <span class="tok-key">openToWork</span>: <span class="tok-num">true</span>,
};`,
  },
  stack: {
    lang: "JSON",
    raw: `{
  "frontend": ["HTML5", "CSS3", "ES6+ JS", "Responsive UI"],
  "backend": ["Node.js", "Express.js", "REST APIs"],
  "learning": ["Java Full Stack"],
  "storage": ["localStorage", "JSON Files"],
  "tools": ["Git", "GitHub", "VS Code", "Postman"]
}`,
    html: `{
  <span class="tok-key">"frontend"</span>: [<span class="tok-str">"HTML5"</span>, <span class="tok-str">"CSS3"</span>, <span class="tok-str">"ES6+ JS"</span>, <span class="tok-str">"Responsive UI"</span>],
  <span class="tok-key">"backend"</span>: [<span class="tok-str">"Node.js"</span>, <span class="tok-str">"Express.js"</span>, <span class="tok-str">"REST APIs"</span>],
  <span class="tok-key">"learning"</span>: [<span class="tok-str">"Java Full Stack"</span>],
  <span class="tok-key">"storage"</span>: [<span class="tok-str">"localStorage"</span>, <span class="tok-str">"JSON Files"</span>],
  <span class="tok-key">"tools"</span>: [<span class="tok-str">"Git"</span>, <span class="tok-str">"GitHub"</span>, <span class="tok-str">"VS Code"</span>, <span class="tok-str">"Postman"</span>]
}`,
  },
  internship: {
    lang: "Markdown",
    raw: `# CodeOrbit Tech — Batch IND1
Duration : 1.5 Months (2 Jan – 15 Feb 2027)
Track    : Full Stack Development (4/4 Done!)

[x] Task 1: Personal Portfolio Website
[x] Task 2: TaskFlow — To-Do List Web App
[x] Task 3: NotesFlow — Simple REST API
[x] Task 4: AuthShield — User Authentication`,
    html: `<span class="tok-key"># CodeOrbit Tech — Batch IND1</span>
<span class="tok-cmt">Duration :</span> <span class="tok-str">1.5 Months (2 Jan – 15 Feb 2027)</span>
<span class="tok-cmt">Track    :</span> <span class="tok-str">Full Stack Development (4/4 Done!)</span>

<span class="tok-str">[x]</span> Task 1: Personal Portfolio Website
<span class="tok-str">[x]</span> Task 2: TaskFlow — To-Do List Web App
<span class="tok-str">[x]</span> Task 3: NotesFlow — Simple REST API
<span class="tok-str">[x]</span> Task 4: AuthShield — User Authentication`,
  },
};

/* Skills Data */
const SKILLS = [
  {
    name: "HTML5 & Semantics",
    category: "frontend",
    levelLabel: "Strong",
    percent: 90,
    desc: "Accessible landmarks, forms, SEO metadata, and clean document structure.",
  },
  {
    name: "CSS3 & Responsive UI",
    category: "frontend",
    levelLabel: "Strong",
    percent: 86,
    desc: "Flexbox, CSS Grid, custom variables, animations, and mobile-first media queries.",
  },
  {
    name: "JavaScript (ES6+)",
    category: "frontend",
    levelLabel: "Proficient",
    percent: 80,
    desc: "DOM manipulation, event handling, modals, validation, and localStorage state.",
  },
  {
    name: "Java Full Stack",
    category: "backend",
    levelLabel: "Learning",
    percent: 62,
    desc: "Currently learning Java Full Stack development alongside core web fundamentals.",
  },
  {
    name: "Node.js",
    category: "backend",
    levelLabel: "Intermediate",
    percent: 70,
    desc: "Runtime fundamentals, file I/O with JSON, and building backend scripts.",
  },
  {
    name: "Express.js & REST APIs",
    category: "backend",
    levelLabel: "Intermediate",
    percent: 68,
    desc: "Routing, middleware, CRUD endpoints, status codes, and API testing.",
  },
  {
    name: "Auth & Security Basics",
    category: "backend",
    levelLabel: "Learning",
    percent: 60,
    desc: "Signup/login flows, password hashing concepts, and token/session handling.",
  },
  {
    name: "Git & GitHub",
    category: "tools",
    levelLabel: "Proficient",
    percent: 78,
    desc: "Version control, clear commit messages, branching, and README documentation.",
  },
  {
    name: "VS Code & DevTools",
    category: "tools",
    levelLabel: "Strong",
    percent: 85,
    desc: "Debugging layouts, inspecting responsiveness, network logs, and extensions.",
  },
  {
    name: "Postman API Client",
    category: "tools",
    levelLabel: "Intermediate",
    percent: 72,
    desc: "Testing GET, POST, PUT, and DELETE endpoints with structured JSON payloads.",
  },
];

/* Bespoke inline SVG thumbnails so every card looks crisp even offline */
function getProjectPreviewSVG(kind, suffix = "card") {
  const safeSuffix = escapeHTML(suffix);
  const svgs = {
    portfolio: `
      <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Portfolio UI wireframe preview">
        <defs>
          <linearGradient id="g-port-${safeSuffix}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#064e3b"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
        </defs>
        <rect width="400" height="180" fill="url(#g-port-${safeSuffix})"/>
        <rect x="28" y="22" width="344" height="136" rx="10" fill="#0b1120" stroke="#34d399" stroke-opacity="0.35"/>
        <rect x="44" y="36" width="60" height="8" rx="4" fill="#34d399"/>
        <rect x="260" y="36" width="28" height="8" rx="4" fill="#475569"/>
        <rect x="296" y="36" width="28" height="8" rx="4" fill="#475569"/>
        <rect x="332" y="36" width="24" height="8" rx="4" fill="#475569"/>
        <rect x="44" y="64" width="150" height="14" rx="5" fill="#f1f5f9"/>
        <rect x="44" y="86" width="120" height="8" rx="4" fill="#64748b"/>
        <rect x="44" y="100" width="95" height="8" rx="4" fill="#475569"/>
        <rect x="44" y="122" width="68" height="18" rx="5" fill="#10b981"/>
        <rect x="120" y="122" width="62" height="18" rx="5" fill="none" stroke="#475569"/>
        <rect x="234" y="62" width="122" height="78" rx="8" fill="#131d33" stroke="#1e293b"/>
        <circle cx="295" cy="92" r="16" fill="#10b981" fill-opacity="0.25" stroke="#34d399"/>
        <rect x="256" y="118" width="78" height="7" rx="3.5" fill="#38bdf8" fill-opacity="0.7"/>
      </svg>`,
    todo: `
      <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="To-Do list app preview">
        <defs>
          <linearGradient id="g-todo-${safeSuffix}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0c4a6e"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
        </defs>
        <rect width="400" height="180" fill="url(#g-todo-${safeSuffix})"/>
        <rect x="75" y="20" width="250" height="140" rx="12" fill="#0b1120" stroke="#38bdf8" stroke-opacity="0.35"/>
        <rect x="95" y="36" width="150" height="16" rx="5" fill="#1e293b"/>
        <rect x="252" y="36" width="53" height="16" rx="5" fill="#38bdf8"/>
        <rect x="95" y="66" width="210" height="22" rx="6" fill="#131d33"/>
        <circle cx="110" cy="77" r="6" fill="#10b981"/>
        <rect x="124" y="74" width="120" height="6" rx="3" fill="#94a3b8"/>
        <rect x="95" y="96" width="210" height="22" rx="6" fill="#131d33"/>
        <circle cx="110" cy="107" r="6" fill="none" stroke="#38bdf8" stroke-width="2"/>
        <rect x="124" y="104" width="142" height="6" rx="3" fill="#e2e8f0"/>
        <rect x="95" y="126" width="210" height="22" rx="6" fill="#131d33"/>
        <circle cx="110" cy="137" r="6" fill="none" stroke="#64748b" stroke-width="2"/>
        <rect x="124" y="134" width="104" height="6" rx="3" fill="#cbd5e1"/>
      </svg>`,
    api: `
      <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="REST API endpoints preview">
        <defs>
          <linearGradient id="g-api-${safeSuffix}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1e293b"/>
            <stop offset="100%" stop-color="#064e3b"/>
          </linearGradient>
        </defs>
        <rect width="400" height="180" fill="url(#g-api-${safeSuffix})"/>
        <rect x="44" y="24" width="312" height="132" rx="10" fill="#0b1120" stroke="#34d399" stroke-opacity="0.35"/>
        <rect x="64" y="42" width="44" height="18" rx="4" fill="#10b981" fill-opacity="0.25"/>
        <text x="86" y="55" text-anchor="middle" font-family="monospace" font-size="10" fill="#34d399" font-weight="700">GET</text>
        <rect x="118" y="47" width="140" height="8" rx="4" fill="#cbd5e1"/>
        <text x="334" y="55" text-anchor="end" font-family="monospace" font-size="10" fill="#34d399">200 OK</text>
        <rect x="64" y="70" width="44" height="18" rx="4" fill="#38bdf8" fill-opacity="0.22"/>
        <text x="86" y="83" text-anchor="middle" font-family="monospace" font-size="10" fill="#7dd3fc" font-weight="700">POST</text>
        <rect x="118" y="75" width="120" height="8" rx="4" fill="#94a3b8"/>
        <text x="334" y="83" text-anchor="end" font-family="monospace" font-size="10" fill="#7dd3fc">201</text>
        <rect x="64" y="98" width="44" height="18" rx="4" fill="#fbbf24" fill-opacity="0.2"/>
        <text x="86" y="111" text-anchor="middle" font-family="monospace" font-size="10" fill="#fbbf24" font-weight="700">PUT</text>
        <rect x="118" y="103" width="150" height="8" rx="4" fill="#94a3b8"/>
        <text x="334" y="111" text-anchor="end" font-family="monospace" font-size="10" fill="#34d399">200</text>
        <rect x="64" y="126" width="44" height="18" rx="4" fill="#f87171" fill-opacity="0.2"/>
        <text x="86" y="139" text-anchor="middle" font-family="monospace" font-size="10" fill="#f87171" font-weight="700">DEL</text>
        <rect x="118" y="131" width="110" height="8" rx="4" fill="#94a3b8"/>
        <text x="334" y="139" text-anchor="end" font-family="monospace" font-size="10" fill="#f87171">204</text>
      </svg>`,
    auth: `
      <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="User authentication lock preview">
        <defs>
          <linearGradient id="g-auth-${safeSuffix}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#312e81"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
        </defs>
        <rect width="400" height="180" fill="url(#g-auth-${safeSuffix})"/>
        <rect x="110" y="20" width="180" height="140" rx="14" fill="#0b1120" stroke="#818cf8" stroke-opacity="0.4"/>
        <path d="M188 62v-8a12 12 0 0 1 24 0v8" fill="none" stroke="#34d399" stroke-width="3" stroke-linecap="round"/>
        <rect x="178" y="60" width="44" height="30" rx="6" fill="#10b981" fill-opacity="0.22" stroke="#34d399" stroke-width="2"/>
        <circle cx="200" cy="75" r="4" fill="#34d399"/>
        <rect x="134" y="102" width="132" height="14" rx="4" fill="#1e293b"/>
        <rect x="134" y="122" width="132" height="14" rx="4" fill="#1e293b"/>
        <rect x="134" y="141" width="132" height="10" rx="5" fill="#10b981"/>
      </svg>`,
  };
  return svgs[kind] || svgs.portfolio;
}

/* Projects Data (aligned with CodeOrbit Tech Internship Tasks) */
const PROJECTS = [
  {
    id: "personal-portfolio",
    taskNumber: "Task 01",
    title: "Personal Portfolio Website",
    category: "Frontend",
    status: "Completed",
    preview: "portfolio",
    shortDesc:
      "A responsive, framework-free portfolio featuring dark/light theming, interactive code preview card, live project filtering, modals, and validated contact form.",
    fullDesc:
      "Built as Task 1 of the CodeOrbit Tech Full Stack Development Internship using pure HTML5, CSS3, and Vanilla JavaScript. Focused on visual polish, accessibility, performance, and zero external framework dependencies.",
    tech: ["HTML5", "CSS3", "JavaScript", "SVG", "localStorage"],
    features: [
      "Responsive layout tailored for desktop, tablet, and mobile screens",
      "Dark / Light theme switcher persisted via localStorage with zero flash",
      "Interactive VS Code-style profile snippet viewer with Copy button",
      "Live search, category filtering, and accessible Case Study modals",
      "Printable Resume / CV preview with dedicated @media print styles",
      "Client-side validated contact form with saved inquiry history",
    ],
    repoUrl: "https://github.com/eranderitesh/CodeOrbit_PersonalPortfolio",
    liveUrl: "https://eranderitesh.github.io/CodeOrbit_PersonalPortfolio/",
    isCurrentPage: true,
  },
  {
    id: "todo-list-app",
    taskNumber: "Task 02",
    title: "TaskFlow — To-Do List Web App",
    category: "Web App",
    status: "Completed",
    preview: "todo",
    shortDesc:
      "Clean, responsive task manager with add, edit (modal & double-click), delete with 5s Undo, drag-and-drop reorder, JSON backup, and localStorage persistence.",
    fullDesc:
      "Built as Task 2 of the CodeOrbit Tech Full Stack Development Internship using pure HTML5, CSS3, and Vanilla JavaScript. Features full CRUD persistence across browser reloads, categories, priorities, due-date badges, live search, sorting, and mobile-first styling.",
    tech: ["HTML5", "CSS3", "JavaScript", "localStorage"],
    features: [
      "Add, inline/modal edit, toggle complete & delete with 5-second Undo toast",
      "Automatic persistence in browser localStorage across reloads",
      "Categories, Priority stripes, Due Today / Overdue badges & Notes",
      "Live search, status/category filters, sorting & drag-and-drop reorder",
      "Export / Import JSON backup & Dark/Light theme toggle",
    ],
    repoUrl: "https://github.com/eranderitesh/CodeOrbit_TodoListApp",
    liveUrl: "https://eranderitesh.github.io/CodeOrbit_TodoListApp/",
  },
  {
    id: "simple-rest-api",
    taskNumber: "Task 03",
    title: "NotesFlow — Simple REST API",
    category: "Backend",
    status: "Completed",
    preview: "api",
    shortDesc:
      "Modular Node.js & Express CRUD REST API with atomic JSON file storage, search/filter/pagination, Postman collection, built-in Explorer UI, and 11/11 tests.",
    fullDesc:
      "Backend REST service built as Task 3 using Express.js layered architecture (routes, controllers, services, middleware). Uses atomic temp-write + rename on data/notes.json, strict payload validation, clean JSON error handling, and includes an interactive browser API Explorer.",
    tech: ["Node.js", "Express.js", "REST API", "JSON", "Postman"],
    features: [
      "Full CRUD: GET, POST (201), PUT, PATCH, DELETE plus /stats & /health",
      "Search, category/tag/pinned filters, sorting & pagination support",
      "Atomic JSON file persistence with strict validation & error handling",
      "Built-in Interactive API Explorer UI & importable Postman collection",
      "11 / 11 automated integration tests passing via node:test",
    ],
    repoUrl: "https://github.com/eranderitesh/CodeOrbit_SimpleRestAPI",
    liveUrl: "",
  },
  {
    id: "user-auth-feature",
    taskNumber: "Task 04",
    title: "AuthShield — User Authentication",
    category: "Full Stack",
    status: "Completed",
    preview: "auth",
    shortDesc:
      "End-to-end signup/login system with salted scrypt password hashing, HS256 signed tokens, revocable server sessions, HttpOnly cookies, and protected dashboard.",
    fullDesc:
      "Full-stack authentication system built as Task 4 using Node.js, Express.js, JSON storage, and native crypto. Supports both HttpOnly cookies and Bearer tokens, brute-force rate limiting, profile editing, password change revocation, and 11/11 passing E2E tests.",
    tech: ["Node.js", "Express.js", "scrypt", "JWT", "Sessions"],
    features: [
      "Salted crypto.scrypt hashing & timingSafeEqual constant-time verification",
      "HS256 signed JWT-format tokens backed by revocable session registry",
      "Dual transport: HttpOnly cookies (browser) & Bearer tokens (Postman)",
      "Brute-force rate limiting (429), password strength meter & protected dashboard",
      "11 / 11 automated end-to-end security tests passing",
    ],
    repoUrl: "https://github.com/eranderitesh/CodeOrbit_UserAuth",
    liveUrl: "",
  },
];

/* ---------- 2. Helpers ---------- */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const MESSAGES_STORAGE_KEY = "ritesh-portfolio-messages";
const THEME_STORAGE_KEY = "ritesh-portfolio-theme";

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span class="toast__dot" aria-hidden="true"></span><span>${escapeHTML(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2600);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    // Fallback for file:// or older browsers
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast("Copy failed — please select and copy manually.");
    }
    area.remove();
  }
}

/* ---------- 3. Hydrate Profile Config ---------- */
function applyProfileConfig() {
  document.querySelectorAll('[data-profile-text="email"]').forEach((el) => {
    el.textContent = PROFILE_CONFIG.email;
  });
  document.querySelectorAll('[data-profile-text="location"]').forEach((el) => {
    el.textContent = PROFILE_CONFIG.location;
  });
  document.querySelectorAll('[data-profile-text="githubLabel"]').forEach((el) => {
    el.textContent = PROFILE_CONFIG.githubLabel;
  });
  document.querySelectorAll('[data-profile-text="linkedinLabel"]').forEach((el) => {
    el.textContent = PROFILE_CONFIG.linkedinLabel;
  });
  document.querySelectorAll('[data-profile-link="github"]').forEach((el) => {
    el.href = PROFILE_CONFIG.githubUrl;
  });
  document.querySelectorAll('[data-profile-link="linkedin"]').forEach((el) => {
    el.href = PROFILE_CONFIG.linkedinUrl;
  });

  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* ---------- 4. Theme Toggle ---------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* ignore storage errors */
    }
    showToast(`Switched to ${next === "dark" ? "Dark" : "Light"} theme`);
  });
}

/* ---------- 5. Mobile Navigation & Scroll Spy ---------- */
function initNavigation() {
  const header = document.getElementById("header");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navBackdrop = document.getElementById("nav-backdrop");
  const navLinks = document.querySelectorAll(".nav__link");
  const sections = document.querySelectorAll("main section[id]");
  const progressBar = document.getElementById("scroll-progress");
  const backToTop = document.getElementById("back-to-top");
  const ringBar = document.getElementById("progress-ring-bar");
  const ringCircumference = 2 * Math.PI * 19; // ~119.38

  function setMenuOpen(isOpen) {
    navMenu.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    navBackdrop.hidden = !isOpen;
    document.body.classList.toggle("menu-open", isOpen);
  }

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.contains("open");
    setMenuOpen(!isOpen);
  });

  navBackdrop.addEventListener("click", () => setMenuOpen(false));

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      setMenuOpen(false);
    }
  });

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    // Header border on scroll
    header.classList.toggle("scrolled", scrollTop > 20);

    // Top bar progress
    if (progressBar) {
      progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
    }

    // Floating Back to Top + circular SVG ring
    if (backToTop && ringBar) {
      backToTop.classList.toggle("visible", scrollTop > 380);
      ringBar.style.strokeDashoffset = String(ringCircumference * (1 - ratio));
    }

    // Scroll Spy
    const probe = scrollTop + 150;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute("id");
      if (probe >= top && probe < bottom) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("data-section") === id);
        });
      }
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
}

/* ---------- 6. Hero Role Typing Effect ---------- */
function initTypingEffect() {
  const el = document.getElementById("typing-text");
  if (!el || prefersReducedMotion) return;

  let roleIndex = 0;
  let charIndex = ROLES[0].length;
  let isDeleting = true;

  function tick() {
    const currentWord = ROLES[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      el.textContent = currentWord.slice(0, charIndex);
    } else {
      charIndex += 1;
      el.textContent = currentWord.slice(0, charIndex);
    }

    let delay = isDeleting ? 48 : 88;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = 1900;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % ROLES.length;
      delay = 320;
    }

    setTimeout(tick, delay);
  }

  setTimeout(tick, 1800);
}

/* ---------- 7. Interactive Code Window ---------- */
function initCodeWindow() {
  const codeDisplay = document.getElementById("code-display");
  const langLabel = document.getElementById("code-lang-label");
  const copyBtn = document.getElementById("code-copy-btn");
  const tabs = document.querySelectorAll(".code-tab");
  if (!codeDisplay) return;

  let activeTabKey = "profile";

  function renderTab(key) {
    const snippet = CODE_SNIPPETS[key];
    if (!snippet) return;
    activeTabKey = key;
    codeDisplay.querySelector("code").innerHTML = snippet.html;
    if (langLabel) langLabel.textContent = snippet.lang;

    tabs.forEach((tab) => {
      const selected = tab.getAttribute("data-tab") === key;
      tab.classList.toggle("active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => renderTab(tab.getAttribute("data-tab")));
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const snippet = CODE_SNIPPETS[activeTabKey];
      copyText(snippet.raw, `Copied ${activeTabKey} snippet!`);
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1500);
    });
  }

  renderTab("profile");
}

/* ---------- 8. Scroll Reveal Observer ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------- 9. Skills Rendering & Animated Bars ---------- */
function initSkills() {
  const grid = document.getElementById("skills-grid");
  const filterBtns = document.querySelectorAll("[data-skill-filter]");
  if (!grid) return;

  let skillsRevealed = false;

  function animateBars() {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        grid.querySelectorAll(".skill-bar__fill").forEach((bar) => {
          bar.style.width = `${bar.getAttribute("data-target")}%`;
        });
      });
    });
  }

  function renderSkills(filter, animateNow = skillsRevealed) {
    const list =
      filter === "all" ? SKILLS : SKILLS.filter((skill) => skill.category === filter);

    grid.innerHTML = list
      .map(
        (skill) => `
        <article class="skill-card">
          <div class="skill-card__top">
            <div>
              <h3 class="skill-card__name">${escapeHTML(skill.name)}</h3>
              <span class="skill-card__cat">${escapeHTML(skill.category)}</span>
            </div>
            <span class="skill-badge">${escapeHTML(skill.levelLabel)}</span>
          </div>
          <div class="skill-bar" role="progressbar" aria-valuenow="${skill.percent}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHTML(skill.name)} proficiency">
            <div class="skill-bar__fill" data-target="${skill.percent}"></div>
          </div>
          <p class="skill-card__desc">${escapeHTML(skill.desc)}</p>
        </article>`
      )
      .join("");

    if (animateNow) animateBars();
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      skillsRevealed = true;
      renderSkills(btn.getAttribute("data-skill-filter"), true);
    });
  });

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    skillsRevealed = true;
    renderSkills("all", true);
  } else {
    renderSkills("all", false);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          skillsRevealed = true;
          animateBars();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(grid);
  }
}

/* ---------- 10. Projects Filtering, Search & Modal ---------- */
function initProjects() {
  const grid = document.getElementById("projects-grid");
  const countEl = document.getElementById("projects-count");
  const searchInput = document.getElementById("project-search");
  const filterBtns = document.querySelectorAll("[data-project-filter]");
  if (!grid) return;

  let activeCategory = "all";
  let query = "";

  function renderProjects() {
    const q = query.trim().toLowerCase();
    const filtered = PROJECTS.filter((project) => {
      const matchCat = activeCategory === "all" || project.category === activeCategory;
      const haystack = `${project.title} ${project.category} ${project.shortDesc} ${project.tech.join(" ")}`.toLowerCase();
      const matchSearch = !q || haystack.includes(q);
      return matchCat && matchSearch;
    });

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${PROJECTS.length} project${PROJECTS.length === 1 ? "" : "s"}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p><strong>No projects matched "${escapeHTML(query)}".</strong></p>
          <p style="margin-top:0.35rem;">Try clearing your search or selecting "All".</p>
        </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((project) => {
        const statusClass =
          project.status === "Completed" ? "project-status--completed" : "project-status--upcoming";
        return `
          <article class="project-card">
            <div class="project-card__preview">
              ${getProjectPreviewSVG(project.preview, `card-${project.id}`)}
              <span class="project-status ${statusClass}">${escapeHTML(project.status)}</span>
            </div>
            <div class="project-card__body">
              <div class="project-card__meta">
                <span>${escapeHTML(project.taskNumber)}</span>
                <span>${escapeHTML(project.category)}</span>
              </div>
              <h3>${escapeHTML(project.title)}</h3>
              <p class="project-card__desc">${escapeHTML(project.shortDesc)}</p>
              <div class="tech-tags">
                ${project.tech.map((t) => `<span class="tech-tag">${escapeHTML(t)}</span>`).join("")}
              </div>
              <div class="project-card__actions">
                <button type="button" class="btn btn--sm btn--primary" data-open-project="${escapeHTML(project.id)}">
                  View Details
                </button>
                ${
                  project.liveUrl && !project.isCurrentPage
                    ? `<a href="${escapeHTML(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--sm btn--outline">Live &nearr;</a>`
                    : ""
                }
                <a href="${escapeHTML(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--sm btn--outline">
                  GitHub &nearr;
                </a>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-project-filter");
      renderProjects();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      query = event.target.value;
      renderProjects();
    });
  }

  grid.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-project]");
    if (!trigger) return;
    const project = PROJECTS.find((p) => p.id === trigger.getAttribute("data-open-project"));
    if (project) openProjectModal(project, trigger);
  });

  renderProjects();
}

/* ---------- 11. Accessible Modal System (Project & Resume) ---------- */
let lastFocusedElement = null;

function openModal(modalEl, triggerEl) {
  if (!modalEl) return;
  lastFocusedElement = triggerEl || document.activeElement;
  modalEl.hidden = false;
  document.body.classList.add("modal-open");
  const focusTarget = modalEl.querySelector(".modal__close, button, a");
  if (focusTarget) focusTarget.focus();
}

function closeAllModals() {
  document.querySelectorAll(".modal").forEach((modal) => {
    modal.hidden = true;
  });
  document.body.classList.remove("modal-open");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

function openProjectModal(project, triggerEl) {
  const modal = document.getElementById("project-modal");
  const content = document.getElementById("project-modal-content");
  if (!modal || !content) return;

  const statusNote = "Completed as part of the CodeOrbit Tech Full Stack Development Internship (Batch IND1).";

  content.innerHTML = `
    <div class="modal-project__hero">${getProjectPreviewSVG(project.preview, "modal")}</div>
    <span class="section__eyebrow">${escapeHTML(project.taskNumber)} &bull; ${escapeHTML(project.category)} &bull; ${escapeHTML(project.status)}</span>
    <h3 class="modal-project__title" id="modal-project-title">${escapeHTML(project.title)}</h3>
    <p class="modal-project__desc">${escapeHTML(project.fullDesc)}</p>

    <div class="modal-project__section">
      <h4>Key Features</h4>
      <ul class="modal-feature-list">
        ${project.features.map((f) => `<li>${escapeHTML(f)}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-project__section">
      <h4>Technologies</h4>
      <div class="tech-tags">
        ${project.tech.map((t) => `<span class="tech-tag">${escapeHTML(t)}</span>`).join("")}
      </div>
    </div>

    <p class="muted" style="font-size:0.84rem;margin-bottom:1rem;">${escapeHTML(statusNote)}</p>

    <div class="modal-project__actions">
      ${
        project.liveUrl && !project.isCurrentPage
          ? `<a href="${escapeHTML(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Open Live Demo &nearr;</a>`
          : ""
      }
      <a href="${escapeHTML(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn ${project.liveUrl && !project.isCurrentPage ? "btn--outline" : "btn--primary"}">
        Open GitHub Repo &nearr;
      </a>
      ${
        project.isCurrentPage
          ? `<button type="button" class="btn btn--outline" data-close-modal>Back to Portfolio</button>`
          : `<button type="button" class="btn btn--outline" data-close-modal>Close</button>`
      }
    </div>
  `;

  openModal(modal, triggerEl);
}

function initModals() {
  const resumeModal = document.getElementById("resume-modal");
  const openResumeBtns = [
    document.getElementById("open-resume-nav"),
    document.getElementById("open-resume-hero"),
    document.getElementById("open-resume-footer"),
  ].filter(Boolean);

  openResumeBtns.forEach((btn) => {
    btn.addEventListener("click", () => openModal(resumeModal, btn));
  });

  const printBtn = document.getElementById("print-resume-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  document.addEventListener("click", (event) => {
    if (event.target.matches("[data-close-modal]")) {
      closeAllModals();
    }
  });

  window.addEventListener("keydown", (event) => {
    const openModalEl = Array.from(document.querySelectorAll(".modal")).find((m) => !m.hidden);
    if (!openModalEl) return;

    if (event.key === "Escape") {
      closeAllModals();
      return;
    }

    if (event.key === "Tab") {
      const focusable = Array.from(
        openModalEl.querySelectorAll('a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

/* ---------- 12. Copy Email Buttons ---------- */
function initCopyEmail() {
  ["hero-copy-email", "contact-copy-email"].forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", () => {
      copyText(PROFILE_CONFIG.email, `Copied: ${PROFILE_CONFIG.email}`);
      if (id === "contact-copy-email") {
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = "Copy";
        }, 1500);
      }
    });
  });
}

/* ---------- 13. Contact Form Validation & localStorage History ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const charCounter = document.getElementById("char-counter");
  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");
  const btnLabel = submitBtn.querySelector(".btn-label");
  const spinner = submitBtn.querySelector(".spinner");
  const historyPanel = document.getElementById("saved-messages-panel");
  const historyList = document.getElementById("saved-messages-list");
  const clearBtn = document.getElementById("clear-messages-btn");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function loadMessages() {
    try {
      const parsed = JSON.parse(localStorage.getItem(MESSAGES_STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveMessages(messages) {
    try {
      localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messages.slice(0, 5)));
    } catch {
      /* ignore storage errors */
    }
  }

  function renderHistory() {
    const messages = loadMessages();
    if (messages.length === 0) {
      historyPanel.hidden = true;
      historyList.innerHTML = "";
      return;
    }

    historyPanel.hidden = false;
    historyList.innerHTML = messages
      .map(
        (m) => `
        <li class="saved-msg-item">
          <div class="saved-msg-item__top">
            <strong>${escapeHTML(m.subject || m.name)}</strong>
            <span>${escapeHTML(m.date)}</span>
          </div>
          <p>${escapeHTML(m.message)}</p>
        </li>`
      )
      .join("");
  }

  function setFieldError(input, errorId, message) {
    const group = input.closest(".form-group");
    const errEl = document.getElementById(errorId);
    group.classList.toggle("has-error", Boolean(message));
    if (errEl) errEl.textContent = message;
    return !message;
  }

  function validateName() {
    const val = nameInput.value.trim();
    if (!val) return setFieldError(nameInput, "name-error", "Please enter your name.");
    if (val.length < 2) return setFieldError(nameInput, "name-error", "Name must be at least 2 characters.");
    return setFieldError(nameInput, "name-error", "");
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    if (!val) return setFieldError(emailInput, "email-error", "Please enter your email address.");
    if (!emailPattern.test(val)) return setFieldError(emailInput, "email-error", "Enter a valid email address.");
    return setFieldError(emailInput, "email-error", "");
  }

  function validateMessage() {
    const val = messageInput.value.trim();
    if (!val) return setFieldError(messageInput, "message-error", "Please write a message.");
    if (val.length < 10) return setFieldError(messageInput, "message-error", "Message should be at least 10 characters.");
    return setFieldError(messageInput, "message-error", "");
  }

  nameInput.addEventListener("blur", validateName);
  emailInput.addEventListener("blur", validateEmail);
  messageInput.addEventListener("blur", validateMessage);

  messageInput.addEventListener("input", () => {
    charCounter.textContent = `${messageInput.value.length} / 500`;
    if (messageInput.closest(".form-group").classList.contains("has-error")) {
      validateMessage();
    }
  });

  clearBtn.addEventListener("click", () => {
    try {
      localStorage.removeItem(MESSAGES_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    renderHistory();
    showToast("Cleared saved local messages.");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    statusEl.hidden = true;

    const okName = validateName();
    const okEmail = validateEmail();
    const okMsg = validateMessage();

    if (!okName || !okEmail || !okMsg) {
      statusEl.className = "form-status error";
      statusEl.textContent = "Please fix the highlighted fields before submitting.";
      statusEl.hidden = false;
      return;
    }

    // Show clean loading state for polished UX
    submitBtn.disabled = true;
    btnLabel.textContent = "Sending...";
    spinner.hidden = false;

    setTimeout(() => {
      const entry = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        subject: subjectInput.value.trim(),
        message: messageInput.value.trim(),
        date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
      };

      const updated = [entry, ...loadMessages()];
      saveMessages(updated);
      renderHistory();

      submitBtn.disabled = false;
      btnLabel.textContent = "Send Message";
      spinner.hidden = true;

      statusEl.className = "form-status success";
      statusEl.textContent = `Thanks, ${entry.name}! Your message has been recorded in this browser demo.`;
      statusEl.hidden = false;
      form.reset();
      charCounter.textContent = "0 / 500";
      showToast("Message sent successfully!");
    }, 650);
  });

  renderHistory();
}

/* ---------- 14. Boot Application ---------- */
document.addEventListener("DOMContentLoaded", () => {
  applyProfileConfig();
  initThemeToggle();
  initNavigation();
  initTypingEffect();
  initCodeWindow();
  initScrollReveal();
  initSkills();
  initProjects();
  initModals();
  initCopyEmail();
  initContactForm();
});
