/* ============================================================================
   HONDON COLLECTION — app.js
   · films.js 데이터로 컬렉션(Spine) 카드와 In the Vault 인덱스를 렌더링
   · 스크롤 리빌 · 헤더 상태 · 스크롤 진행 바
   · Screening Room 모달 (유튜브 임베드 재생 / 준비 중 / 10부작 목록)
   ========================================================================== */
(function () {
  'use strict';

  const FILMS = Array.isArray(window.HONDON_FILMS) ? window.HONDON_FILMS : [];
  const VAULT = Array.isArray(window.HONDON_VAULT) ? window.HONDON_VAULT : [];
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── helpers ─────────────────────────────────────────────────────────── */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  /* ── reveal on scroll ────────────────────────────────────────────────── */
  let revealObserver = null;
  function initReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      els.forEach((el) => el.classList.add('in-view'));
      return;
    }
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => { if (!el.classList.contains('in-view')) revealObserver.observe(el); });
  }
  function observeNewReveals(root) {
    if (!revealObserver) {
      $$('.reveal', root).forEach((el) => el.classList.add('in-view'));
      return;
    }
    $$('.reveal', root).forEach((el) => revealObserver.observe(el));
  }

  /* ── youtube helpers ─────────────────────────────────────────────────── */
  // 영상 ID("RUfUdcmSR8I") 또는 임베드·시청 주소 어느 쪽을 넣어도 임베드 주소로 맞춘다.
  function videoIdFrom(value) {
    if (!value) return '';
    const raw = String(value).trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;
    const match = raw.match(/(?:youtube\.com\/(?:embed\/|watch\?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return match ? match[1] : '';
  }

  function embedUrl(value) {
    const id = videoIdFrom(value);
    return id ? `https://www.youtube.com/embed/${id}` : '';
  }

  function firstPlayablePartIndex(film) {
    if (!Array.isArray(film.parts)) return null;
    const index = film.parts.findIndex((p) => !!embedUrl(p.youtube));
    return index === -1 ? null : index;
  }

  // "available" (전편·단편 상영) | "partial" (일부 부작 상영) | "preparing"
  function screeningState(film) {
    if (film.status === 'available' || embedUrl(film.youtube)) return 'available';
    const first = firstPlayablePartIndex(film);
    if (first != null) {
      const all = film.parts.every((p) => !!embedUrl(p.youtube));
      return all ? 'available' : 'partial';
    }
    return 'preparing';
  }

  function statusLabel(film, state) {
    if (state === 'available') return 'Now Screening';
    if (state === 'partial') {
      const index = firstPlayablePartIndex(film);
      const part = (index != null && film.parts) ? film.parts[index] : null;
      return `Part ${part ? (part.ord || part.no) : 'I'} Screening`;
    }
    return 'In Preparation';
  }

  /* ── render: collection cards ────────────────────────────────────────── */
  function renderCard(film) {
    const state = screeningState(film);
    const available = state !== 'preparing';
    const meta = [film.year, film.runtime, film.director].filter(Boolean).map(esc).join(' &middot; ');
    return `
      <article class="card reveal" data-film-id="${esc(film.id)}">
        <button class="card-media" type="button" data-open-film="${esc(film.id)}" aria-label="《${esc(film.titleKo)}》 상영관 열기">
          <img src="${esc(film.cover)}" alt="${esc(film.coverAlt || film.titleKo)}" loading="lazy" decoding="async" width="1200" height="675">
          <span class="card-badge${available ? '' : ' is-off'}">${esc(statusLabel(film, state))}</span>
          <span class="card-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false"><path d="M8.5 5.5 L18.5 12 L8.5 18.5 Z" fill="currentColor"/></svg>
          </span>
        </button>
        <div class="card-body">
          <h3 class="card-title">${esc(film.titleKo)}</h3>
          <p class="card-meta">${meta}</p>
        </div>
      </article>`;
  }

  function renderCards() {
    const host = $('#cards');
    if (!host) return;
    host.innerHTML = FILMS.length ? FILMS.map(renderCard).join('') : '';
    observeNewReveals(host);
  }

  /* ── render: In the Vault ────────────────────────────────────────────── */
  function renderVault() {
    const host = $('#vaultList');
    if (!host) return;
    host.innerHTML = VAULT.map((v) => `
      <li class="vault-item reveal">
        <span class="vault-no" aria-hidden="true">${esc(v.no)}</span>
        <span class="vault-meta">
          <span class="vault-year">${esc(v.year)}</span>
          <span class="vault-director">${esc(v.director)}</span>
        </span>
        <span class="vault-title">${esc(v.titleKo)}<em>${esc(v.titleOrig)}</em></span>
        <span class="vault-state">In restoration</span>
      </li>`).join('');
    observeNewReveals(host);
  }

  /* ── header: scrolled state + progress + mobile menu ─────────────────── */
  function initHeader() {
    const header = $('#siteHeader');
    const bar = $('#scrollProgress');
    if (!header) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      header.classList.toggle('is-scrolled', y > 24);
      if (bar) {
        const doc = document.documentElement;
        const max = (doc.scrollHeight - window.innerHeight) || 1;
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max)).toFixed(4)})`;
      }
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();

    const toggle = $('.menu-toggle');
    const nav = $('#primaryNav');
    if (toggle && nav) {
      const setOpen = (open) => {
        header.classList.toggle('nav-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      };
      toggle.addEventListener('click', () => setOpen(!header.classList.contains('nav-open')));
      $$('a, button', nav).forEach((el) => el.addEventListener('click', () => setOpen(false)));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && header.classList.contains('nav-open')) setOpen(false);
      });
    }
  }

  /* ── Screening Room modal ────────────────────────────────────────────── */
  const modal = {
    root: null, dialog: null, stage: null, meta: null, parts: null,
    title: null, orig: null, spine: null, status: null, counter: null,
    prev: null, next: null,
    currentId: null, currentPart: null, lastFocus: null, clearTimer: 0
  };

  const filmIndexById = (id) => FILMS.findIndex((f) => f.id === id);

  function embedUrlFor(film, partIndex) {
    if (partIndex != null && Array.isArray(film.parts) && film.parts[partIndex]) {
      return embedUrl(film.parts[partIndex].youtube);
    }
    return embedUrl(film.youtube);
  }

  function withParams(url) {
    const sep = url.indexOf('?') === -1 ? '?' : '&';
    return url + sep + 'rel=0&modestbranding=1&playsinline=1';
  }

  function fillMeta(film) {
    if (!modal.meta) return;
    const specs = (film.specs || []).map((s) => `
      <div class="meta-item"><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join('');
    modal.meta.innerHTML = `
      ${specs}
      <p class="screening-synopsis">${esc(film.synopsis || film.lede || '')}</p>`;
  }

  function fillParts(film) {
    if (!modal.parts) return;
    if (!Array.isArray(film.parts) || !film.parts.length) {
      modal.parts.hidden = true;
      modal.parts.innerHTML = '';
      return;
    }
    modal.parts.hidden = false;
    const count = film.parts.length;
    modal.parts.innerHTML = `
      <p class="parts-title">${count === 10 ? 'Les Dix Épisodes' : 'Episodes'} — ${count} Parts</p>
      <ol class="part-list">
        ${film.parts.map((p, i) => {
          const has = !!embedUrl(p.youtube);
          const active = modal.currentPart === i && has;
          return `<li>
            <button class="part-btn${active ? ' is-active' : ''}" type="button" data-part="${i}" ${has ? '' : 'disabled aria-disabled="true"'}>
              <span class="p-ord" aria-hidden="true">${esc(p.ord || p.no)}</span>
              <span class="p-orig" lang="fr">${esc(p.titleOrig || '')}</span>
              <span class="p-ko">${esc(p.titleKo || '')}</span>
              <span class="p-state">${has ? '상영 중' : '준비 중'}</span>
            </button>
          </li>`;
        }).join('')}
      </ol>`;
  }

  function fillStage(film, partIndex) {
    if (!modal.stage) return;
    const url = embedUrlFor(film, partIndex);
    if (url) {
      const part = (partIndex != null && film.parts) ? film.parts[partIndex] : null;
      const title = part ? `${film.titleKo} ${part.ord || part.no}부 — ${part.titleOrig}` : `${film.titleKo} (${film.year})`;
      modal.stage.innerHTML = `
        <iframe src="${esc(withParams(url))}" title="${esc(title)}" loading="eager"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
      return;
    }
    const isArt = !!film.coverIsArt;
    const part = (partIndex != null && film.parts) ? film.parts[partIndex] : null;
    const hasSomeParts = firstPlayablePartIndex(film) != null;
    const note = film.parts && film.parts.length
      ? (hasSomeParts
          ? '이 편의 상영 링크는 아직 연결되지 않았습니다. 나머지 부작도 순차적으로 공개됩니다.'
          : `${film.parts.length}부작 각 편의 유튜브 상영 링크가 연결되는 대로 이 상영관에서 바로 재생됩니다.`)
      : '유튜브 상영 링크가 연결되는 대로 이 상영관에서 바로 재생됩니다.';
    modal.stage.innerHTML = `
      <div class="stage-preparing${isArt ? ' is-art' : ''}">
        <img class="stage-art" src="${esc(film.cover)}" alt="" aria-hidden="true">
        <div class="stage-plaque">
          <p class="st-kicker">Screening Room — In Preparation</p>
          <h3>${part ? esc(`${part.ord || part.no} · ${part.titleOrig}`) : '상영관 준비 중'}</h3>
          <p>${esc(part ? '이 편의 상영 링크는 아직 연결되지 않았습니다.' : note)}</p>
        </div>
      </div>`;
  }

  function updateModalChrome(film) {
    if (!modal.root) return;
    modal.spine.textContent = 'SPINE #' + film.spine;
    modal.status.textContent = statusLabel(film, screeningState(film));
    modal.title.textContent = film.titleKo;
    modal.orig.textContent = [film.titleOrig, film.year].filter(Boolean).join(' · ');
    const idx = filmIndexById(film.id);
    const last = FILMS.length ? FILMS[FILMS.length - 1].spine : film.spine;
    modal.counter.textContent = `${film.spine} / ${last}`;
    if (modal.prev) modal.prev.setAttribute('aria-label', `이전 척추: ${FILMS[(idx - 1 + FILMS.length) % FILMS.length].titleKo}`);
    if (modal.next) modal.next.setAttribute('aria-label', `다음 척추: ${FILMS[(idx + 1) % FILMS.length].titleKo}`);
  }

  function showFilm(id, partIndex) {
    const film = FILMS.find((f) => f.id === id);
    if (!film || !modal.root) return;
    window.clearTimeout(modal.clearTimer);
    modal.currentId = film.id;
    // 부작 목록이 있고 작품 단위 링크가 없으면, 공개된 첫 번째 부작부터 바로 연다.
    if (partIndex == null && !embedUrl(film.youtube)) {
      const first = firstPlayablePartIndex(film);
      if (first != null) partIndex = first;
    }
    modal.currentPart = (partIndex != null) ? partIndex : null;
    updateModalChrome(film);
    fillMeta(film);
    fillParts(film);
    fillStage(film, modal.currentPart);
    modal.dialog.scrollTop = 0;
  }

  function openScreening(id, partIndex) {
    if (!modal.root) return;
    const film = FILMS.find((f) => f.id === id) || FILMS[0];
    if (!film) return;
    modal.lastFocus = document.activeElement;
    showFilm(film.id, partIndex);
    modal.root.setAttribute('aria-hidden', 'false');
    modal.root.classList.add('is-open');
    document.body.classList.add('modal-open');
    window.setTimeout(() => { try { modal.dialog.focus({ preventScroll: true }); } catch (e) { modal.dialog.focus(); } }, 60);
  }

  function closeScreening() {
    if (!modal.root || !modal.root.classList.contains('is-open')) return;
    modal.root.classList.remove('is-open');
    modal.root.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    modal.clearTimer = window.setTimeout(() => {
      if (modal.stage) modal.stage.innerHTML = '';   // stop playback
    }, 500);
    if (modal.lastFocus && typeof modal.lastFocus.focus === 'function') {
      try { modal.lastFocus.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    }
    modal.currentId = null;
    modal.currentPart = null;
  }

  function stepFilm(dir) {
    if (!FILMS.length) return;
    let idx = filmIndexById(modal.currentId);
    if (idx === -1) idx = 0;
    idx = (idx + dir + FILMS.length) % FILMS.length;
    showFilm(FILMS[idx].id, null);
    try { modal.dialog.focus({ preventScroll: true }); } catch (e) { /* noop */ }
  }

  function trapFocus(e) {
    if (!modal.root || !modal.root.classList.contains('is-open') || e.key !== 'Tab') return;
    const focusables = $$('button:not([disabled]), a[href], iframe, [tabindex]:not([tabindex="-1"])', modal.dialog)
      .filter((el) => el.offsetParent !== null || el.tagName === 'IFRAME');
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === modal.dialog)) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }

  function initModal() {
    modal.root = $('#screening');
    if (!modal.root) return;
    modal.dialog = $('.screening-dialog', modal.root);
    modal.stage = $('#screeningStage');
    modal.meta = $('#screeningMeta');
    modal.parts = $('#screeningParts');
    modal.title = $('#screeningTitle');
    modal.orig = $('#screeningOrig');
    modal.spine = $('#screeningSpine');
    modal.status = $('#screeningStatus');
    modal.counter = $('#screeningCounter');
    modal.prev = $('#screeningPrev');
    modal.next = $('#screeningNext');

    document.addEventListener('click', (e) => {
      const opener = e.target.closest && e.target.closest('[data-open-film]');
      if (opener) {
        e.preventDefault();
        openScreening(opener.getAttribute('data-open-film'));
        return;
      }
      const closer = e.target.closest && e.target.closest('[data-close-screening]');
      if (closer) { closeScreening(); return; }
      const partBtn = e.target.closest && e.target.closest('.part-btn');
      if (partBtn && modal.root.classList.contains('is-open') && !partBtn.disabled) {
        const i = parseInt(partBtn.getAttribute('data-part'), 10);
        modal.currentPart = i;
        const film = FILMS.find((f) => f.id === modal.currentId);
        if (film) { fillParts(film); fillStage(film, i); }
      }
    });

    if (modal.prev) modal.prev.addEventListener('click', () => stepFilm(-1));
    if (modal.next) modal.next.addEventListener('click', () => stepFilm(1));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeScreening();
      trapFocus(e);
      if (modal.root.classList.contains('is-open') && !e.altKey && !e.metaKey && !e.ctrlKey) {
        if (e.key === 'ArrowLeft' && document.activeElement !== modal.dialog) stepFilm(-1);
        if (e.key === 'ArrowRight' && document.activeElement !== modal.dialog) stepFilm(1);
      }
    });
  }

  /* ── service worker (PWA app shell) ─────────────────────────────────── */
  function initServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    const register = () => {
      navigator.serviceWorker.register('sw.js').catch((err) => {
        // 등록 실패는 사이트 이용을 막지 않는다.
        console.warn('[HONDON] Service worker registration failed:', err);
      });
    };
    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register, { once: true });
  }

  /* ── boot ─────────────────────────────────────────────────────────────── */
  function boot() {
    initReveal();
    renderCards();
    renderVault();
    initHeader();
    initModal();
    initServiceWorker();

    window.requestAnimationFrame(() => document.body.classList.add('is-loaded'));

    // deep link: ?film=moon-1902  or  ?film=les-vampires-1915&part=2 (1-based)
    try {
      const params = new URLSearchParams(window.location.search);
      const filmId = params.get('film');
      if (filmId && FILMS.some((f) => f.id === filmId)) {
        const part = params.get('part');
        const partIdx = part ? Math.max(0, Math.min(9, parseInt(part, 10) - 1)) : null;
        window.setTimeout(() => openScreening(filmId, Number.isNaN(partIdx) ? null : partIdx), 500);
      }
    } catch (e) { /* noop */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
