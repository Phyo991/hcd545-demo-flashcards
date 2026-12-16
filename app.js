(function () {
  const STORAGE_KEY = "hcd545-demo-cards-v3";
  const cards = window.FLASHCARDS || [];

  const EM_DECKS = [
    { id: "S1", label: "S1 · Integrate VR platforms", sub: "WebXR, tracking, frame budget" },
    { id: "S2", label: "S2 · Design 3D UIs", sub: "Gaze, Fitts, Bowman, Norman" },
    { id: "S3", label: "S3 · Immersive environments", sub: "Presence, comfort, FPS" },
    { id: "A1", label: "My A1", sub: "Demo script for your project" }
  ];

  const SL_DECKS = [
    { id: "Lec1", label: "Lec1 · XR & VR", sub: "Continuum, immersion, VR loop" },
    { id: "Lec2", label: "Lec2 · Perception", sub: "Depth, VAC, latency, sickness" },
    { id: "Lec3", label: "Lec3 · Gaze & access", sub: "Dwell, Fitts, XAUR, fallback" },
    { id: "Lec4", label: "Lec4 · Hardware & SDKs", sub: "Optics, tracking, OpenXR" },
    { id: "Lec5", label: "Lec5 · 3D UI design", sub: "Bowman, ray/poke/grab, hands" },
    { id: "Lec6", label: "Lec6 · Environments", sub: "Place illusion, light, 1% low" }
  ];

  const els = {
    hero: document.getElementById("hero"),
    pickEm: document.getElementById("pick-emergency"),
    pickSl: document.getElementById("pick-slides"),
    checkEm: document.getElementById("checklist-emergency"),
    checkSl: document.getElementById("checklist-slides"),
    study: document.getElementById("study"),
    btnEmergency: document.getElementById("btn-emergency"),
    btnSlides: document.getElementById("btn-slides"),
    btnContinue: document.getElementById("btn-continue"),
    continueWrap: document.getElementById("continue-wrap"),
    continueSub: document.getElementById("continue-sub"),
    btnCheckEm: document.getElementById("btn-check-emergency"),
    btnCheckSl: document.getElementById("btn-check-slides"),
    btnCheckEmPick: document.getElementById("btn-check-em-from-pick"),
    btnCheckSlPick: document.getElementById("btn-check-sl-from-pick"),
    btnStartEmList: document.getElementById("btn-start-emergency-from-list"),
    btnStartSlList: document.getElementById("btn-start-slides-from-list"),
    listEm: document.getElementById("deck-list-emergency"),
    listSl: document.getElementById("deck-list-slides"),
    btnDecks: document.getElementById("btn-decks"),
    btnHome: document.getElementById("btn-home"),
    studyTrackLabel: document.getElementById("study-track-label"),
    studyDeckLabel: document.getElementById("study-deck-label"),
    toggleStill: document.getElementById("toggle-still"),
    card: document.getElementById("card"),
    deckLabel: document.getElementById("card-deck"),
    frontText: document.getElementById("card-front-text"),
    backText: document.getElementById("card-back-text"),
    progressCount: document.getElementById("progress-count"),
    learningCount: document.getElementById("learning-count"),
    progressFill: document.getElementById("progress-fill"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    btnFlip: document.getElementById("btn-flip"),
    btnShuffle: document.getElementById("btn-shuffle"),
    btnKnow: document.getElementById("btn-know"),
    btnLearning: document.getElementById("btn-learning"),
    markRow: document.getElementById("mark-row"),
    studyDock: document.getElementById("study-dock"),
    emptyState: document.getElementById("empty-state"),
    emptyTitle: document.getElementById("empty-title"),
    emptySub: document.getElementById("empty-sub"),
    btnEmptyDecks: document.getElementById("btn-empty-decks"),
    btnEmptyReset: document.getElementById("btn-empty-reset"),
    btnEmptyOther: document.getElementById("btn-empty-other"),
    pulse: document.getElementById("pulse"),
    confetti: document.getElementById("confetti")
  };

  let state = {
    track: null,
    deck: null,
    order: [],
    index: 0,
    flipped: false,
    stillOnly: true,
    status: {},
    session: null
  };

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
      const v2 = localStorage.getItem("hcd545-demo-cards-v2");
      if (v2) return { status: JSON.parse(v2), session: null };
      const v1 = localStorage.getItem("hcd545-demo-cards-v1");
      return { status: v1 ? JSON.parse(v1) : {}, session: null };
    } catch {
      return { status: {}, session: null };
    }
  }

  function persist() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ status: state.status, session: state.session })
      );
    } catch {
      /* ignore */
    }
  }

  function saveSession() {
    if (!state.track || !state.deck) {
      state.session = null;
    } else {
      state.session = {
        track: state.track,
        deck: state.deck,
        index: state.index,
        stillOnly: state.stillOnly,
        order: state.order.slice(),
        updatedAt: Date.now()
      };
    }
    persist();
    renderContinue();
  }

  function deckDisplay(deck) {
    if (deck === "A1") return "My A1";
    return deck;
  }

  function trackLabel(track) {
    if (track === "emergency") return "Emergency";
    if (track === "slides") return "From slides";
    return "Study";
  }

  function cardsInDeck(track, deck) {
    return cards.filter((c) => c.track === track && c.deck === deck);
  }

  function stillCount(track, deck) {
    return cardsInDeck(track, deck).filter((c) => state.status[c.id] !== "know").length;
  }

  function totalCount(track, deck) {
    return cardsInDeck(track, deck).length;
  }

  function filteredIds() {
    return cards
      .filter((c) => {
        if (c.track !== state.track) return false;
        if (c.deck !== state.deck) return false;
        if (state.stillOnly && state.status[c.id] === "know") return false;
        return true;
      })
      .map((c) => c.id);
  }

  function rebuildOrder(shuffle) {
    let ids = filteredIds();
    if (shuffle) {
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
    }
    state.order = ids;
    state.index = 0;
    state.flipped = false;
  }

  function currentCard() {
    const id = state.order[state.index];
    return cards.find((c) => c.id === id) || null;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** Parse Emergency backs: SIMPLE / SAY / optional WHY */
  function parseEasyBack(back) {
    if (!back || !/^SIMPLE:/m.test(back)) return null;
    const parts = { simple: "", say: "", why: "" };
    back.split(/(?=^(?:SIMPLE|SAY|WHY):)/m).forEach((section) => {
      const m = section.match(/^(SIMPLE|SAY|WHY):\s*([\s\S]*)$/);
      if (m) parts[m[1].toLowerCase()] = m[2].trim();
    });
    if (!parts.simple && !parts.say) return null;
    return parts;
  }

  function renderBack(card) {
    const el = els.backText;
    if (card.track === "emergency") {
      const parts = parseEasyBack(card.back);
      if (parts) {
        let html =
          '<div class="easy-back">' +
          '<div class="easy-block easy-simple">' +
          '<span class="easy-label">Simple</span>' +
          '<p class="easy-body">' +
          escapeHtml(parts.simple) +
          "</p></div>";
        if (parts.say) {
          html +=
            '<div class="easy-block easy-say">' +
            '<span class="easy-label">Say</span>' +
            '<p class="easy-body">' +
            escapeHtml(parts.say) +
            "</p></div>";
        }
        if (parts.why) {
          html +=
            '<div class="easy-block easy-why">' +
            '<span class="easy-label">Why</span>' +
            '<p class="easy-body">' +
            escapeHtml(parts.why) +
            "</p></div>";
        }
        html += "</div>";
        el.innerHTML = html;
        return;
      }
    }
    el.textContent = card.back;
  }

  function show(view) {
    els.hero.classList.toggle("hidden", view !== "hero");
    els.pickEm.classList.toggle("hidden", view !== "pick-emergency");
    els.pickSl.classList.toggle("hidden", view !== "pick-slides");
    els.checkEm.classList.toggle("hidden", view !== "checklist-emergency");
    els.checkSl.classList.toggle("hidden", view !== "checklist-slides");
    els.study.classList.toggle("hidden", view !== "study");
  }

  function renderContinue() {
    const s = state.session;
    if (!s || !s.track || !s.deck) {
      els.continueWrap.classList.add("hidden");
      return;
    }
    const left = stillCount(s.track, s.deck);
    const label = trackLabel(s.track) + " · " + deckDisplay(s.deck);
    els.continueSub.textContent =
      left > 0 ? label + " · " + left + " left to learn" : label + " · resume";
    els.continueWrap.classList.remove("hidden");
  }

  function renderDeckList(track, container, defs) {
    container.innerHTML = "";
    defs.forEach((d) => {
      const left = stillCount(track, d.id);
      const total = totalCount(track, d.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "deck-row";
      btn.setAttribute("role", "listitem");
      btn.innerHTML =
        '<span><span class="deck-row-label">' +
        d.label +
        '</span><span class="deck-row-sub">' +
        d.sub +
        "</span></span>" +
        '<span class="deck-row-count' +
        (left === 0 ? " done" : "") +
        '">' +
        (left === 0 ? "✓" : left) +
        "</span>";
      btn.setAttribute(
        "aria-label",
        d.label + ", " + left + " of " + total + " still learning"
      );
      btn.addEventListener("click", () => startStudy(track, d.id, false));
      container.appendChild(btn);
    });
  }

  function openPick(track) {
    if (track === "emergency") {
      renderDeckList("emergency", els.listEm, EM_DECKS);
      show("pick-emergency");
    } else {
      renderDeckList("slides", els.listSl, SL_DECKS);
      show("pick-slides");
    }
  }

  function flashPulse() {
    els.pulse.classList.remove("flash");
    void els.pulse.offsetWidth;
    els.pulse.classList.add("flash");
    els.card.classList.remove("pulse-bump");
    void els.card.offsetWidth;
    els.card.classList.add("pulse-bump");
  }

  function sparkConfetti() {
    els.confetti.innerHTML = "";
    for (let i = 0; i < 14; i++) {
      const s = document.createElement("span");
      s.style.left = 8 + Math.random() * 84 + "%";
      s.style.animationDelay = Math.random() * 0.15 + "s";
      s.style.background = i % 3 === 0 ? "#fbbf24" : "#5eead4";
      els.confetti.appendChild(s);
    }
    setTimeout(() => {
      els.confetti.innerHTML = "";
    }, 1000);
  }

  function updateMarkRow() {
    const showMarks = state.flipped && !!currentCard();
    els.markRow.classList.toggle("hidden", !showMarks);
  }

  function renderCard() {
    const c = currentCard();
    const empty = !c;

    els.card.classList.toggle("hidden", empty);
    els.emptyState.classList.toggle("hidden", !empty);
    els.studyDock.classList.toggle("hidden", empty);

    if (empty) {
      const other = state.track === "emergency" ? "From slides" : "Emergency";
      els.emptyTitle.textContent = "This deck is done";
      els.emptySub.textContent =
        state.stillOnly
          ? "Nothing left in Still learning. Study " + other + "?"
          : "No cards here. Pick another deck.";
      els.btnEmptyOther.textContent =
        state.track === "emergency" ? "Study From slides?" : "Study Emergency?";
      return;
    }

    els.deckLabel.textContent = deckDisplay(c.deck);
    els.frontText.textContent = c.front;
    renderBack(c);
    els.card.classList.toggle("flipped", state.flipped);
    updateMarkRow();
  }

  function renderProgress() {
    const deckCards = cardsInDeck(state.track, state.deck);
    const total = deckCards.length;
    const known = deckCards.filter((c) => state.status[c.id] === "know").length;
    const left = total - known;
    const queue = state.order.length;
    const pos = queue ? state.index + 1 : 0;

    els.progressCount.textContent =
      left === 0 ? "Cleared" : left + " left to learn";
    els.learningCount.textContent =
      queue > 0 ? pos + " of " + queue + " in queue · " + known + "/" + total + " known" : known + "/" + total + " known";
    els.progressFill.style.width = (total ? Math.round((known / total) * 100) : 0) + "%";
  }

  function startStudy(track, deck, resume) {
    state.track = track;
    state.deck = deck;
    els.studyTrackLabel.textContent = trackLabel(track);
    els.studyDeckLabel.textContent = deckDisplay(deck);
    els.toggleStill.checked = state.stillOnly;

    if (resume && state.session && state.session.order && state.session.order.length) {
      state.order = state.session.order.filter((id) => {
        const c = cards.find((x) => x.id === id);
        if (!c || c.track !== track || c.deck !== deck) return false;
        if (state.stillOnly && state.status[id] === "know") return false;
        return true;
      });
      state.index = Math.min(state.session.index || 0, Math.max(0, state.order.length - 1));
      if (!state.order.length) rebuildOrder(false);
    } else {
      rebuildOrder(false);
    }

    state.flipped = false;
    renderCard();
    renderProgress();
    saveSession();
    show("study");
  }

  function flip() {
    if (!currentCard()) return;
    state.flipped = !state.flipped;
    els.card.classList.toggle("flipped", state.flipped);
    updateMarkRow();
    flashPulse();
    saveSession();
  }

  function go(delta) {
    if (!state.order.length) return;
    state.index = (state.index + delta + state.order.length) % state.order.length;
    state.flipped = false;
    renderCard();
    renderProgress();
    saveSession();
  }

  function mark(status) {
    const c = currentCard();
    if (!c) return;
    state.status[c.id] = status;
    persist();

    if (status === "know") {
      sparkConfetti();
      flashPulse();
      if (state.stillOnly) {
        const removed = state.order.splice(state.index, 1);
        void removed;
        if (state.index >= state.order.length) state.index = 0;
        state.flipped = false;
        if (state.order.length === 0) {
          renderCard();
          renderProgress();
          saveSession();
          return;
        }
        renderCard();
        renderProgress();
        saveSession();
        return;
      }
    }

    state.flipped = false;
    go(1);
  }

  function resetDeck() {
    cardsInDeck(state.track, state.deck).forEach((c) => {
      delete state.status[c.id];
    });
    persist();
    rebuildOrder(false);
    renderCard();
    renderProgress();
    saveSession();
  }

  /* Swipe */
  let touchX = null;
  let touchY = null;
  els.card.addEventListener(
    "touchstart",
    (e) => {
      const t = e.changedTouches[0];
      touchX = t.clientX;
      touchY = t.clientY;
    },
    { passive: true }
  );
  els.card.addEventListener(
    "touchend",
    (e) => {
      if (touchX == null) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchX;
      const dy = t.clientY - touchY;
      touchX = null;
      touchY = null;
      if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      if (dx < 0) go(1);
      else go(-1);
    },
    { passive: true }
  );

  /* Events */
  els.btnEmergency.addEventListener("click", () => openPick("emergency"));
  els.btnSlides.addEventListener("click", () => openPick("slides"));
  els.btnContinue.addEventListener("click", () => {
    const s = state.session;
    if (!s) return;
    state.stillOnly = s.stillOnly !== false;
    startStudy(s.track, s.deck, true);
  });

  els.btnCheckEm.addEventListener("click", () => show("checklist-emergency"));
  els.btnCheckSl.addEventListener("click", () => show("checklist-slides"));
  els.btnCheckEmPick.addEventListener("click", () => show("checklist-emergency"));
  els.btnCheckSlPick.addEventListener("click", () => show("checklist-slides"));
  els.btnStartEmList.addEventListener("click", () => openPick("emergency"));
  els.btnStartSlList.addEventListener("click", () => openPick("slides"));

  document.querySelectorAll(".btn-back-home").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderContinue();
      show("hero");
    });
  });

  els.btnHome.addEventListener("click", () => {
    renderContinue();
    show("hero");
  });
  els.btnDecks.addEventListener("click", () => openPick(state.track || "emergency"));

  els.card.addEventListener("click", flip);
  els.btnFlip.addEventListener("click", (e) => {
    e.stopPropagation();
    flip();
  });
  els.btnPrev.addEventListener("click", () => go(-1));
  els.btnNext.addEventListener("click", () => go(1));
  els.btnShuffle.addEventListener("click", () => {
    rebuildOrder(true);
    renderCard();
    renderProgress();
    saveSession();
  });
  els.btnKnow.addEventListener("click", () => mark("know"));
  els.btnLearning.addEventListener("click", () => mark("learning"));

  els.toggleStill.addEventListener("change", () => {
    state.stillOnly = els.toggleStill.checked;
    rebuildOrder(false);
    renderCard();
    renderProgress();
    saveSession();
  });

  els.btnEmptyDecks.addEventListener("click", () => openPick(state.track || "emergency"));
  els.btnEmptyReset.addEventListener("click", resetDeck);
  els.btnEmptyOther.addEventListener("click", () => {
    openPick(state.track === "emergency" ? "slides" : "emergency");
  });

  document.addEventListener("keydown", (e) => {
    if (els.study.classList.contains("hidden")) return;
    if (e.code === "Space") {
      e.preventDefault();
      flip();
    } else if (e.code === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.code === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "k" || e.key === "K") {
      if (state.flipped) mark("know");
    } else if (e.key === "l" || e.key === "L") {
      if (state.flipped) mark("learning");
    }
  });

  /* Init */
  const store = loadStore();
  state.status = store.status || {};
  state.session = store.session || null;
  if (state.session && state.session.stillOnly === false) state.stillOnly = false;
  renderContinue();
  show("hero");
})();
