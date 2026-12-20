/* Efeitos compartilhados por todas as páginas do portfólio.
   Script clássico (sem módulo): funciona também ao abrir os HTML direto do disco. */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Elementos que ganham o brilho do cursor e o estado "ativo" do cursor personalizado
  var SPOTLIGHT_SELECTOR = '.card, .library-book, .project-card, .eng-pillar-card';
  var INTERACTIVE_SELECTOR = 'a, button, input, textarea, [role="button"], ' + SPOTLIGHT_SELECTOR + ', .media-showcase';

  function init() {
    openGate();
    animateSectionTitles();
    setupCustomCursor();
    setupSpotlight();
    setupScrollReveal();
    setupVideos();
  }

  // 1. Estandarte de entrada
  function openGate() {
    var gate = document.getElementById('gate-overlay');
    if (!gate) return;
    setTimeout(function () { gate.classList.add('open'); }, prefersReducedMotion ? 0 : 300);
  }

  // 2. Títulos de seção letra por letra (o texto completo fica em aria-label para leitores de tela)
  function animateSectionTitles() {
    document.querySelectorAll('.char-title-anim').forEach(function (el) {
      var text = el.textContent.trim();
      el.setAttribute('aria-label', text);
      el.textContent = '';
      Array.from(text).forEach(function (char, index) {
        var span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.setAttribute('aria-hidden', 'true');
        span.classList.add('char-animate');
        span.style.animationDelay = (0.1 + index * 0.022) + 's';
        el.appendChild(span);
      });
    });
  }

  // 3. Cursor personalizado: o cursor nativo só é escondido depois do primeiro movimento do mouse
  function setupCustomCursor() {
    var ring = document.getElementById('cursor-ring');
    if (!ring || !window.matchMedia('(pointer: fine)').matches) return;

    var x = 0;
    var y = 0;
    var frame = null;

    window.addEventListener('mousemove', function (e) {
      x = e.clientX;
      y = e.clientY;
      document.documentElement.classList.add('has-custom-cursor');
      if (!frame) {
        frame = requestAnimationFrame(function () {
          ring.style.transform = 'translate3d(' + x + 'px, ' + y + 'px, 0)';
          frame = null;
        });
      }
    }, { passive: true });

    document.addEventListener('mouseover', function (e) {
      ring.classList.toggle('active', !!e.target.closest(INTERACTIVE_SELECTOR));
    });

    // Se o mouse sair da janela, devolve o cursor nativo
    document.documentElement.addEventListener('mouseleave', function () {
      document.documentElement.classList.remove('has-custom-cursor');
    });
  }

  // 4. Brilho que segue o mouse: atualiza só o card sob o ponteiro (sem varrer a página inteira)
  function setupSpotlight() {
    var frame = null;
    var lastEvent = null;

    document.addEventListener('mousemove', function (e) {
      lastEvent = e;
      if (frame) return;
      frame = requestAnimationFrame(function () {
        frame = null;
        var card = lastEvent.target.closest && lastEvent.target.closest(SPOTLIGHT_SELECTOR);
        if (!card) return;
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', (lastEvent.clientX - rect.left) + 'px');
        card.style.setProperty('--mouse-y', (lastEvent.clientY - rect.top) + 'px');
      });
    }, { passive: true });
  }

  // 5. Aparecer ao rolar a página
  function setupScrollReveal() {
    var targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    targets.forEach(function (el) { observer.observe(el); });
  }

  // 6. Vídeos que substituem os GIFs: tocam só quando estão visíveis (economiza dados e bateria)
  function setupVideos() {
    var videos = document.querySelectorAll('video.demo-video');
    if (!videos.length) return;

    // Vídeo opcional: se o arquivo ainda não existir no servidor, o bloco inteiro é removido
    videos.forEach(function (video) {
      if (!video.hasAttribute('data-optional')) return;
      var source = video.querySelector('source');
      if (!source || !window.fetch) return;
      fetch(source.getAttribute('src'), { method: 'HEAD' })
        .then(function (res) {
          if (!res.ok) removeOptionalBlock(video);
        })
        .catch(function () { /* sem rede ou abrindo do disco: mantém o bloco */ });
    });

    if (prefersReducedMotion || !('IntersectionObserver' in window)) return; // o usuário usa os controles

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var video = entry.target;
        if (entry.isIntersecting) {
          var playing = video.play();
          if (playing && playing.catch) playing.catch(function () { /* o navegador bloqueou o autoplay */ });
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.25 });

    videos.forEach(function (video) { observer.observe(video); });
  }

  function removeOptionalBlock(video) {
    var block = video.closest('[data-optional-block]');
    if (block) block.remove();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
