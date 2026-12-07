// Flashcards with Spaced Repetition - a static, no-server MicroSim.
// CANVAS_HEIGHT: 600
// Everything runs in the browser. Decks and review progress are kept in localStorage.
(function () {
  'use strict';

  var DECK_URL = 'deck.json';
  var LS_DECK = 'ibook.flashcards.customDeck';
  var LS_PROGRESS = 'ibook.flashcards.progress.';
  var FALLBACK = { title: 'Sample deck', cards: [
    { front: 'MicroSim', back: 'A small interactive simulation embedded in a page with an iframe.' },
    { front: 'Spaced repetition', back: 'Reviewing material at increasing intervals to strengthen long-term memory.' },
    { front: 'Learning graph', back: 'A directed graph of concepts where edges point to prerequisites.' }
  ] };

  var $ = function (id) { return document.getElementById(id); };
  var state = { deck: null, builtin: null, mode: 'study', order: [], pos: 0, flipped: false,
                queue: [], sessionTotal: 0, progress: {}, deckKey: '' };

  // ---------- storage (may be blocked inside a third-party iframe) ----------
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  function lsDel(k) { try { window.localStorage.removeItem(k); } catch (e) { /* ignore */ } }

  // ---------- helpers ----------
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function today() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
  function shuffled(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function say(el, text, isErr) { el.textContent = text; el.className = 'msg' + (isErr ? ' err' : ''); }
  function typing(e) { var t = e.target && e.target.tagName; return t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT'; }

  // ---------- deck parsing ----------
  function norm(o) {
    if (!o) return null;
    var f = o.front || o.term || o.question || o.q || o.word, b = o.back || o.definition || o.answer || o.a || o.meaning;
    if (typeof f !== 'string' || typeof b !== 'string') return null;
    f = f.trim(); b = b.trim();
    return f && b ? { front: f, back: b } : null;
  }
  function csvSplit(line) {
    var out = [], cur = '', q = false;
    for (var i = 0; i < line.length; i++) {
      var c = line[i];
      if (q) { if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
      else if (c === '"') q = true;
      else if (c === ',') { out.push(cur); cur = ''; }
      else cur += c;
    }
    out.push(cur);
    return out;
  }
  function parseCards(text) {
    text = (text || '').replace(/^\s*```[a-z]*\s*$/gim, '').trim();
    if (!text) return { cards: [], title: '' };
    if (text[0] === '[' || text[0] === '{') {
      try {
        var j = JSON.parse(text), title = '';
        if (!Array.isArray(j)) { title = j.title || ''; j = j.cards || []; }
        return { cards: j.map(norm).filter(Boolean), title: title };
      } catch (e) { /* fall through to line parsing */ }
    }
    var cards = [];
    text.split(/\r?\n/).forEach(function (line) {
      line = line.trim();
      if (!line || line[0] === '#') return;
      var parts;
      if (line.indexOf('\t') >= 0) parts = line.split('\t');
      else if (line.indexOf('::') >= 0) parts = [line.slice(0, line.indexOf('::')), line.slice(line.indexOf('::') + 2)];
      else if (line.indexOf(' | ') >= 0) parts = [line.slice(0, line.indexOf(' | ')), line.slice(line.indexOf(' | ') + 3)];
      else parts = csvSplit(line);
      if (parts.length >= 2) {
        var c = norm({ front: parts[0], back: parts.slice(1).join(', ') });
        if (c) cards.push(c);
      }
    });
    return { cards: cards, title: '' };
  }

  // ---------- spaced repetition (a simplified SM-2) ----------
  function schedule(rec, r) {
    rec = rec ? { ease: rec.ease, interval: rec.interval, reps: rec.reps, due: rec.due } : { ease: 2.5, interval: 0, reps: 0, due: today() };
    if (r === 0) { rec.reps = 0; rec.interval = 0; rec.ease = Math.max(1.3, rec.ease - 0.2); }
    else {
      if (r === 1) { rec.interval = Math.max(1, Math.round((rec.interval || 1) * 1.2)); rec.ease = Math.max(1.3, rec.ease - 0.15); }
      else if (r === 2) { rec.interval = rec.reps === 0 ? 1 : rec.reps === 1 ? 3 : Math.round(rec.interval * rec.ease); }
      else { rec.interval = rec.reps === 0 ? 3 : Math.max(4, Math.round((rec.interval || 1) * rec.ease * 1.3)); rec.ease += 0.15; }
      rec.reps++;
    }
    rec.due = today() + rec.interval;
    return rec;
  }
  function ivLabel(d) { return d <= 0 ? 'this session' : d === 1 ? '1 day' : d < 30 ? d + ' days' : d < 365 ? Math.round(d / 30) + ' mo' : Math.round(d / 365) + ' yr'; }
  function saveProgress() { lsSet(LS_PROGRESS + state.deckKey, JSON.stringify(state.progress)); }
  function loadProgress() {
    state.deckKey = hash(state.deck.title + '|' + state.deck.cards.length + '|' + state.deck.cards[0].front);
    var raw = lsGet(LS_PROGRESS + state.deckKey);
    try { state.progress = raw ? JSON.parse(raw) : {}; } catch (e) { state.progress = {}; }
  }
  function counts() {
    var t = today(), n = 0, due = 0, learned = 0;
    state.deck.cards.forEach(function (c) {
      var r = state.progress[c.front];
      if (!r) n++; else { if (r.due <= t) due++; if (r.reps >= 2) learned++; }
    });
    return { n: n, due: due, learned: learned };
  }
  function buildQueue() {
    var t = today(), limit = parseInt($('new-limit').value, 10) || 10, due = [], fresh = [];
    state.deck.cards.forEach(function (c, i) {
      var r = state.progress[c.front];
      if (!r) fresh.push(i); else if (r.due <= t) due.push(i);
    });
    state.queue = shuffled(due).concat(fresh.slice(0, limit));
    state.sessionTotal = state.queue.length;
  }

  // ---------- rendering ----------
  function sizeClass(el, text) { el.className = 'face-text' + (text.length > 220 ? ' long' : text.length > 110 ? ' medium' : ''); }
  function currentCard() {
    if (state.mode === 'study') return state.deck.cards[state.order[state.pos]];
    return state.queue.length ? state.deck.cards[state.queue[0]] : null;
  }
  function setFlipped(f) {
    state.flipped = f;
    $('card').classList.toggle('flipped', f);
    $('card').setAttribute('aria-pressed', f ? 'true' : 'false');
    var c = currentCard();
    if (state.mode === 'review') {
      $('show-answer').hidden = f;
      $('ratings').hidden = !f;
      if (f && c) {
        var rec = state.progress[c.front];
        for (var r = 0; r < 4; r++) $('iv' + r).textContent = ivLabel(schedule(rec, r).interval);
      }
    }
  }
  function renderCard() {
    var c = currentCard(), card = $('card');
    var showDone = state.mode === 'review' && !c;
    $('done').hidden = !showDone;
    card.style.visibility = showDone ? 'hidden' : 'visible';
    if (showDone) {
      var k = counts();
      $('done-text').textContent = state.sessionTotal === 0
        ? 'Nothing is due right now. ' + k.learned + ' of ' + state.deck.cards.length + ' cards are learned. Come back tomorrow, or raise the new cards per session.'
        : 'You reviewed ' + state.sessionTotal + ' card' + (state.sessionTotal === 1 ? '' : 's') + '. ' + k.learned + ' of ' + state.deck.cards.length + ' are learned; ' + k.n + ' are still new.';
      $('show-answer').hidden = true; $('ratings').hidden = true;
      return;
    }
    // reset flip without animating the new text into view
    $('card').querySelector('.inner').style.transition = 'none';
    setFlipped(false);
    $('front-text').textContent = c.front; sizeClass($('front-text'), c.front);
    $('back-text').textContent = c.back; sizeClass($('back-text'), c.back);
    void card.offsetWidth;
    $('card').querySelector('.inner').style.transition = '';
    card.setAttribute('aria-label', 'Flashcard: ' + c.front + '. Press Space or Enter to flip and hear the answer.');
  }
  function renderStats() {
    var k = counts(), s = $('stats');
    s.textContent = '';
    function item(label, v) { var span = document.createElement('span'); span.appendChild(document.createTextNode(label + ' ')); var b = document.createElement('b'); b.textContent = v; span.appendChild(b); s.appendChild(span); }
    if (state.mode === 'review') {
      item('New', k.n); item('Due', k.due); item('Learned', k.learned);
      item('Left this session', state.queue.length);
    } else {
      item('Cards', state.deck.cards.length);
      item('Learned in review', k.learned);
    }
    $('deck-name').textContent = state.deck.title;
    $('deck-name').title = state.deck.title;
    $('counter').textContent = (state.pos + 1) + ' / ' + state.order.length;
    $('prev').disabled = state.pos === 0;
    $('next').disabled = state.pos >= state.order.length - 1;
  }
  function render() {
    var create = state.mode === 'create';
    $('panel-cards').hidden = create;
    $('panel-create').hidden = !create;
    ['study', 'review', 'create'].forEach(function (m) {
      var t = $('tab-' + m); t.setAttribute('aria-selected', m === state.mode ? 'true' : 'false'); t.tabIndex = m === state.mode ? 0 : -1;
    });
    if (create) return;
    $('study-controls').hidden = state.mode !== 'study';
    $('review-controls').hidden = state.mode !== 'review';
    $('review-settings').hidden = state.mode !== 'review';
    renderCard(); renderStats();
  }
  // Move focus to the card after a tab switch so Space / arrows / 1-4 work immediately.
  function focusCard() { var c = $('card'); if (c.style.visibility !== 'hidden') c.focus({ preventScroll: true }); }

  // ---------- actions ----------
  function setMode(m) {
    state.mode = m;
    if (m === 'study') { state.pos = Math.min(state.pos, state.order.length - 1); }
    if (m === 'review') buildQueue();
    if (m === 'create') {
      $('deck-title').value = state.deck === state.builtin ? '' : state.deck.title;
      if (!$('deck-text').value && state.deck !== state.builtin) $('deck-text').value = state.deck.cards.map(function (c) { return c.front + ' :: ' + c.back; }).join('\n');
    }
    render();
  }
  function setDeck(deck) {
    state.deck = deck; loadProgress();
    state.order = deck.cards.map(function (_, i) { return i; });
    if ($('shuffle').checked) state.order = shuffled(state.order);
    state.pos = 0;
  }
  function flip() { if (currentCard()) setFlipped(!state.flipped); }
  function move(d) {
    var p = state.pos + d;
    if (p < 0 || p >= state.order.length) return;
    state.pos = p; renderCard(); renderStats();
  }
  function rate(r) {
    var c = currentCard(); if (!c || !state.flipped) return;
    var idx = state.queue.shift();
    state.progress[c.front] = schedule(state.progress[c.front], r);
    if (r === 0) state.queue.push(idx);   // see it again before the session ends
    saveProgress(); render();
  }

  // ---------- AI prompt (to paste into any chatbot) ----------
  function aiPrompt() {
    var topic = $('ai-topic').value.trim();
    var json = 'Respond ONLY with a valid JSON array in exactly this format and put no text outside the array:\n[\n  { "front": "Term or question (1-5 words ideal)", "back": "Definition or answer (under 50 words)" }\n]';
    if ($('ai-kind').value === 'text') {
      return 'Extract flashcards from the text I paste after this prompt. Find the key terms and a clear definition for each, using only what the text says. Make between 3 and 10 cards.\n' + json + '\n\nText:\n' + (topic || '[paste your text here]');
    }
    return 'Create exactly 10 concise, accurate flashcards about "' + (topic || '[your topic]') + '". Use specific terms or questions on the front and clear, brief explanations on the back.\n' + json;
  }
  function copyText(text, el) {
    function ok() { say(el, 'Prompt copied. Paste it into your AI chatbot, then paste its answer into the box above.'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback);
    else fallback();
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch (e) { say(el, 'Could not copy automatically. Select the prompt text and copy it.', true); }
      document.body.removeChild(ta);
    }
  }

  // ---------- events ----------
  function wire() {
    ['study', 'review', 'create'].forEach(function (m) {
      $('tab-' + m).addEventListener('click', function () { setMode(m); if (m !== 'create') focusCard(); });
    });
    $('card').addEventListener('click', flip);
    $('flip').addEventListener('click', flip);
    $('show-answer').addEventListener('click', flip);
    $('prev').addEventListener('click', function () { move(-1); });
    $('next').addEventListener('click', function () { move(1); });
    $('shuffle').addEventListener('change', function () {
      var cur = state.order[state.pos];
      state.order = state.deck.cards.map(function (_, i) { return i; });
      if (this.checked) state.order = shuffled(state.order);
      state.pos = Math.max(0, state.order.indexOf(cur));
      renderCard(); renderStats();
    });
    $('ratings').addEventListener('click', function (e) { var b = e.target.closest('button[data-r]'); if (b) rate(parseInt(b.dataset.r, 10)); });
    $('again-session').addEventListener('click', function () { buildQueue(); render(); });
    $('new-limit').addEventListener('change', function () { buildQueue(); render(); });
    $('reset-progress').addEventListener('click', function () {
      if (window.confirm('Reset all review progress for this deck?')) { state.progress = {}; lsDel(LS_PROGRESS + state.deckKey); buildQueue(); render(); }
    });

    $('use-deck').addEventListener('click', function () {
      var r = parseCards($('deck-text').value);
      if (!r.cards.length) { say($('deck-msg'), 'No cards found. Use one "term :: definition" per line, CSV, or a JSON array.', true); return; }
      var title = $('deck-title').value.trim() || r.title || 'My flashcards';
      var deck = { title: title, cards: r.cards };
      lsSet(LS_DECK, JSON.stringify(deck));
      setDeck(deck);
      say($('deck-msg'), 'Loaded ' + r.cards.length + ' cards.');
      setMode('study');
    });
    $('file').addEventListener('change', function () {
      var f = this.files && this.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        var r = parseCards(String(rd.result));
        $('deck-text').value = String(rd.result);
        if (!$('deck-title').value) $('deck-title').value = r.title || f.name.replace(/\.[^.]+$/, '');
        say($('deck-msg'), r.cards.length ? 'Read ' + r.cards.length + ' cards from ' + f.name + '. Press "Use this deck".' : 'No cards found in ' + f.name + '.', !r.cards.length);
      };
      rd.readAsText(f);
      this.value = '';
    });
    $('download').addEventListener('click', function () {
      var blob = new Blob([JSON.stringify({ title: state.deck.title, cards: state.deck.cards }, null, 1)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = (state.deck.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'deck') + '.json';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
    });
    $('builtin').addEventListener('click', function () {
      lsDel(LS_DECK); setDeck(state.builtin); $('deck-text').value = ''; $('deck-title').value = '';
      say($('deck-msg'), 'Back to the built-in glossary deck.'); setMode('study');
    });
    $('copy-prompt').addEventListener('click', function () { copyText(aiPrompt(), $('ai-msg')); });

    document.addEventListener('keydown', function (e) {
      if (typing(e) || state.mode === 'create' || e.ctrlKey || e.metaKey || e.altKey) return;
      var k = e.key;
      if (k === ' ' || k === 'Enter') { if (e.target.tagName === 'BUTTON') return; e.preventDefault(); flip(); }
      else if (k === 'ArrowUp' || k === 'ArrowDown') { e.preventDefault(); flip(); }
      else if (state.mode === 'study' && k === 'ArrowLeft') move(-1);
      else if (state.mode === 'study' && k === 'ArrowRight') move(1);
      else if (state.mode === 'review' && k >= '1' && k <= '4') rate(parseInt(k, 10) - 1);
    });
  }

  // ---------- start ----------
  function start(builtin) {
    state.builtin = builtin;
    var deck = builtin, saved = lsGet(LS_DECK);
    if (saved) { try { var d = JSON.parse(saved); if (d && d.cards && d.cards.length) deck = d; } catch (e) { /* ignore */ } }
    wire(); setDeck(deck); render();
  }
  fetch(DECK_URL).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) { var cards = (d.cards || []).map(norm).filter(Boolean); start({ title: d.title || 'Glossary', cards: cards.length ? cards : FALLBACK.cards }); })
    .catch(function () { start(FALLBACK); });
})();
