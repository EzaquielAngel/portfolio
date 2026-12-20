// Lógica exclusiva da página inicial.
// Efeitos comuns a todas as páginas (entrada, cursor, brilho, scroll) ficam em js/shared.js.
import { projects, knowledgeLibrary } from './projects-data.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const TAG_CLASS = {
  active: 'tag-active',
  course: 'tag-course',
  learning: 'tag-learning'
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// --- PROJETOS (cada card é um link de verdade: funciona com teclado e abre em nova aba) ---
function renderProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  container.innerHTML = projects.map((proj) => `
    <a class="project-card" href="${escapeHtml(proj.link)}">
      <div class="project-header-row">
        <span class="project-cat">${escapeHtml(proj.category)}</span>
      </div>
      <h3>${escapeHtml(proj.title)}</h3>
      <div class="project-problem-box">
        <span class="problem-label">🎯 Desafio Resolvido:</span>
        <p>${escapeHtml(proj.problem)}</p>
      </div>
      <p class="project-desc">${escapeHtml(proj.description)}</p>
      <div class="tech-list">
        ${proj.techs.map((tech) => `<span class="tech-badge">${escapeHtml(tech)}</span>`).join('')}
      </div>
      <div class="project-footer">
        <span class="link-detail">Analisar Engenharia & Arquitetura ↗</span>
      </div>
    </a>
  `).join('');
}

// --- BIBLIOTECA DE CONHECIMENTO (cada livro é um botão) ---
function renderLibrary() {
  const grid = document.getElementById('library-grid');
  if (!grid) return;

  grid.innerHTML = knowledgeLibrary.map((item) => `
    <button type="button" class="library-book" data-book-id="${escapeHtml(item.id)}" aria-haspopup="dialog">
      <span class="book-cover">
        <span class="book-icon" aria-hidden="true">${item.icon}</span>
        <span class="book-cat-tag ${TAG_CLASS[item.status] || TAG_CLASS.learning}">${escapeHtml(item.category)}</span>
      </span>
      <span class="book-info">
        <span class="book-title">${escapeHtml(item.name)}</span>
        <span class="book-hint">Clique para abrir o registro técnico 📖</span>
      </span>
    </button>
  `).join('');

  grid.addEventListener('click', (event) => {
    const bookEl = event.target.closest('.library-book');
    if (bookEl) openBookModal(bookEl.dataset.bookId, bookEl);
  });
}

// --- MODAL DO LIVRO TÉCNICO (acessível: foco preso, Esc fecha, foco volta ao botão de origem) ---
let modalOpener = null;

function openBookModal(id, opener) {
  const book = knowledgeLibrary.find((b) => b.id === id);
  if (!book) return;

  closeBookModal(true);
  modalOpener = opener || null;

  const overlay = document.createElement('div');
  overlay.id = 'book-modal-overlay';
  overlay.className = 'book-modal-overlay';
  overlay.innerHTML = `
    <div class="book-modal-card" role="dialog" aria-modal="true" aria-labelledby="book-modal-title">
      <button type="button" class="modal-close-btn" id="close-book-modal-btn" aria-label="Fechar">✕</button>
      <div class="modal-header">
        <span class="book-icon-large" aria-hidden="true">${book.icon}</span>
        <div>
          <span class="book-cat-tag ${TAG_CLASS[book.status] || TAG_CLASS.learning}">${escapeHtml(book.category)}</span>
          <h2 id="book-modal-title">${escapeHtml(book.name)}</h2>
        </div>
      </div>

      <div class="modal-body-scroll">
        <div class="modal-section">
          <h4>📌 O que aprendi / Competência:</h4>
          <p>${escapeHtml(book.learned)}</p>
        </div>
        <div class="modal-section">
          <h4>⚙️ Contexto de Aplicação:</h4>
          <p>${escapeHtml(book.appliedIn)}</p>
        </div>
        <div class="modal-section">
          <h4>🏆 Evidência / Projeto Associado:</h4>
          <p class="modal-highlight">${escapeHtml(book.project)}</p>
        </div>
        <div class="modal-section">
          <h4>🚀 Origem do Conhecimento:</h4>
          <p>${escapeHtml(book.origin)}</p>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  const closeBtn = overlay.querySelector('#close-book-modal-btn');
  closeBtn.addEventListener('click', () => closeBookModal());
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeBookModal();
  });

  requestAnimationFrame(() => {
    overlay.classList.add('active');
    // O overlay sai de visibility:hidden com uma transição; o foco só "pega" depois que ela começa
    setTimeout(() => closeBtn.focus(), 60);
  });
}

function closeBookModal(immediate = false) {
  const modal = document.getElementById('book-modal-overlay');
  if (!modal) return;

  modal.removeAttribute('id'); // evita que uma segunda abertura rápida encontre o modal antigo
  modal.classList.remove('active');
  document.body.style.overflow = '';

  if (modalOpener && !immediate) modalOpener.focus();
  if (!immediate) modalOpener = null;

  if (immediate) {
    modal.remove();
  } else {
    setTimeout(() => modal.remove(), 300);
  }
}

function handleModalKeys(event) {
  const modal = document.getElementById('book-modal-overlay');
  if (!modal) return;

  if (event.key === 'Escape') {
    closeBookModal();
    return;
  }

  if (event.key === 'Tab') {
    const focusable = modal.querySelectorAll('button, [href], input, textarea, [tabindex]:not([tabindex="-1"])');
    if (!focusable.length) return;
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
}

// --- TEXTO DO HERO DIGITADO (o texto completo continua disponível para leitores de tela) ---
function setupTypewriter() {
  const el = document.getElementById('hero-typewriter-desc');
  if (!el || prefersReducedMotion) return;

  const fullText = el.getAttribute('data-text') || el.textContent.trim();

  const srText = document.createElement('span');
  srText.className = 'sr-only';
  srText.textContent = fullText;

  const typed = document.createElement('span');
  typed.setAttribute('aria-hidden', 'true');

  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor-gold';
  cursor.setAttribute('aria-hidden', 'true');

  el.textContent = '';
  el.append(srText, typed, cursor);

  let index = 0;
  setTimeout(() => {
    const timer = setInterval(() => {
      if (index < fullText.length) {
        typed.textContent += fullText.charAt(index);
        index++;
      } else {
        clearInterval(timer);
        setTimeout(() => cursor.remove(), 1200);
      }
    }, 18);
  }, 500);
}

// --- COPIAR E-MAIL ---
function setupCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  const emailText = document.getElementById('my-email-text');
  if (!copyBtn || !emailText) return;

  const original = copyBtn.textContent;
  const feedback = (message) => {
    copyBtn.textContent = message;
    setTimeout(() => { copyBtn.textContent = original; }, 2200);
  };

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailText.textContent.trim());
      feedback('Copiado! ✓');
    } catch (error) {
      // Sem permissão para a área de transferência: seleciona o texto para o usuário copiar
      const range = document.createRange();
      range.selectNodeContents(emailText);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback('Selecionado: Ctrl+C');
    }
  });
}

// --- PARÁGRAFOS DO PERFIL APARECENDO AO ROLAR ---
function setupParagraphReveal() {
  const paragraphs = document.querySelectorAll('.paragraph-reveal');
  if (!paragraphs.length) return;

  if (!('IntersectionObserver' in window)) {
    paragraphs.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  paragraphs.forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  renderLibrary();
  setupTypewriter();
  setupCopyEmail();
  setupParagraphReveal();
  document.addEventListener('keydown', handleModalKeys);
});
