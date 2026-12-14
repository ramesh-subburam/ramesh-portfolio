'use strict';

// Personal links: replace the LinkedIn URL with your profile. The GitHub link is already set.
const PROFILE = {
  linkedin: 'https://www.linkedin.com/'
};

const yearNode = document.getElementById('year');
if (yearNode) yearNode.textContent = new Date().getFullYear();

// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

// Scroll progress indicator
const progress = document.getElementById('scrollProgress');
const updateProgress = () => {
  if (!progress) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${Math.min(100, Math.max(0, amount))}%`;
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Reveal sections as they enter the viewport.
const revealNodes = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add('visible'));
}

// Project filters
const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    projectCards.forEach((card) => {
      const categories = (card.dataset.category || '').split(/\s+/);
      const visible = filter === 'all' || categories.includes(filter);
      card.classList.toggle('hidden', !visible);
    });
  });
});

// Project detail dialog
const projectContent = {
  phishguard: {
    eyebrow: 'AI SECURITY · MACHINE LEARNING',
    title: 'PhishGuard AI',
    body: `
      <p>A phishing URL analysis project built around a Random Forest model trained on URL-derived features. The app provides a simple interface for checking URLs, viewing model explanations, and reviewing previous scans.</p>
      <p class="detail-label">WHAT’S INCLUDED</p>
      <ul>
        <li>Model trained and evaluated with the UCI PhiUSIIL phishing URL dataset.</li>
        <li>15 URL-based features, including URL length, subdomains, special characters, and HTTPS indicators.</li>
        <li>SHAP explanations, SQLite scan history, and a Streamlit interface.</li>
        <li>Domain-separated evaluation to reduce leakage between training and test sets.</li>
      </ul>
      <p class="detail-label">LATEST RECORDED TEST RESULTS</p>
      <p>99.44% balanced accuracy · 0.9976 phishing ROC-AUC · 99.12% phishing recall. These are held-out development results, not a promise of real-world performance.</p>
      <p><a href="https://github.com/ramesh-subburam/PhishGuard-AI" target="_blank" rel="noreferrer">Explore the source code ↗</a></p>
    `
  },
  opspilot: {
    eyebrow: 'DEVOPS · INCIDENT INTELLIGENCE',
    title: 'OpsPilot AI',
    body: `
      <p>A local-lab incident investigation copilot prototype. It receives alert events, gathers context from observability and Kubernetes sources through read-only checks, and structures findings into an incident report.</p>
      <p class="detail-label">CURRENT LAB FLOW</p>
      <ul>
        <li>Alertmanager webhook into a FastAPI service.</li>
        <li>Read-only investigation sources for Prometheus, Loki, and Kubernetes.</li>
        <li>AI-assisted report structure: probable cause, confidence, evidence, and suggested actions.</li>
        <li>Docker Compose observability stack with Prometheus, Loki, Grafana, Alloy, and Alertmanager.</li>
      </ul>
      <p class="detail-label">VALIDATED SCENARIOS</p>
      <p>Tested an HTTP 500 alert flow and a Kubernetes deployment availability / crash-loop investigation in a local Kubernetes lab. The prototype focuses on diagnosis and recommendations rather than autonomous remediation.</p>
    `
  },
  adaptiverag: {
    eyebrow: 'AI ENGINEERING · RESEARCH',
    title: 'AdaptiveRAG AI',
    body: `
      <p>An in-progress exploration of adaptive retrieval-augmented generation. The goal is to investigate how a retrieval workflow can adjust its approach based on the query and the context required to answer it.</p>
      <p class="detail-label">CURRENT STATUS</p>
      <p>Research and implementation are evolving. Architecture, evaluation approach, and repository details will be added here once they are ready to share.</p>
    `
  }
};

const dialog = document.getElementById('projectDialog');
const dialogTitle = document.getElementById('dialogTitle');
const dialogEyebrow = document.getElementById('dialogEyebrow');
const dialogContent = document.getElementById('dialogContent');
const dialogClose = document.getElementById('dialogClose');

document.querySelectorAll('.project-detail').forEach((button) => {
  button.addEventListener('click', () => {
    const project = projectContent[button.dataset.project];
    if (!project || !dialog || !dialogTitle || !dialogContent || !dialogEyebrow) return;
    dialogTitle.textContent = project.title;
    dialogEyebrow.textContent = project.eyebrow;
    dialogContent.innerHTML = project.body;
    dialog.showModal();
  });
});
if (dialogClose && dialog) dialogClose.addEventListener('click', () => dialog.close());
if (dialog) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

// Activate configured social links. Replace PROFILE.linkedin above with the exact profile URL.
const linkedinLink = document.getElementById('linkedinLink');
if (linkedinLink && PROFILE.linkedin) linkedinLink.href = PROFILE.linkedin;
