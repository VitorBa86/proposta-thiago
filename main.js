/* =========================================================
   Proposta Comercial · Zarion : main.js
   ========================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     CONFIGURAÇÃO : edite aqui
     --------------------------------------------------------- */
  var CONFIG = {
    // Nome padrão do cliente (pode ser trocado pela URL: ?cliente=Maria)
    cliente: 'Thiago',
    // WhatsApp com DDI+DDD, só números (ex.: '5548999999999').
    // Se ficar vazio, o botão abre o Direct do Instagram abaixo.
    whatsapp: '5574999782344',
    instagram: 'oreidalanding'
  };

  /* Referências de direção visual (somente perfumaria) */
  var PROJECTS = [
    { cat: 'ref', label: 'Fotografia de produto', title: 'Luz quente e ambientação', img: 'img/p-fig.webp', size: 'span-8',
      desc: 'O perfume como protagonista, com elementos naturais que traduzem as notas olfativas. Ideal para hero e banners.' },
    { cat: 'ref', label: 'Atmosfera', title: 'Silhueta e sensualidade', img: 'img/p-silhueta.webp', size: 'span-4',
      desc: 'Contraste, sombra e pele: estética que desperta desejo e eleva a percepção de valor.' },
    { cat: 'ref', label: 'Loja · tema escuro', title: 'E-commerce de grife', img: 'img/p-loja-dark.webp', size: 'span-6',
      desc: 'Tema escuro com tipografia serifada e foco no frasco : sofisticação para perfumes importados e árabes.' },
    { cat: 'ref', label: 'Experiência mobile', title: 'Catálogo no celular', img: 'img/p-app-mao.webp', size: 'span-6',
      desc: 'Catálogo com filtros por marca e categoria, pensado para quem compra pelo celular.' },
    { cat: 'ref', label: 'Detalhe de produto', title: 'Frasco em destaque', img: 'img/p-essence.webp', size: 'span-4t',
      desc: 'Fundo limpo e luz suave para a página individual de cada perfume.' },
    { cat: 'ref', label: 'Embalagem', title: 'Apresentação premium', img: 'img/p-caixa.webp', size: 'span-4t',
      desc: 'Caixas e embalagens valorizam o presente e aumentam o ticket.' },
    { cat: 'ref', label: 'Página de produto', title: 'Compra em poucos toques', img: 'img/p-loja-mobile.webp', size: 'span-4t',
      desc: 'Foto, preço, opções e botão de compra visíveis sem rolar.' },
    { cat: 'ref', label: 'Coleção', title: 'Linha completa', img: 'img/p-caixas.webp', size: 'span-8',
      desc: 'Composição de coleção para seções de mais vendidos e kits.' },
    { cat: 'ref', label: 'Destaque', title: 'Campanha sazonal', img: 'img/p-destaque.webp', size: 'span-4',
      desc: 'Banners de oferta e lançamentos com fundo de cor sólida e produto em evidência.' }
  ];

  var INCLUDED = ['Até 100 produtos cadastrados', 'Design exclusivo e estratégico', 'Copy da página', 'Domínio e hospedagem configurados', 'Implementação no WordPress', 'Otimização de velocidade', 'Pixel instalado', 'Backup de segurança'];
  var PLANS = {
    vista: {
      type: 'price', lead: 'Para a sua <strong>loja de perfumaria completa com até 100 produtos</strong>, o investimento será de:',
      price: 997, per: 'à vista', badge: 'Melhor condição',
      box: { title: '50/50', tag: 'Duas etapas', amount: 'R$ 498,50', unit: '/cada parte',
        text: '50% adiantado para iniciarmos o projeto e os outros 50% somente depois que você aprovar.' },
      row: { chip: 'Prazo', strong: 'até 5 dias úteis', note: 'após o recebimento do material' },
      tags: INCLUDED
    },
    cartao: {
      type: 'price', lead: 'Para a sua <strong>loja de perfumaria completa com até 100 produtos</strong>, no cartão:',
      price: 1197, per: 'no cartão de crédito', badge: 'Cartão de crédito',
      box: { title: 'Prefere economizar?', tag: 'À vista', amount: 'R$ 997', unit: 'à vista',
        text: 'Pagando à vista você economiza R$ 200, com 50% no início e 50% após a aprovação.' },
      row: { chip: 'Prazo', strong: 'até 5 dias úteis', note: 'após o recebimento do material' },
      tags: INCLUDED
    }
  };

  /* ---------------------------------------------------------
     Helpers
     --------------------------------------------------------- */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var fmt = function (n) { return Math.round(n).toLocaleString('pt-BR'); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; };

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  /* ---------------------------------------------------------
     Cliente + CTA
     --------------------------------------------------------- */
  var params = new URLSearchParams(location.search);
  var client = (params.get('cliente') || CONFIG.cliente).trim().slice(0, 40) || CONFIG.cliente;
  $$('[data-client]').forEach(function (el) { el.textContent = client; });
  $$('[data-client-initials]').forEach(function (el) { el.textContent = client.slice(0, 2).toUpperCase(); });
  document.title = 'Proposta para ' + client + ' · Zarion';

  function ctaUrl(planName) {
    var msg = 'Olá, gostaria de fechar o orçamento da loja de perfumes' + (planName ? ' (' + planName + ')' : '') + '.';
    if (CONFIG.whatsapp) return 'https://api.whatsapp.com/send?phone=' + CONFIG.whatsapp.replace(/\D/g, '') + '&text=' + encodeURIComponent(msg);
    return 'https://ig.me/m/' + CONFIG.instagram;
  }
  $$('[data-cta]').forEach(function (a) { a.href = ctaUrl(); });

  /* ---------------------------------------------------------
     Fallback sem GSAP : o site continua funcional
     --------------------------------------------------------- */
  if (!hasGSAP) {
    var intro0 = $('#intro');
    var open0 = function () {
      intro0.classList.add('is-gone');
      document.body.classList.remove('is-locked');
      setTimeout(function () { intro0.style.display = 'none'; }, 1000);
    };
    $('#openProposal').addEventListener('click', open0);
    $('#openProposal2').addEventListener('click', open0);
    buildBento(); buildPlan('vista'); initTabs(); initFilters(); initModal();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.config({ nullTargetWarn: false });

  /* ---------------------------------------------------------
     Lenis (scroll suave)
     --------------------------------------------------------- */
  var lenis = null;
  if (!reduce && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  function scrollToEl(target) {
    var el = typeof target === 'string' ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -60, duration: 1.4 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: reduce ? 'auto' : 'smooth' });
  }
  $$('a[data-scroll]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (href && href.charAt(0) === '#') { e.preventDefault(); scrollToEl(href); }
    });
  });
  $('.topbar__logo').addEventListener('click', function (e) { e.preventDefault(); if (lenis) lenis.scrollTo(0, { duration: 1.6 }); else window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---------------------------------------------------------
     Split de palavras (preserva <em>, <strong>, <br>)
     --------------------------------------------------------- */
  function splitWords(el, cls, inner) {
    var out = [];
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = cls;
            if (inner) { var i = document.createElement('span'); i.textContent = part; w.appendChild(i); out.push(i); }
            else { w.textContent = part; out.push(w); }
            frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') { walk(n); }
      });
    })(el);
    return out;
  }

  /* ---------------------------------------------------------
     Botões magnéticos + preenchimento a partir do cursor
     --------------------------------------------------------- */
  function initMagnetic(root) {
    $$('[data-magnetic]', root).forEach(function (el) {
      if (el.__mag) return; el.__mag = true;
      el.addEventListener('pointerenter', setFill);
      el.addEventListener('pointermove', setFill);
      el.addEventListener('pointerleave', setFill);
      if (!finePointer || reduce) return;
      var xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
      var yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.28);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
      });
      el.addEventListener('pointerleave', function () {
        gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)', overwrite: 'auto' });
      });
    });
    function setFill(e) {
      var el = e.currentTarget, r = el.getBoundingClientRect();
      el.style.setProperty('--x', (e.clientX - r.left) + 'px');
      el.style.setProperty('--y', (e.clientY - r.top) + 'px');
    }
  }
  initMagnetic(document);

  /* ---------------------------------------------------------
     INTRO : carta 3D
     --------------------------------------------------------- */
  var intro = $('#intro');
  var stage = $('.intro__stage');
  var letter = $('#letter');
  var glare = $('.letter__glare');
  var sheet1 = $('.letter__sheet--1');
  var sheet2 = $('.letter__sheet--2');
  var introOpen = true;
  var opened = false;

  gsap.set(sheet1, { y: -14, z: -30, rotation: -3.5, scale: 0.97 });
  gsap.set(sheet2, { y: -26, z: -60, rotation: 3, scale: 0.93 });

  // entrada
  var introIn = gsap.timeline({ delay: 0.15 });
  introIn
    .from(stage, { y: 160, rotationX: 38, opacity: 0, duration: 1.5, ease: 'expo.out' })
    .from([sheet1, sheet2], { y: 0, rotation: 0, scale: 1, duration: 1.1, ease: 'expo.out', stagger: 0.08 }, 0.45)
    .from('[data-in]', { y: 26, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, 0.5)
    .from('.intro__hint', { opacity: 0, y: 10, duration: 0.8 }, 1.1);

  // tilt + flutuação
  var tgt = { rx: 0, ry: 0, gx: 50, gy: 0 }, cur = { rx: 0, ry: 0, gx: 50, gy: 0 };
  function onIntroMove(e) {
    var nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
    tgt.ry = nx * 16; tgt.rx = -ny * 12;
    tgt.gx = 50 + nx * 90; tgt.gy = ny * 100 + 30;
  }
  if (finePointer && !reduce) window.addEventListener('pointermove', onIntroMove, { passive: true });
  function tiltTick() {
    if (!introOpen) return;
    var t = performance.now() / 1000;
    cur.rx += (tgt.rx - cur.rx) * 0.08; cur.ry += (tgt.ry - cur.ry) * 0.08;
    cur.gx += (tgt.gx - cur.gx) * 0.08; cur.gy += (tgt.gy - cur.gy) * 0.08;
    var fy = reduce ? 0 : Math.sin(t * 1.1) * 6, fr = reduce ? 0 : Math.sin(t * 0.7) * 1.2;
    letter.style.transform = 'translate3d(0,' + fy.toFixed(2) + 'px,0) rotateX(' + (cur.rx + fr).toFixed(2) + 'deg) rotateY(' + (cur.ry - fr * .6).toFixed(2) + 'deg)';
    glare.style.setProperty('--gx', cur.gx.toFixed(1) + '%');
    glare.style.setProperty('--gy', cur.gy.toFixed(1) + '%');
  }
  gsap.ticker.add(tiltTick);

  // saída (arrasta pra cima)
  function openProposal() {
    if (opened) return; opened = true;
    introIn.progress(1);
    var tl = gsap.timeline({ onComplete: afterIntro });
    var btn = $('#openProposal');
    tl.to(btn, { scale: 0.94, duration: 0.12, ease: 'power2.out' })
      .to(btn, { scale: 1, duration: 0.4, ease: 'elastic.out(1,0.5)' })
      .to(sheet1, { y: -70, rotation: -9, duration: 0.6, ease: 'power3.out' }, 0.05)
      .to(sheet2, { y: -110, rotation: 8, duration: 0.6, ease: 'power3.out' }, 0.05)
      .to(stage, { y: -30, scale: 0.97, duration: 0.45, ease: 'power2.out' }, 0.05)
      .to(stage, { y: -window.innerHeight * 0.55, rotationX: -14, duration: 1.15, ease: 'expo.inOut' }, 0.38)
      .fromTo(intro, { yPercent: 0, borderBottomLeftRadius: '0% 0%', borderBottomRightRadius: '0% 0%' },
        { yPercent: -100, borderBottomLeftRadius: '50% 16%', borderBottomRightRadius: '50% 16%', duration: 1.2, ease: 'expo.inOut' }, 0.42)
      .add(heroIn, 0.95);
  }
  function afterIntro() {
    introOpen = false;
    gsap.ticker.remove(tiltTick);
    window.removeEventListener('pointermove', onIntroMove);
    intro.style.display = 'none';
    intro.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lenis) lenis.start();
    ScrollTrigger.refresh();
  }
  $('#openProposal').addEventListener('click', openProposal);
  $('#openProposal2').addEventListener('click', openProposal);
  // rolar / arrastar pra cima também abre
  intro.addEventListener('wheel', function (e) { if (e.deltaY > 8) openProposal(); }, { passive: true });
  var ty0 = null;
  intro.addEventListener('touchstart', function (e) { ty0 = e.touches[0].clientY; }, { passive: true });
  intro.addEventListener('touchmove', function (e) { if (ty0 !== null && ty0 - e.touches[0].clientY > 50) { ty0 = null; openProposal(); } }, { passive: true });
  window.addEventListener('keydown', function (e) {
    if (introOpen && !opened && (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') && document.activeElement.tagName !== 'BUTTON') { e.preventDefault(); openProposal(); }
  });

  /* ---------------------------------------------------------
     HERO
     --------------------------------------------------------- */
  var heroWords = splitWords($('[data-hero-title]'), 'w', true);
  var floats = $$('.float');
  gsap.set(heroWords, { yPercent: 115 });
  gsap.set('[data-hero]', { opacity: 0, y: 24 });
  floats.forEach(function (f, i) {
    gsap.set(f, { opacity: 0, scale: 0.7, rotation: (i % 2 ? 1 : -1) * (4 + (i % 3) * 2), y: 60 });
  });

  function heroIn() {
    var tl = gsap.timeline();
    tl.to(heroWords, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.06 })
      .to('[data-hero]', { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 }, 0.15)
      .to(floats, { opacity: 1, scale: 1, y: 0, duration: 1.4, ease: 'expo.out', stagger: 0.07 }, 0.1);
    return tl;
  }

  // parallax dos cards flutuantes (scroll)
  floats.forEach(function (f) {
    var d = parseFloat(f.getAttribute('data-depth')) || 1;
    gsap.to(f, { yPercent: -60 * d, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  });
  // parallax (mouse)
  if (finePointer && !reduce) {
    var movers = floats.map(function (f) {
      var d = parseFloat(f.getAttribute('data-depth')) || 1;
      return { d: d, x: gsap.quickTo(f, 'x', { duration: 1.2, ease: 'power3.out' }), y: gsap.quickTo(f, 'y', { duration: 1.2, ease: 'power3.out' }) };
    });
    $('#hero').addEventListener('pointermove', function (e) {
      var nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
      movers.forEach(function (m) { m.x(-nx * 40 * m.d); m.y(-ny * 30 * m.d); });
    });
  }
  gsap.to('.hero__content', { yPercent: 18, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* ---------------------------------------------------------
     Topbar + barra de progresso
     --------------------------------------------------------- */
  var topbar = $('#topbar'), progress = $('#progress');
  gsap.from(topbar, { yPercent: -100, opacity: 0, duration: 1, ease: 'expo.out', delay: 0.2 });
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: function (self) {
      progress.style.transform = 'scaleX(' + self.progress.toFixed(4) + ')';
      topbar.classList.toggle('is-solid', self.scroll() > 40);
    }
  });

  /* ---------------------------------------------------------
     Reveals genéricos
     --------------------------------------------------------- */
  $$('[data-split]').forEach(function (el) {
    var words = splitWords(el, 'w', true);
    gsap.set(words, { yPercent: 115 });
    ScrollTrigger.create({
      trigger: el, start: 'top 88%', once: true,
      onEnter: function () { gsap.to(words, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.045 }); }
    });
  });

  if (!reduce) {
    gsap.set('[data-reveal]', { opacity: 0, y: 36 });
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 90%', once: true,
      onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.09, overwrite: 'auto' }); }
    });
  }

  // contadores
  $$('[data-count]').forEach(function (el) {
    var end = parseFloat(el.getAttribute('data-count')), o = { v: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: function () { gsap.to(o, { v: end, duration: 2, ease: 'power3.out', onUpdate: function () { el.textContent = fmt(o.v); } }); }
    });
  });

  // fotos : parallax
  $$('[data-parallax]').forEach(function (el) {
    var v = parseFloat(el.getAttribute('data-parallax')) || 0;
    gsap.fromTo(el, { y: -v }, { y: v, ease: 'none', scrollTrigger: { trigger: el.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
    var img = $('img', el);
    gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom 40%', scrub: true } });
  });

  // fluxo de compra
  gsap.from('[data-flow]', { y: 50, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.flow', start: 'top 85%', once: true } });
  gsap.to('#flowFill', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.flow', start: 'top 75%', end: 'bottom 45%', scrub: true } });

  // 9 dobras
  gsap.from('[data-fold]', { y: 60, opacity: 0, duration: 1, ease: 'expo.out', stagger: { each: 0.06, grid: 'auto', from: 'start' }, scrollTrigger: { trigger: '.folds', start: 'top 85%', once: true } });

  // linha do tempo
  $$('[data-tl]').forEach(function (el) {
    gsap.from(el, { x: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    ScrollTrigger.create({ trigger: el, start: 'top 65%', onEnter: function () { el.classList.add('is-on'); }, onLeaveBack: function () { el.classList.remove('is-on'); } });
  });

  // simulação no celular
  initSim();

  // serviços
  gsap.from('[data-svc]', { x: -30, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.06, scrollTrigger: { trigger: '.svc-list', start: 'top 82%', once: true } });
  gsap.fromTo('.services__shot img', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.services__shot', start: 'top bottom', end: 'bottom 30%', scrub: true } });

  // marquee infinito (acelera com o scroll)
  var marquees = $$('[data-marquee]').map(function (row) {
    row.innerHTML += row.innerHTML;
    var dir = parseFloat(row.getAttribute('data-marquee'));
    var tw = gsap.fromTo(row, { xPercent: dir < 0 ? 0 : -50 }, { xPercent: dir < 0 ? -50 : 0, duration: 38, ease: 'none', repeat: -1 });
    return tw;
  });
  if (!reduce) {
    ScrollTrigger.create({
      trigger: '.marquee', start: 'top bottom', end: 'bottom top',
      onUpdate: function (self) {
        var v = Math.min(Math.abs(self.getVelocity()) / 400, 5);
        marquees.forEach(function (tw) { gsap.to(tw, { timeScale: 1 + v, duration: 0.3, overwrite: true }); });
      },
      onToggle: function (self) { marquees.forEach(function (tw) { self.isActive ? tw.play() : tw.pause(); }); }
    });
    // volta a velocidade normal quando o scroll para
    ScrollTrigger.addEventListener('scrollEnd', function () { marquees.forEach(function (tw) { gsap.to(tw, { timeScale: 1, duration: 0.8 }); }); });
  }

  // statement : palavras acendendo com o scroll
  $$('[data-words]').forEach(function (el) {
    var words = splitWords(el, 'sw', false);
    gsap.fromTo(words, { opacity: 0.14 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true } });
  });

  // final
  gsap.fromTo('.final__tex', { scale: 1.25, yPercent: -8 }, { scale: 1, yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  // tilt dos cards de modalidade
  if (finePointer && !reduce) {
    $$('[data-tilt]').forEach(function (el) {
      var rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
      var ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 8);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
      });
      el.addEventListener('pointerleave', function () { rx(0); ry(0); });
    });
  }

  /* ---------------------------------------------------------
     Portfólio
     --------------------------------------------------------- */
  buildBento();
  initFilters();
  initModal();
  if ($('#bento')) gsap.from('.card', { y: 70, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: '#bento', start: 'top 85%', once: true } });

  /* ---------------------------------------------------------
     Investimento
     --------------------------------------------------------- */
  buildPlan('vista', false);
  initTabs();
  ScrollTrigger.create({ trigger: '#priceCard', start: 'top 80%', once: true, onEnter: function () { animatePrice(0, PLANS.vista.price); } });

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); placeInk(); });

  /* =========================================================
     Funções compartilhadas (também usadas no fallback)
     ========================================================= */
  function initSim() {
    var screen = $('.phone__screen'); if (!screen) return;
    var tap = $('#simTap'), badge = $('#simBadge'), add = $('#simAdd'), drawer = $('#simDrawer'),
        checkout = $('#simCheckout'), wa = $('#simWa'), msg = $('#simMsg'), reply = $('#simReply');
    function placeTap(el) {
      var s = screen.getBoundingClientRect(), r = el.getBoundingClientRect();
      gsap.set(tap, { left: r.left - s.left + r.width / 2, top: r.top - s.top + r.height / 2 });
    }
    function press(el) {
      var t = gsap.timeline();
      t.call(placeTap, [el])
        .fromTo(tap, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.25, ease: 'power2.out' })
        .to(el, { scale: 0.94, duration: 0.1, yoyo: true, repeat: 1 }, '-=0.05')
        .to(tap, { opacity: 0, scale: 1.5, duration: 0.35 });
      return t;
    }
    gsap.set(drawer, { y: 0, yPercent: 105 });
    gsap.set(wa, { x: 0, xPercent: 105 });
    gsap.set([msg, reply], { opacity: 0 });
    if (reduce) { // estado final estático
      badge.textContent = '1'; gsap.set(wa, { x: 0, xPercent: 0 }); gsap.set([msg, reply], { opacity: 1 }); return;
    }
    var tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6, paused: true });
    tl.call(function () { badge.textContent = '0'; })
      .set(drawer, { yPercent: 105 }).set(wa, { xPercent: 105, opacity: 1 }).set([msg, reply], { opacity: 0 })
      .add(press(add), 1)
      .call(function () { badge.textContent = '1'; })
      .fromTo(badge, { scale: 0.3 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' })
      .to(drawer, { yPercent: 0, duration: 0.8, ease: 'expo.out' }, '+=0.3')
      .add(press(checkout), '+=0.7')
      .to(wa, { xPercent: 0, duration: 0.9, ease: 'expo.inOut' }, '+=0.05')
      .fromTo(msg, { opacity: 0, y: 14, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.6)' }, '+=0.2')
      .fromTo(reply, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '+=1')
      .to(wa, { opacity: 0, duration: 0.5 }, '+=2.4');
    ScrollTrigger.create({ trigger: '#phone', start: 'top 90%', end: 'bottom 10%', onToggle: function (self) { self.isActive ? tl.play() : tl.pause(); } });
  }

  function buildBento() {
    var bento = $('#bento'); if (!bento) return;
    bento.innerHTML = PROJECTS.map(function (p, i) {
      return '<button class="card ' + p.size + '" data-cat="' + p.cat + '" data-index="' + i + '" aria-label="Ver projeto: ' + esc(p.title) + '">' +
        '<img src="' + p.img + '" alt="" loading="lazy">' +
        '<span class="card__meta"><span><span class="mono">' + esc(p.label) + '</span><strong>' + esc(p.title) + '</strong></span>' +
        '<span class="card__go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span></span></button>';
    }).join('');
  }

  function initFilters() {
    var busy = false;
    $$('.filter').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (busy || btn.classList.contains('is-active')) return;
        $$('.filter').forEach(function (b) { var on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
        var f = btn.getAttribute('data-filter');
        var cards = $$('.card');
        function apply() {
          cards.forEach(function (c) { c.classList.toggle('is-hidden', !(f === 'all' || c.getAttribute('data-cat') === f)); });
          return cards.filter(function (c) { return !c.classList.contains('is-hidden'); });
        }
        if (!hasGSAP || reduce) { apply(); if (hasGSAP) ScrollTrigger.refresh(); return; }
        busy = true;
        gsap.to(cards, {
          opacity: 0, y: 16, duration: 0.25, ease: 'power2.in', overwrite: true,
          onComplete: function () {
            var visible = apply();
            gsap.set(cards, { clearProps: 'opacity,transform' });
            ScrollTrigger.refresh();
            gsap.fromTo(visible, { opacity: 0, y: 30, scale: 0.97 }, {
              opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'expo.out', stagger: 0.05,
              onComplete: function () { busy = false; }
            });
          }
        });
      });
    });
  }

  function initModal() {
    var modal = $('#modal'), body = $('#modalBody'), title = $('#modalTitle'), cat = $('#modalCat');
    var current = 0, lastFocus = null;

    function visibleIdx() {
      return $$('.card').filter(function (c) { return !c.classList.contains('is-hidden'); }).map(function (c) { return +c.getAttribute('data-index'); });
    }
    function render(i) {
      var p = PROJECTS[i]; current = i;
      cat.textContent = p.label;
      title.textContent = p.title;
      var html = '';
      if (p.behance) {
        html += '<iframe class="modal__frame" src="https://www.behance.net/embed/project/' + encodeURIComponent(p.behance) + '?ilo0=1" allowfullscreen loading="lazy" allow="clipboard-write" referrerpolicy="strict-origin-when-cross-origin" title="' + esc(p.title) + ' no Behance"></iframe>';
      } else {
        html += '<img src="' + p.img + '" alt="' + esc(p.title) + '">';
      }
      html += '<p>' + esc(p.desc) + '</p>';
      if (p.gallery) {
        html += '<div class="modal__gallery">' + p.gallery.slice(1).map(function (g) { return '<img src="' + g + '" alt="" loading="lazy">'; }).join('') + '</div>';
      }
      body.innerHTML = html;
      body.scrollTop = 0;
    }
    function open(i) {
      lastFocus = document.activeElement;
      render(i);
      modal.hidden = false;
      void modal.offsetWidth;
      modal.classList.add('is-open');
      document.documentElement.style.overflow = 'hidden';
      if (lenis) lenis.stop();
      setTimeout(function () { $('.icon-btn--close', modal).focus({ preventScroll: true }); }, 50);
    }
    function close() {
      if (modal.hidden) return;
      modal.classList.remove('is-open');
      document.documentElement.style.overflow = '';
      if (lenis) lenis.start();
      setTimeout(function () { modal.hidden = true; body.innerHTML = ''; }, 450);
      if (lastFocus) try { lastFocus.focus({ preventScroll: true }); } catch (_) {}
    }
    function step(d) {
      var list = visibleIdx(); if (!list.length) return;
      var pos = list.indexOf(current); pos = (pos + d + list.length) % list.length;
      var panel = $('.modal__panel', modal);
      panel.style.opacity = '0.4';
      setTimeout(function () { render(list[pos]); panel.style.opacity = ''; }, 140);
    }
    if ($('#bento')) $('#bento').addEventListener('click', function (e) {
      var c = e.target.closest('.card'); if (c) open(+c.getAttribute('data-index'));
    });
    $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', close); });
    $('[data-prev]', modal).addEventListener('click', function () { step(-1); });
    $('[data-next]', modal).addEventListener('click', function () { step(1); });
    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Tab') { // focus trap simples
        var f = $$('button, [href], iframe', modal).filter(function (x) { return x.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  var currentPlan = 'vista';
  function buildPlan(key, animate) {
    var p = PLANS[key], el = $('#priceBody'), html = '';
    var top = '<div class="pc-top"><span class="mono">Qual será meu investimento?</span><span class="mono">Proposta · ' + esc(client) + '</span></div>' +
      '<p class="pc-lead">' + p.lead + '</p>';
    if (p.type === 'price') {
      html = top +
        '<div class="pc-price">' + (p.was ? '<span class="pc-was">' + p.was + '</span>' : '') +
        '<span class="pc-amount"><small>R$</small><span data-amount>' + fmt(animate === false && hasGSAP && !reduce ? 0 : p.price) + '</span></span>' +
        '<span class="pc-per">' + p.per + '</span></div>' +
        '<div><span class="badge">' + p.badge + '</span></div>' +
        '<div class="pc-box"><div class="pc-box__head"><strong>' + p.box.title + '</strong><span class="badge badge--ghost" style="margin:0">' + p.box.tag + '</span></div>' +
        '<div class="pc-box__amt">' + p.box.amount + '<span>' + p.box.unit + '</span></div><p>' + p.box.text + '</p></div>' +
        '<div class="pc-row"><span class="chip-dark">' + p.row.chip + '</span><strong>' + p.row.strong + '</strong><span class="note">' + p.row.note + '</span></div>' +
        '<div class="pc-tags">' + p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>';
    } else {
      html = top +
        '<div class="pc-table">' + p.rows.map(function (r) {
          return '<div><span>' + r[0] + (r[2] ? '<em>' + r[2] + '</em>' : '') + '</span><strong>' + r[1] + '</strong></div>';
        }).join('') + '</div>' +
        '<p class="pc-lead" style="font-size:15px;color:rgba(255,255,255,.75)">' + p.note + '</p>';
    }
    var planName = $('.tab[data-plan="' + key + '"]') ? $('.tab[data-plan="' + key + '"]').textContent : '';
    html += '<div class="pc-actions"><a class="btn btn--lime" data-magnetic target="_blank" rel="noopener" href="' + ctaUrl(planName) + '">' +
      '<span class="btn__fill" aria-hidden="true"></span><span class="btn__label"><span>Quero fechar agora</span></span></a>' +
      '<a class="btn-circle btn-circle--lime" data-magnetic target="_blank" rel="noopener" aria-label="Quero fechar agora" href="' + ctaUrl(planName) + '">' + ARROW + '</a></div>';
    el.innerHTML = html;
    if (hasGSAP) initMagnetic(el);
  }

  function animatePrice(from, to) {
    var target = $('[data-amount]'); if (!target) return;
    if (!hasGSAP || reduce) { target.textContent = fmt(to); return; }
    var o = { v: from };
    gsap.to(o, { v: to, duration: 1.4, ease: 'expo.out', onUpdate: function () { target.textContent = fmt(o.v); } });
  }

  function switchPlan(key) {
    if (key === currentPlan) return;
    var prev = PLANS[currentPlan], next = PLANS[key];
    currentPlan = key;
    var el = $('#priceBody');
    if (!hasGSAP || reduce) { buildPlan(key); return; }
    gsap.killTweensOf(el.children);
    gsap.to(el.children, {
      opacity: 0, y: -12, duration: 0.22, ease: 'power2.in', stagger: 0.02,
      onComplete: function () {
        buildPlan(key);
        gsap.from(el.children, { opacity: 0, y: 18, duration: 0.6, ease: 'power3.out', stagger: 0.04 });
        if (next.type === 'price') animatePrice(prev.price || 0, next.price);
        ScrollTrigger.refresh();
      }
    });
    gsap.fromTo('#priceCard', { scale: 0.985 }, { scale: 1, duration: 0.8, ease: 'elastic.out(1,0.6)' });
  }

  function placeInk() {
    var a = $('.tab.is-active'), ink = $('.tabs__ink');
    if (!a || !ink) return;
    ink.style.width = a.offsetWidth + 'px';
    ink.style.transform = 'translateX(' + a.offsetLeft + 'px)';
  }
  function initTabs() {
    $$('.tab').forEach(function (t) {
      t.addEventListener('click', function () {
        $$('.tab').forEach(function (x) { var on = x === t; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', on); });
        placeInk();
        var bar = t.parentNode; if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: t.offsetLeft - bar.clientWidth / 2 + t.offsetWidth / 2, behavior: 'smooth' });
        if (hasGSAP) switchPlan(t.getAttribute('data-plan')); else { currentPlan = t.getAttribute('data-plan'); buildPlan(currentPlan); }
      });
    });
    placeInk();
    window.addEventListener('resize', placeInk);
  }
})();
