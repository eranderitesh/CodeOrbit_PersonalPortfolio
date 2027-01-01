# CodeOrbit_PersonalPortfolio — Personal Portfolio Website

A modern, responsive, framework-free **Personal Portfolio Website** built by **Ritesh Vishal Erande** as **Task 1** of the **CodeOrbit Tech — Full Stack Development Internship** (Batch `IND1`, Intern ID: `COT/IND1/57777`).

---

## Project Title
**Personal Portfolio Website — Ritesh Vishal Erande**

## Technologies Used
- **HTML5** — Semantic structure (`header`, `nav`, `main`, `section`, `article`, `footer`), SEO meta tags, ARIA accessibility attributes, and inline SVG graphics
- **CSS3** — Custom properties (CSS Variables), Flexbox & CSS Grid, Dark/Light themes, glassmorphic navigation, scroll animations, responsive media queries, and `@media print` resume styling
- **Vanilla JavaScript (ES6+)** — Zero frameworks or libraries; powers dynamic filtering, live search, modals, scroll spy, theme persistence, typing effect, toast notifications, and client-side form validation with `localStorage`

## Key Features
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile viewports (360px+)
- **Dark / Light Theme Toggle:** Saved in `localStorage` and respects system preference on first load without flicker
- **Sticky Navigation & Mobile Drawer:** Active section scroll spy, Escape-key close, backdrop dismissal, and top scroll-progress bar
- **Interactive Hero Code Window:** Switchable tabs (`profile.js`, `stack.json`, `intern.md`) with one-click Copy button
- **Resume / CV Preview Modal:** Built-in clean resume layout with working **Print / Save PDF** button
- **About Me & Internship Roadmap:** Structured developer bio, quick info grid, core strengths, and CodeOrbit Tech task timeline
- **Filterable Skills Grid:** Category filters (`All`, `Frontend`, `Backend`, `Tools`) with animated proficiency bars
- **Interactive Projects Showcase:** Live search bar, category filters, bespoke offline-ready SVG thumbnails, and accessible Case Study modals
- **Validated Contact Form:** Real-time field validation, live character counter, simulated submit state, toast feedback, and `localStorage` message history
- **Accessibility & Offline Ready:** Skip-to-content link, `:focus-visible` outlines, `prefers-reduced-motion` support, and inline SVG assets

## Project Structure
```text
CodeOrbit_PersonalPortfolio/
├── index.html     # Semantic HTML5 layout, sections, and modals
├── style.css      # Design tokens, dark/light themes, responsive & print styles
├── script.js      # Centralized PROFILE_CONFIG, data arrays, and all interactivity
├── README.md      # Project documentation
└── .gitignore     # Clean Git ignore rules
```

## Setup Instructions
1. Clone or download this repository:
   ```bash
   git clone https://github.com/eranderitesh/CodeOrbit_PersonalPortfolio.git
   ```
2. Open the `CodeOrbit_PersonalPortfolio` folder.
3. Run the site using either option:
   - **Option A:** Double-click `index.html` to open it directly in any modern browser.
   - **Option B (Recommended in VS Code):** Right-click `index.html` and click **Open with Live Server**.

No `npm install`, build step, or frameworks are required.

## Quick Customization (1 Minute)
Open `script.js` and update the `PROFILE_CONFIG` object at the top with your real details:
- `email`
- `location` (e.g., `"Pune, Maharashtra"`)
- `githubUrl` & `githubLabel`
- `linkedinUrl` & `linkedinLabel`

Then update the `repoUrl` links inside the `PROJECTS` array as you push Tasks 2, 3, and 4.

## Deploying Live (Free on GitHub Pages)
1. Push this folder to a GitHub repository named `CodeOrbit_PersonalPortfolio`.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Your portfolio will go live at `https://eranderitesh.github.io/CodeOrbit_PersonalPortfolio/`.

## GitHub Repository Link
- Repository: `https://github.com/eranderitesh/CodeOrbit_PersonalPortfolio` *(available after uploading this folder to GitHub)*

---
*Built for CodeOrbit Tech Virtual Internship Program (2 Jan 2027 – 15 Feb 2027).*
