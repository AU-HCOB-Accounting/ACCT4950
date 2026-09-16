/* ACCT 4950 · VITA deck runtime — scaling, keyboard + button navigation, overview,
   document view, autofit, solution reveal.  Written to keep the deck usable with a
   keyboard alone and with a screen reader: inactive slides carry the `hidden`
   attribute, the current slide's heading receives focus on every change, the counter
   is a live region, and the same content is available un-scaled in document view. */
(function () {
  'use strict';
  var stage = document.getElementById('stage');
  if (!stage) return;
  var slides = [].slice.call(stage.querySelectorAll('.slide'));
  var i = 0, ov = false, doc = false;

  function el(t, id, cls) { var e = document.createElement(t); if (id) e.id = id; if (cls) e.className = cls; return e; }
  function btn(label, title, fn) {
    var b = el('button'); b.type = 'button'; b.textContent = label; b.title = title; b.setAttribute('aria-label', title);
    b.addEventListener('click', fn); return b;
  }

  /* ---- chrome ---- */
  var bar = el('div', 'bar'), num = el('div', 'num'), tag = el('div', 'tag');
  bar.setAttribute('aria-hidden', 'true');
  tag.textContent = document.body.getAttribute('data-tag') || '';
  num.setAttribute('aria-live', 'polite'); num.setAttribute('aria-atomic', 'true');

  var nav = el('nav', 'nav'); nav.setAttribute('aria-label', 'Slide navigation');
  var prevB = btn('← Prev', 'Previous slide', function () { show(i - 1); });
  var nextB = btn('Next →', 'Next slide', function () { show(i + 1); });
  var cnt = el('span', null, 'cnt'); cnt.setAttribute('aria-hidden', 'true');
  var docB = btn('Document view', 'Switch between slide view and a scrollable document view (D)', function () { setDoc(!doc); });
  docB.setAttribute('aria-pressed', 'false');
  var ovB = btn('Overview', 'Show every slide as a thumbnail (O)', function () { overview(!ov); });
  var hint = el('span', null, 'hint'); hint.textContent = 'Keys: ← → slides · D document · O overview · F full screen · S show answers · Ctrl+P print';
  nav.appendChild(prevB); nav.appendChild(cnt); nav.appendChild(nextB); nav.appendChild(docB); nav.appendChild(ovB); nav.appendChild(hint);
  document.body.appendChild(nav);

  /* every slide gets a focus target; the heading is the natural one */
  slides.forEach(function (s, k) {
    var h = s.querySelector('h1, h2');
    if (h && !h.id) h.id = 'sh' + (k + 1);
    s.setAttribute('tabindex', '-1');
    s.setAttribute('role', 'region');
    if (h) s.setAttribute('aria-labelledby', h.id);
    s.setAttribute('data-n', String(k + 1));
    s.querySelectorAll('.qbox').forEach(function (q) {
      var b = q.querySelector('.solbtn'); if (b) { b.type = 'button'; b.setAttribute('aria-expanded', 'false'); }
    });
  });

  function fit() {
    if (ov || doc) return;
    var s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    stage.style.transform = 'scale(' + s + ')';
    stage.style.left = ((window.innerWidth - 1280 * s) / 2) + 'px';
    stage.style.top = ((window.innerHeight - 720 * s) / 2) + 'px';
  }

  /* shrink a slide's content if it overflows the 720px canvas (safety net, not a licence) */
  function autofit(sl) {
    var f = sl.querySelector(':scope > .fit');
    if (!f) {
      f = document.createElement('div'); f.className = 'fit';
      while (sl.firstChild) f.appendChild(sl.firstChild);
      sl.appendChild(f); f.style.width = '100%';
    }
    if (doc || ov) { f.style.transform = ''; f.style.width = '100%'; return; }
    f.style.transform = '';
    var pad = 50 + 66;
    if (sl.classList.contains('title') || sl.classList.contains('section')) pad = 140;
    var avail = 720 - pad, h = f.scrollHeight;
    if (h > avail) {
      var k = Math.max(0.62, avail / h);
      f.style.transform = 'scale(' + k + ')'; f.style.width = (100 / k) + '%';
      sl.setAttribute('data-fit', k.toFixed(3));
    } else { f.style.width = '100%'; sl.removeAttribute('data-fit'); }
  }

  function show(n, noFocus) {
    i = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach(function (s, k) {
      s.classList.toggle('on', k === i);
      if (doc) s.removeAttribute('hidden'); else if (k === i) s.removeAttribute('hidden'); else s.setAttribute('hidden', '');
    });
    var cur = slides[i];
    autofit(cur);
    cur.appendChild(bar); cur.appendChild(num); cur.appendChild(tag);
    num.textContent = 'Slide ' + (i + 1) + ' of ' + slides.length;
    cnt.textContent = (i + 1) + ' / ' + slides.length;
    bar.style.width = ((i + 1) / slides.length * 100) + '%';
    prevB.disabled = (i === 0); nextB.disabled = (i === slides.length - 1);
    if (history.replaceState) history.replaceState(null, '', '#' + (i + 1));
    if (!noFocus && !doc) cur.focus({ preventScroll: true });
    if (doc) cur.scrollIntoView({ block: 'start' });
  }

  function overview(on) {
    if (doc && on) setDoc(false);
    ov = on;
    document.body.classList.toggle('ov', on);
    ovB.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (on) {
      stage.style.transform = 'none';
      slides.forEach(function (s) { s.removeAttribute('hidden'); autofit(s); });
    } else { fit(); show(i, true); }
  }

  function setDoc(on) {
    if (ov && on) overview(false);
    doc = on;
    document.body.classList.toggle('doc', on);
    docB.setAttribute('aria-pressed', on ? 'true' : 'false');
    docB.textContent = on ? 'Slide view' : 'Document view';
    if (on) {
      stage.style.transform = 'none'; stage.style.left = ''; stage.style.top = '';
      slides.forEach(function (s) { s.removeAttribute('hidden'); autofit(s); });
      slides[i].scrollIntoView({ block: 'start' });
    } else { fit(); show(i, true); slides.forEach(autofitLazy); }
    try { localStorage.setItem('vita-view', on ? 'doc' : 'slide'); } catch (e) { /* storage may be unavailable */ }
  }
  function autofitLazy(s) { if (s.classList.contains('on')) autofit(s); }

  function reveal(q) {
    q.classList.add('revealed');
    var b = q.querySelector('.solbtn'); if (b) b.setAttribute('aria-expanded', 'true');
    var s = q.querySelector('.sol'); if (s) { s.setAttribute('tabindex', '-1'); }
  }

  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target, tagName = (t && t.tagName) || '';
    var inControl = /^(BUTTON|A|INPUT|TEXTAREA|SELECT)$/.test(tagName);
    var k = e.key;
    if (ov) { if (k === 'o' || k === 'O' || k === 'Escape') { overview(false); e.preventDefault(); } return; }
    if (inControl && (k === ' ' || k === 'Enter')) return;          // let the control act
    if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !doc) || (k === 'Enter' && !doc)) { show(i + 1); e.preventDefault(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || (k === 'Backspace' && !doc)) { show(i - 1); e.preventDefault(); }
    else if (k === 'Home' && !doc) { show(0); e.preventDefault(); }
    else if (k === 'End' && !doc) { show(slides.length - 1); e.preventDefault(); }
    else if (k === 'o' || k === 'O') { overview(true); e.preventDefault(); }
    else if (k === 'd' || k === 'D') { setDoc(!doc); e.preventDefault(); }
    else if (k === 'f' || k === 'F') {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
      e.preventDefault();
    }
    else if (k === 's' || k === 'S') {                     // reveal every solution on this slide
      slides[i].querySelectorAll('.qbox').forEach(reveal); autofit(slides[i]); e.preventDefault();
    }
  });

  stage.addEventListener('click', function (e) {
    if (ov) {
      var s = e.target.closest('.slide');
      if (s) { overview(false); show(slides.indexOf(s)); }
      return;
    }
    var b = e.target.closest('.solbtn');
    if (b) { var q = b.closest('.qbox'); reveal(q); autofit(slides[i]); var so = q.querySelector('.sol'); if (so) so.focus(); }
  });

  window.addEventListener('resize', function () { fit(); if (!ov && !doc) autofit(slides[i]); });
  window.addEventListener('beforeprint', function () {
    stage.style.transform = 'none';
    slides.forEach(function (s) {
      s.removeAttribute('hidden');
      var f = s.querySelector(':scope > .fit'); if (f) { f.style.transform = ''; f.style.width = '100%'; }
    });
  });
  window.addEventListener('afterprint', function () { if (doc) setDoc(true); else { fit(); show(i, true); } });
  window.addEventListener('hashchange', function () {
    var h = parseInt((location.hash || '').slice(1), 10);
    if (h > 0 && h - 1 !== i) show(h - 1);
  });

  /* start: narrow screens open in document view; otherwise remember the last choice */
  var pref = null;
  try { pref = localStorage.getItem('vita-view'); } catch (e) { pref = null; }
  var h0 = parseInt((location.hash || '').slice(1), 10);
  i = h0 > 0 ? Math.min(h0 - 1, slides.length - 1) : 0;
  if (window.innerWidth < 760 || pref === 'doc') { show(i, true); setDoc(true); }
  else { fit(); show(i, true); }
})();
