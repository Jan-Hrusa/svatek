(() => {
  "use strict";

  const C = window.DAY_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;

  const ORDER = ["intro", "breakfast", "morning", "lunch", "game", "afternoon", "dinner", "evening", "mood", "finale"];
  const DOTS = {
    intro: "💗", breakfast: "☀️", morning: "✨", lunch: "🍽️", game: "⭕",
    afternoon: "🌸", dinner: "🕯️", evening: "🎀", mood: "😊", finale: "🌙"
  };
  const LOVE = ["💗", "💕", "💖", "😊", "🥰", "✨", "💞", "😍"];
  const UI = C.ui;

  /* ---------- Gate: she can open sections only up to C.gate ---------- */
  let gateIdx = ORDER.indexOf(C.gate);
  if (gateIdx < 0) {
    if (C.gate) console.warn(`Unknown gate "${C.gate}", everything is unlocked. Use one of: ${ORDER.join(", ")}`);
    gateIdx = ORDER.length - 1;
  }
  const OPEN = ORDER.slice(0, gateIdx + 1);
  const AFTER_GATE = ORDER[gateIdx + 1]; // undefined when everything is open
  const SCENES = [...ORDER, "locked"];

  /* ---------- State (saved on her Mac between visits) ---------- */
  const KEY = C.storageKey || "nameday";
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { state = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode: choices just won't persist */ } };

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  /* ---------- Text from config ---------- */
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), C);
  // Czech typography: a one-letter word (a, v, s, k, ...) must not end a line, so glue it to the next word
  const cz = (t) => typeof t !== "string" ? t
    : t.replace(/(^|[\s(„"])([aiksuvzoAIKSUVZO]) +/g, "$1$2\u00a0").replace(/(^|[\s(„"])([aiksuvzoAIKSUVZO]) +/g, "$1$2\u00a0");

  $$("[data-text]").forEach((el) => {
    const v = get(el.dataset.text);
    if (v != null) el.textContent = cz(v);
  });
  $$("[data-label]").forEach((el) => el.setAttribute("aria-label", get(el.dataset.label)));
  $(".letter").append(...C.finale.letter.map((t) => Object.assign(document.createElement("p"), { textContent: cz(t) })));
  document.title = `${C.intro.kicker} 💗`;
  document.documentElement.style.setProperty("--run-dur", (+C.runawaySeconds || 1) + "s");

  // Place the locked screen right after the last open section
  if (AFTER_GATE) {
    $("#" + C.gate).after($("#locked"));
    const gateBtn = $(`.continue[data-next="${AFTER_GATE}"]`);
    if (gateBtn) gateBtn.dataset.next = "locked";
  }

  // Tic-tac-toe progress: { mark: "x"|"o", played, finished, won }
  const game = state.game = Object.assign({ mark: null, played: 0, finished: 0, won: false }, state.game);

  /* ---------- Option rendering ---------- */
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = cz(text);
    return n;
  };

  // Keep "1.5 h" / "45 min" from breaking across lines
  const nb = (t) => String(t || "").replace(/(\d) (h|min)\b/g, "$1\u00a0$2");

  function optionButton(section, o) {
    const b = el("button", "option");
    b.type = "button";
    b.dataset.section = section;
    b.dataset.id = o.id;
    b.setAttribute("aria-pressed", "false");
    const body = el("span", "body");
    body.append(el("span", "title", o.title), el("span", "desc", o.text), el("span", "meta", nb(o.meta)));
    b.append(el("span", "emoji", o.emoji), body);
    return b;
  }

  function menuButton(section, o) {
    const li = el("li");
    const b = el("button", "menu-item");
    b.type = "button";
    b.dataset.section = section;
    b.dataset.id = o.id;
    b.setAttribute("aria-pressed", "false");
    const meta = el("span", "meta", o.text);
    meta.append(el("small", null, nb(o.meta)));
    b.append(el("span", "emoji", o.emoji), el("span", "title", o.title), el("span", "dots"), meta);
    li.append(b);
    return li;
  }

  ["breakfast", "dinner", "afternoon"].forEach((s) => {
    const box = $(`[data-options="${s}"]`);
    C[s].options.forEach((o) => box.append(optionButton(s, o)));
    box.dataset.count = C[s].options.length; // CSS picks the column count from this
  });
  const split = $(".split");
  split.insertBefore(el("span", "split-or", C.afternoon.or), split.children[1]);
  C.lunch.options.forEach((o) => $('[data-options="lunch"]').append(menuButton("lunch", o)));

  $$("[data-section]").forEach((b) =>
    b.addEventListener("click", (e) => select(b.dataset.section, b.dataset.id, e))
  );

  function select(section, id, e) {
    state[section] = id;
    save();
    markSelected();
    refresh();
    updateTicket();
    const b = $(`[data-section="${section}"][data-id="${id}"]`);
    const r = b.getBoundingClientRect();
    burst(e && e.clientX ? e.clientX : r.left + r.width / 2, e && e.clientY ? e.clientY : r.top + r.height / 2, 14);
    toast(pick(UI.yay));
  }

  function markSelected() {
    $$("[data-section]").forEach((b) =>
      b.setAttribute("aria-pressed", String(state[b.dataset.section] === b.dataset.id))
    );
  }

  /* ---------- Progression: which scenes are unlocked ---------- */
  function reached() {
    const r = ["intro"];
    const steps = [
      ["breakfast", state.started], ["morning", state.breakfast], ["lunch", state.morning],
      ["game", state.lunch], ["afternoon", game.finished > 0], ["dinner", state.afternoon], ["evening", state.dinner], ["mood", state.evening],
      ["finale", state.mood >= C.mood.minAllowed]
    ];
    for (const [scene, ok] of steps) { if (!ok) break; r.push(scene); }
    return r;
  }

  function refresh() {
    const byChoice = reached();
    const r = byChoice.filter((id) => OPEN.includes(id));
    const lockedShown = !!AFTER_GATE && byChoice.includes(AFTER_GATE);
    ORDER.forEach((id) => { $("#" + id).hidden = !r.includes(id); });
    $("#locked").hidden = !lockedShown;
    $$(".continue").forEach((b) => b.classList.toggle("show",
      r.includes(b.dataset.next) || (b.dataset.next === "locked" && lockedShown)));
    document.body.classList.toggle("started", !!state.started);
    $$(".timeline-dots button").forEach((b) => {
      const ok = r.includes(b.dataset.jump);
      b.disabled = !ok;
      b.classList.toggle("done", ok);
    });
    requestAnimationFrame(onScroll);
  }

  function goTo(id) {
    if (!OPEN.includes(id) && id !== "locked") id = "locked";
    const target = $("#" + id);
    if (!target || target.hidden) return;
    requestAnimationFrame(() =>
      window.scrollTo({ top: target.offsetTop, behavior: reduced ? "auto" : "smooth" })
    );
  }

  $$(".continue").forEach((b) => b.addEventListener("click", () => goTo(b.dataset.next)));
  $(".brand").addEventListener("click", (e) => { e.preventDefault(); goTo("intro"); });

  /* ---------- Timeline ---------- */
  const dots = $(".timeline-dots");
  ORDER.forEach((id) => {
    const li = el("li");
    const shut = !OPEN.includes(id);
    const label = shut ? C.locked.dot : UI.steps[id];
    const b = el("button", shut ? "shut" : null, shut ? "🔒" : DOTS[id]);
    b.type = "button";
    b.dataset.jump = id;
    b.title = label;
    b.setAttribute("aria-label", label);
    b.addEventListener("click", () => goTo(id));
    li.append(b);
    dots.append(li);
  });

  /* ---------- Scroll: active scene, fades, background colour ---------- */
  let active = null;
  let celebrated = false;

  function onScroll() {
    const vh = innerHeight;
    let best = null, bestCover = 0;
    SCENES.forEach((id) => {
      const s = $("#" + id);
      if (s.hidden) { s.classList.remove("in"); return; }
      const r = s.getBoundingClientRect();
      const visible = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
      const cover = visible / Math.min(vh, r.height);
      s.classList.toggle("in", cover > 0.35);
      if (visible > bestCover) { bestCover = visible; best = id; }
    });
    if (best && best !== active) setActive(best);
  }

  function setActive(id) {
    active = id;
    document.body.dataset.scene = id;
    const idx = id === "locked" ? gateIdx + 0.5 : ORDER.indexOf(id);
    $$(".timeline-dots button").forEach((b, i) => b.classList.toggle("active", i === idx));
    $(".timeline-fill").style.width = Math.min(1, idx / (ORDER.length - 1)) * 100 + "%";
    if (armSkip[id]) armSkip[id]();
    if (id === "finale" && !celebrated) { celebrated = true; setTimeout(confettiRain, 500); }
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; onScroll(); });
  }, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---------- Stagger reveal order ---------- */
  $$(".scene").forEach((s) => $$(".reveal", s).forEach((n, i) => n.style.setProperty("--i", i)));

  /* ---------- Intro ---------- */
  const yes = $(".btn-yes");
  yes.addEventListener("click", (e) => {
    state.started = true;
    save();
    refresh();
    burst(e.clientX, e.clientY, 18);
    goTo("breakfast");
  });

  // Floating hearts and smileys: dense in the intro, sparse and slow everywhere else
  function addFloaters(box, count, minDur, maxDur, minSize, maxSize) {
    if (reduced) return;
    for (let i = 0; i < count; i++) {
      const s = el("span", null, pick(LOVE));
      s.style.left = rand(2, 98) + "%";
      s.style.fontSize = rand(minSize, maxSize) + "px";
      s.style.animationDuration = rand(minDur, maxDur) + "s";
      s.style.animationDelay = -rand(0, maxDur) + "s";
      box.append(s);
    }
  }
  addFloaters($("#intro .floaters"), 16, 14, 26, 16, 34);
  $$(".scene:not(.scene-intro)").forEach((scene) => {
    const box = el("div", "floaters floaters-soft");
    box.setAttribute("aria-hidden", "true");
    scene.prepend(box);
    addFloaters(box, 6, 26, 44, 14, 26);
  });

  // Easter egg: click the big heart 5 times
  let heartClicks = 0;
  const heart = $(".big-heart");
  heart.addEventListener("click", (e) => {
    heartClicks++;
    burst(e.clientX, e.clientY, 8);
    if (heartClicks >= 5) { heartClicks = 0; openSecret(); }
  });
  const secret = $(".secret");
  function openSecret() {
    secret.hidden = false;
    $(".secret-close").focus();
    if (!state.secret) { state.secret = true; save(); updateTicket(); }
  }
  $(".secret-close").addEventListener("click", (e) => { secret.hidden = true; burst(e.clientX, e.clientY, 16); });
  secret.addEventListener("click", (e) => { if (e.target === secret) secret.hidden = true; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") secret.hidden = true; });

  /* ---------- Runaway buttons ---------- */
  function makeRunaway(btn, onFlee) {
    const scene = btn.closest(".scene");
    const lines = get(btn.dataset.lines);
    const avoid = $$("h1, h2, .kicker, .lead, .question, .btn, .menu-item, .option, .big-heart", scene).filter((o) => o !== btn);
    const dur = (+C.runawaySeconds || 1) * 1000;
    let n = 0, movingUntil = 0;
    btn.textContent = lines[0];

    function flee(px, py, force) {
      // Let a move mostly finish before reacting again, so it glides instead of teleporting
      if (!force && performance.now() < movingUntil) return;
      movingUntil = performance.now() + dur * 0.6;
      const zr = scene.getBoundingClientRect();
      if (!btn.classList.contains("escaped")) {
        const br = btn.getBoundingClientRect();
        const zone = btn.parentElement;
        scene.append(btn);
        if (!zone.children.length) zone.hidden = true;
        btn.classList.add("escaped");
        btn.style.left = br.left - zr.left + "px";
        btn.style.top = br.top - zr.top + "px";
        void btn.offsetWidth; // commit start position so the jump animates
      }
      n++;
      btn.textContent = lines[n % lines.length];
      const bw = btn.offsetWidth, bh = btn.offsetHeight;
      // Stay inside the visible part of the scene
      const minX = Math.max(0, -zr.left) + 16;
      const maxX = Math.min(zr.width, innerWidth - zr.left) - bw - 16;
      const minY = Math.max(0, -zr.top) + 80;
      const maxY = Math.min(zr.height, innerHeight - zr.top) - bh - 16;
      // Hop a short way (not across the screen), as far from the cursor as that allows
      const cx = parseFloat(btn.style.left), cy = parseFloat(btn.style.top);
      let bestX = minX, bestY = minY, bestD = -1;
      for (let i = 0; i < 40; i++) {
        const x = rand(minX, Math.max(minX, maxX));
        const y = rand(minY, Math.max(minY, maxY));
        const hop = Math.hypot(x - cx, y - cy);
        const d = Math.hypot(zr.left + x + bw / 2 - px, zr.top + y + bh / 2 - py);
        let score = hop < 140 || hop > 320 ? d - 10000 : d;
        // Don't land on top of the text or the other buttons
        const box = { l: zr.left + x - 8, t: zr.top + y - 8, r: zr.left + x + bw + 8, b: zr.top + y + bh + 8 };
        for (const o of avoid) {
          const a = o.getBoundingClientRect();
          if (a.width && box.l < a.right && box.r > a.left && box.t < a.bottom && box.b > a.top) score -= 5000;
        }
        if (score > bestD) { bestD = score; bestX = x; bestY = y; }
      }
      btn.style.left = bestX + "px";
      btn.style.top = bestY + "px";
      if (onFlee) onFlee(n);
    }

    if (finePointer) {
      document.addEventListener("pointermove", (e) => {
        if (scene.hidden || e.pointerType !== "mouse") return;
        const r = btn.getBoundingClientRect();
        const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
        const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
        if (Math.hypot(dx, dy) < 60) flee(e.clientX, e.clientY);
      });
    }
    // Touch screens and lucky clicks
    btn.addEventListener("pointerdown", (e) => { e.preventDefault(); flee(e.clientX, e.clientY, true); });
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const r = btn.getBoundingClientRect();
      flee(r.left + r.width / 2, r.top + r.height / 2, true);
      toast(UI.niceTry);
    });
  }

  makeRunaway($("#intro .runaway"), (n) => {
    // Grow, but never past the right edge of the screen
    const r = yes.getBoundingClientRect();
    const base = r.width / (parseFloat(yes.dataset.scale) || 1);
    const fit = (innerWidth - r.left - 16) / base;
    const k = Math.max(1, Math.min(1.6, fit, 1 + n * 0.08));
    yes.dataset.scale = k;
    yes.style.transform = `scale(${k})`;
  });
  makeRunaway($("#lunch .runaway"));

  /* ---------- Scratch cards (morning and evening surprise) ---------- */
  let scratching = false; // pauses the cursor heart trail while she scratches

  function setupScratch(id) {
    const cfg = C[id];
    const root = $(`#${id} .scratch`);
    const cv = $(".scratch-cover", root);
    const ctx = cv.getContext("2d");
    const skipBtn = $(".scratch-skip", root);
    let drawing = false, last = null, strokes = 0, painted = false, skipArmed = false;

    function paintCover() {
      const r = cv.getBoundingClientRect();
      if (!r.width || state[id]) return;
      const dpr = window.devicePixelRatio || 1;
      cv.width = Math.round(r.width * dpr);
      cv.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      const g = ctx.createLinearGradient(0, 0, r.width, r.height);
      g.addColorStop(0, "#ffb3cf");
      g.addColorStop(1, "#ff5c95");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, r.width, r.height);
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      ctx.font = "20px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let y = 24, row = 0; y < r.height; y += 46, row++) {
        for (let x = row % 2 ? 46 : 23; x < r.width; x += 46) ctx.fillText("♥", x, y);
      }
      ctx.fillStyle = "#fff";
      ctx.font = "italic 300 44px Fraunces, Georgia, serif";
      ctx.fillText(cfg.scratchHint, r.width / 2, r.height / 2 - 10);
      ctx.font = "400 15px Outfit, sans-serif";
      ctx.fillText(cfg.scratchSub, r.width / 2, r.height / 2 + 32);
      painted = true;
    }

    function scratchLine(a, b) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 48;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    function scratchedShare() {
      const { data } = ctx.getImageData(0, 0, cv.width, cv.height);
      let clear = 0, total = 0;
      for (let i = 3; i < data.length; i += 4 * 16) { total++; if (data[i] === 0) clear++; }
      return clear / total;
    }

    function reveal() {
      drawing = scratching = false;
      if (state[id]) return;
      state[id] = true;
      save();
      root.classList.add("revealed");
      skipBtn.hidden = true;
      const r = root.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 24);
      toast(UI.surprise);
      refresh();
      updateTicket();
    }

    const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    cv.addEventListener("pointerdown", (e) => {
      if (!painted) paintCover();
      drawing = scratching = true;
      cv.setPointerCapture(e.pointerId);
      last = pos(e);
      scratchLine(last, { x: last.x + 0.1, y: last.y });
    });
    cv.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      const p = pos(e);
      scratchLine(last, p);
      last = p;
      if (++strokes % 20 === 0 && scratchedShare() > 0.5) reveal();
    });
    const stop = () => {
      if (!drawing) return;
      drawing = scratching = false;
      if (scratchedShare() > 0.5) reveal();
    };
    cv.addEventListener("pointerup", stop);
    cv.addEventListener("pointercancel", stop);
    skipBtn.addEventListener("click", reveal);

    if (state[id]) root.classList.add("revealed");
    else {
      if ("ResizeObserver" in window) new ResizeObserver(() => paintCover()).observe(cv);
      // Repaint once the bundled fonts are ready, unless she has already started scratching
      if (document.fonts) document.fonts.ready.then(() => { if (!strokes && !drawing) paintCover(); });
    }

    // Offer a shortcut if she hasn't scratched 9 s after arriving
    return function armSkip() {
      if (skipArmed || state[id]) return;
      skipArmed = true;
      setTimeout(() => { if (!state[id]) skipBtn.hidden = false; }, 9000);
    };
  }

  const armSkip = { morning: setupScratch("morning"), evening: setupScratch("evening") };

  /* ---------- Let fate decide (dinner) ---------- */
  let spinning = false;
  $(".fate").addEventListener("click", () => {
    if (spinning) return;
    spinning = true;
    const opts = $$('[data-section="dinner"]');
    const target = Math.floor(Math.random() * opts.length);
    const steps = opts.length * 3 + target;
    let i = 0, delay = 70;
    const tick = () => {
      opts.forEach((o) => o.classList.remove("spinning"));
      opts[i % opts.length].classList.add("spinning");
      if (i >= steps) {
        setTimeout(() => {
          opts.forEach((o) => o.classList.remove("spinning"));
          spinning = false;
          select("dinner", opts[target].dataset.id);
        }, 350);
        return;
      }
      i++;
      delay *= 1.12;
      setTimeout(tick, delay);
    };
    tick();
  });

  /* ---------- Mood slider ---------- */
  const range = $(".mood-range");
  const face = $(".mood-face");
  const out = $(".mood-value");
  const msg = $(".mood-msg");
  const faces = [[20, "😐"], [40, "🙂"], [60, "😊"], [80, "😄"], [95, "🥰"], [101, "😍"]];

  function showMood(v) {
    range.style.setProperty("--pct", v + "%");
    out.textContent = v + "\u00a0%";
    const f = faces.find(([max]) => v < max)[1];
    if (face.textContent !== f) {
      face.textContent = f;
      face.classList.add("bump");
      setTimeout(() => face.classList.remove("bump"), 200);
    }
  }

  let moodTimer;
  range.addEventListener("input", () => {
    showMood(+range.value);
    clearTimeout(moodTimer);
    moodTimer = setTimeout(judgeMood, 450);
  });
  range.addEventListener("change", () => { clearTimeout(moodTimer); judgeMood(); });

  function judgeMood() {
    const v = +range.value;
    if (v < C.mood.minAllowed) {
      msg.textContent = C.mood.tooLow;
      range.classList.add("shake");
      setTimeout(() => range.classList.remove("shake"), 400);
      animateRange(v, 50);
      return;
    }
    if (state.mood === v) return;
    const first = !(state.mood >= C.mood.minAllowed);
    state.mood = v;
    save();
    msg.textContent = v >= 100 ? `${C.mood.done} 😍💗` : `${C.mood.done} 🥰`;
    refresh();
    updateTicket();
    if (first) {
      const r = face.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 20);
    }
  }

  function animateRange(from, to) {
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 500);
      const v = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)));
      range.value = v;
      showMood(v);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const startMood = state.mood != null ? state.mood : 50;
  range.value = startMood;
  showMood(startMood);
  if (state.mood >= C.mood.minAllowed) msg.textContent = `${C.mood.done} 🥰`;

  /* ---------- Tic-tac-toe ---------- */
  const G = C.game;
  const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const SVGNS = "http://www.w3.org/2000/svg";
  const boardEl = $(".game-board");
  const statusEl = $(".game-status");
  const againBtn = $(".game-again");
  const triesEl = $(".game-tries");
  const prizeEl = $(".game-prize");
  const pickBtns = $$(".pick-btn");
  const modeSwitch = $(".mode-switch");
  let board, over, busy, gMoves, turn; // turn: "her" | "his"
  if (game.vsHuman == null) game.vsHuman = !!G.vsHuman;
  modeSwitch.checked = game.vsHuman;
  modeSwitch.addEventListener("change", () => {
    if (inGame()) { modeSwitch.checked = game.vsHuman; return; }
    game.vsHuman = modeSwitch.checked;
    save();
    newGame();
  });

  function markSvg(mark, who) {
    const svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("aria-hidden", "true");
    // Both marks are <path> so pathLength (used for the draw-in animation) works everywhere
    const shape = document.createElementNS(SVGNS, "path");
    shape.setAttribute("d", mark === "x" ? "M18 18 L82 82 M82 18 L18 82" : "M50 16 A34 34 0 1 1 49.99 16");
    shape.setAttribute("pathLength", "1");
    shape.setAttribute("class", "mark " + who);
    svg.append(shape);
    return svg;
  }

  pickBtns.forEach((b) => {
    b.append(markSvg(b.dataset.mark, "her"), el("span", null, b.dataset.mark === "x" ? G.crosses : G.circles));
    b.addEventListener("click", () => {
      if (gMoves > 0 && !over) return;
      game.mark = b.dataset.mark;
      save();
      newGame();
    });
  });

  const cells = Array.from({ length: 9 }, (_, i) => {
    const c = el("button", "cell");
    c.type = "button";
    c.setAttribute("aria-label", String(i + 1));
    c.addEventListener("click", () => cellClick(i));
    boardEl.append(c);
    return c;
  });

  const hisMark = () => (game.mark === "x" ? "o" : "x");
  const triesLeft = () => (G.attempts > 0 ? Math.max(0, G.attempts - game.played) : Infinity);
  const inGame = () => gMoves > 0 && !over;
  const canPlay = () => game.won || triesLeft() > 0 || inGame();

  function winnerOf(b) {
    for (const l of LINES) if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) return { mark: b[l[0]], line: l };
    return b.every(Boolean) ? { mark: null, line: [] } : null;
  }

  // Minimax from the computer's side: +1 he wins, -1 she wins
  function score(b, turn) {
    const w = winnerOf(b);
    if (w) return w.mark === hisMark() ? 1 : w.mark ? -1 : 0;
    let best = turn === hisMark() ? -2 : 2;
    for (let i = 0; i < 9; i++) {
      if (b[i]) continue;
      b[i] = turn;
      const s = score(b, turn === "x" ? "o" : "x");
      b[i] = null;
      best = turn === hisMark() ? Math.max(best, s) : Math.min(best, s);
    }
    return best;
  }

  function hisChoice() {
    const free = board.map((v, i) => (v ? null : i)).filter((i) => i !== null);
    if (Math.random() >= (+G.difficulty || 0)) return pick(free);
    let best = -2, bestMoves = [];
    for (const i of free) {
      board[i] = hisMark();
      const s = score(board, game.mark);
      board[i] = null;
      if (s > best) { best = s; bestMoves = [i]; } else if (s === best) bestMoves.push(i);
    }
    return pick(bestMoves);
  }

  function place(i, mark) {
    if (gMoves === 0) { game.played++; save(); } // a started game counts, so reloading doesn't give extra tries
    gMoves++;
    board[i] = mark;
    cells[i].append(markSvg(mark, mark === game.mark ? "her" : "his"));
    const w = winnerOf(board);
    if (w) finish(w);
    render();
  }

  // A click places her mark on her turn; on his turn only when Honzík plays in person
  function cellClick(i) {
    if (over || busy || board[i] || !game.mark || !canPlay()) return;
    if (turn === "his" && !game.vsHuman) return;
    place(i, turn === "her" ? game.mark : hisMark());
    nextTurn();
  }

  function nextTurn() {
    if (over) return;
    turn = turn === "her" ? "his" : "her";
    render();
    if (turn === "his" && !game.vsHuman) computerMove();
  }

  function computerMove() {
    busy = true;
    render();
    setTimeout(() => {
      busy = false;
      if (over || game.vsHuman) return render();
      place(hisChoice(), hisMark());
      nextTurn();
    }, 650);
  }

  function finish(w) {
    over = true;
    game.finished++;
    w.line.forEach((i) => cells[i].classList.add("win"));
    if (w.mark === game.mark) {
      const first = !game.won;
      game.won = true;
      const r = boardEl.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 30);
      if (first) setTimeout(confettiRain, 300);
    }
    statusEl.textContent = cz(w.mark === game.mark ? G.won : w.mark ? G.lost : G.draw);
    save();
    refresh();
    updateTicket();
  }

  function newGame() {
    board = Array(9).fill(null);
    over = false;
    busy = false;
    gMoves = 0;
    cells.forEach((c) => { c.textContent = ""; c.classList.remove("win"); });
    statusEl.textContent = "";
    turn = G.sheStarts || game.mark === "x" ? "her" : "his";
    render();
    if (turn === "his" && game.mark && canPlay() && !game.vsHuman) computerMove();
  }

  function render() {
    const playing = gMoves > 0 && !over;
    pickBtns.forEach((b) => {
      b.setAttribute("aria-pressed", String(game.mark === b.dataset.mark));
      b.disabled = playing || busy || !canPlay();
    });
    modeSwitch.disabled = playing || busy;
    const live = !!game.mark && !over && canPlay() && (turn === "her" || game.vsHuman);
    boardEl.classList.toggle("waiting", !game.mark || !canPlay());
    cells.forEach((c, i) => { c.disabled = !live || busy || !!board[i]; });
    if (!over) {
      statusEl.textContent = cz(!canPlay() ? G.noTriesLeft : !game.mark ? G.pickFirst
        : turn === "her" ? G.yourTurn : game.vsHuman ? G.hisTurn : G.thinking);
    }
    prizeEl.hidden = !game.won;
    againBtn.hidden = !over || !canPlay();
    const n = Math.min(G.attempts, inGame() || over ? game.played : game.played + 1);
    triesEl.textContent = !(G.attempts > 0) || game.won ? ""
      : canPlay() ? G.attemptText.replace("{n}", n).replace("{max}", G.attempts)
      : over ? cz(G.noTriesLeft) : "";
  }

  againBtn.addEventListener("click", newGame);
  newGame();

  /* ---------- Finale: ticket, send, restart ---------- */
  const find = (section) => (C[section].options || []).find((o) => o.id === state[section]);

  function planRows() {
    const m = C.morning.activity;
    const rows = [
      [UI.steps.breakfast, find("breakfast")],
      [UI.steps.morning, state.morning ? m : null],
      [UI.steps.lunch, find("lunch") && { ...find("lunch"), meta: `${find("lunch").text} · ${find("lunch").meta}` }],
      [UI.steps.game, game.finished ? { emoji: game.won ? "🎁" : "⭕", title: game.won ? C.game.ticketWon : C.game.ticketLost, meta: "" } : null],
      [UI.steps.afternoon, find("afternoon")],
      [UI.steps.dinner, find("dinner")],
      [UI.steps.evening, state.evening ? C.evening.activity : null]
    ];
    // The hidden heart gift only appears once she has found it
    if (state.secret) rows.push([UI.steps.secret, { emoji: "🙈", title: C.secretTicket, meta: "" }]);
    return rows;
  }

  function updateTicket() {
    const list = $(".ticket-list");
    list.textContent = "";
    planRows().forEach(([step, o]) => {
      const li = el("li");
      const what = el("span", "what");
      // Two lines per row: what, then "STEP · where"
      const sub = el("span", "where");
      sub.append(el("span", "t", step));
      if (o && o.meta) sub.append(document.createTextNode(" · " + cz(o.meta)));
      what.append(el("span", "name", o ? o.title : UI.notChosen), sub);
      li.append(el("span", "e", o ? o.emoji : "❔"), what);
      list.append(li);
    });
  }

  function planText() {
    const lines = planRows().map(([t, o]) => `${t}: ${o ? `${o.emoji} ${o.title}${o.meta ? ` (${o.meta})` : ""}` : UI.notChosen}`);
    return `${C.finale.emailSubject}\n\n${lines.join("\n")}\n\n${UI.excitement}: ${state.mood || "?"} %`;
  }

  function copy(text) {
    const fallback = () => {
      const ta = el("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.append(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove();
      return ok;
    };
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(() => true, fallback);
    }
    return Promise.resolve(fallback());
  }

  $(".send").addEventListener("click", (e) => {
    burst(e.clientX, e.clientY, 16);
    const text = planText();
    copy(text).then((ok) => {
      toast(ok ? UI.copied : UI.copyFailed);
      if (C.finale.email) {
        location.href = `mailto:${C.finale.email}?subject=${encodeURIComponent(C.finale.emailSubject)}&body=${encodeURIComponent(text)}`;
      }
    });
  });

  $(".restart").addEventListener("click", () => {
    if (!confirm(UI.restartConfirm)) return;
    try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    window.scrollTo(0, 0);
    location.reload();
  });

  /* ---------- Effects ---------- */
  function burst(x, y, count = 10) {
    if (reduced) return;
    for (let i = 0; i < count; i++) {
      const s = el("span", "fx", pick(LOVE));
      s.style.fontSize = rand(14, 28) + "px";
      document.body.append(s);
      const a = rand(0, Math.PI * 2), d = rand(50, 150);
      const dx = Math.cos(a) * d, dy = Math.sin(a) * d - 40;
      s.animate([
        { transform: `translate(${x}px, ${y}px) translate(-50%, -50%) scale(0.4)`, opacity: 1 },
        { transform: `translate(${x + dx}px, ${y + dy}px) translate(-50%, -50%) scale(1) rotate(${rand(-40, 40)}deg)`, opacity: 0 }
      ], { duration: rand(800, 1300), easing: "cubic-bezier(.22,1,.36,1)" }).onfinish = () => s.remove();
    }
  }

  function confettiRain() {
    if (reduced) return;
    for (let i = 0; i < 46; i++) {
      setTimeout(() => {
        const s = el("span", "fx", pick(LOVE));
        s.style.fontSize = rand(16, 30) + "px";
        document.body.append(s);
        const x = rand(0, innerWidth), sway = rand(-80, 80);
        s.animate([
          { transform: `translate(${x}px, -40px) rotate(0)`, opacity: 1 },
          { transform: `translate(${x + sway}px, ${innerHeight + 40}px) rotate(${rand(-180, 180)}deg)`, opacity: 0.8 }
        ], { duration: rand(2600, 4200), easing: "linear" }).onfinish = () => s.remove();
      }, i * 60);
    }
  }

  // Little hearts on every click on empty space
  document.addEventListener("click", (e) => {
    if (e.target.closest("button, a, input, canvas, .secret")) return;
    burst(e.clientX, e.clientY, 6);
  });

  // Soft heart trail behind the cursor
  if (finePointer && !reduced) {
    let lx = 0, ly = 0, lt = 0;
    document.addEventListener("pointermove", (e) => {
      const now = performance.now();
      if (now - lt < 60 || Math.hypot(e.clientX - lx, e.clientY - ly) < 40 || scratching) return;
      lx = e.clientX; ly = e.clientY; lt = now;
      const s = el("span", "fx", pick(["💗", "💕", "✨"]));
      s.style.fontSize = rand(10, 15) + "px";
      document.body.append(s);
      s.animate([
        { transform: `translate(${lx}px, ${ly}px) translate(-50%, -50%)`, opacity: 0.7 },
        { transform: `translate(${lx + rand(-10, 10)}px, ${ly + 26}px) translate(-50%, -50%) scale(0.5)`, opacity: 0 }
      ], { duration: 900, easing: "ease-out" }).onfinish = () => s.remove();
    });
  }

  // Stars for the night scene
  const stars = $(".stars");
  for (let i = 0; i < 70; i++) {
    const s = el("span");
    s.style.left = rand(0, 100) + "%";
    s.style.top = rand(0, 100) + "%";
    s.style.animationDelay = -rand(0, 3) + "s";
    s.style.animationDuration = rand(2, 5) + "s";
    stars.append(s);
  }

  let toastTimer;
  function toast(text) {
    const t = $(".toast");
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- Start ---------- */
  markSelected();
  updateTicket();
  refresh();
  window.scrollTo(0, 0);
  requestAnimationFrame(onScroll);
})();
