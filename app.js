(function () {
  const STORAGE_KEY = "hcd545-demo-cards-v2";
  const cards = window.FLASHCARDS || [];

  const els = {
    hero: document.getElementById("hero"),
    checkEm: document.getElementById("checklist-emergency"),
    checkSl: document.getElementById("checklist-slides"),
    study: document.getElementById("study"),
    btnEmergency: document.getElementById("btn-emergency"),
    btnSlides: document.getElementById("btn-slides"),
    btnAll: document.getElementById("btn-all"),
    btnCheckEm: document.getElementById("btn-check-emergency"),
    btnCheckSl: document.getElementById("btn-check-slides"),
    btnStartEmList: document.getElementById("btn-start-emergency-from-list"),
    btnStartSlList: document.getElementById("btn-start-slides-from-list"),
    btnShowList: document.getElementById("btn-show-list"),
    btnHome: document.getElementById("btn-home"),
    studyTrackLabel: document.getElementById("study-track-label"),
    chipEm: document.getElementById("chip-group-emergency"),
    chipSl: document.getElementById("chip-group-slides"),
    chipAll: document.getElementById("chip-group-all"),
    card: document.getElementById("card"),
    deckLabel: document.getElementById("card-deck"),
    frontText: document.getElementById("card-front-text"),
    backText: document.getElementById("card-back-text"),
    progressCount: document.getElementById("progress-count"),
    learningCount: document.getElementById("learning-count"),
    progressFill: document.getElementById("progress-fill"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    btnShuffle: document.getElementById("btn-shuffle"),
    btnKnow: document.getElementById("btn-know"),
    btnLearning: document.getElementById("btn-learning")
  };

  let state = {
    track: "emergency", /* emergency | slides | all */
    deck: "all",
    order: [],
    index: 0,
    flipped: false,
    status: loadStatus()
  };

  function loadStatus() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
      /* migrate v1 if present */
      const v1 = localStorage.getItem("hcd545-demo-cards-v1");
      return v1 ? JSON.parse(v1) : {};
    } catch {
      return {};
    }
  }

  function saveStatus() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.status));
    } catch {
      /* ignore quota */
    }
  }

  function filteredIds() {
    return cards
      .filter((c) => {
        if (state.track !== "all" && c.track !== state.track) return false;
        if (state.deck !== "all" && c.deck !== state.deck) return false;
        return true;
      })
      .map((c) => c.id);
  }

  function rebuildOrder(shuffle) {
    const ids = filteredIds();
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

  function deckDisplay(deck) {
    if (deck === "A1") return "My A1";
    return deck;
  }

  function trackLabel() {
    if (state.track === "emergency") return "Emergency";
    if (state.track === "slides") return "From slides";
    return "All cards";
  }

  function activeChipGroup() {
    if (state.track === "emergency") return els.chipEm;
    if (state.track === "slides") return els.chipSl;
    return els.chipAll;
  }

  function syncChipGroups() {
    els.chipEm.classList.toggle("hidden", state.track !== "emergency");
    els.chipSl.classList.toggle("hidden", state.track !== "slides");
    els.chipAll.classList.toggle("hidden", state.track !== "all");

    const group = activeChipGroup();
    group.querySelectorAll(".chip").forEach((chip) => {
      const on = chip.dataset.deck === state.deck;
      chip.classList.toggle("active", on);
      chip.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  function renderCard() {
    const c = currentCard();
    if (!c) {
      els.frontText.textContent = "No cards in this deck.";
      els.backText.textContent = "";
      els.deckLabel.textContent = "—";
      els.card.classList.remove("flipped");
      return;
    }
    els.deckLabel.textContent = deckDisplay(c.deck);
    els.frontText.textContent = c.front;
    els.backText.textContent = c.back;
    els.card.classList.toggle("flipped", state.flipped);
  }

  function renderProgress() {
    const total = state.order.length;
    const pos = total ? state.index + 1 : 0;
    els.progressCount.textContent = pos + " / " + total;

    const learning = state.order.filter((id) => state.status[id] !== "know").length;
    els.learningCount.textContent = learning + " still learning";

    const known = state.order.filter((id) => state.status[id] === "know").length;
    const pct = total ? Math.round((known / total) * 100) : 0;
    els.progressFill.style.width = pct + "%";
  }

  function show(view) {
    els.hero.classList.toggle("hidden", view !== "hero");
    els.checkEm.classList.toggle("hidden", view !== "checklist-emergency");
    els.checkSl.classList.toggle("hidden", view !== "checklist-slides");
    els.study.classList.toggle("hidden", view !== "study");
  }

  function startStudy(track) {
    state.track = track;
    state.deck = "all";
    els.studyTrackLabel.textContent = trackLabel();
    syncChipGroups();
    rebuildOrder(false);
    renderCard();
    renderProgress();
    show("study");
  }

  function flip() {
    if (!currentCard()) return;
    state.flipped = !state.flipped;
    els.card.classList.toggle("flipped", state.flipped);
  }

  function go(delta) {
    if (!state.order.length) return;
    state.index = (state.index + delta + state.order.length) % state.order.length;
    state.flipped = false;
    renderCard();
    renderProgress();
  }

  function mark(status) {
    const c = currentCard();
    if (!c) return;
    state.status[c.id] = status;
    saveStatus();
    renderProgress();
    go(1);
  }

  function bindChipGroup(group) {
    group.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.deck = chip.dataset.deck;
        syncChipGroups();
        rebuildOrder(false);
        renderCard();
        renderProgress();
      });
    });
  }

  /* Events */
  els.btnEmergency.addEventListener("click", () => startStudy("emergency"));
  els.btnSlides.addEventListener("click", () => startStudy("slides"));
  els.btnAll.addEventListener("click", () => startStudy("all"));
  els.btnCheckEm.addEventListener("click", () => show("checklist-emergency"));
  els.btnCheckSl.addEventListener("click", () => show("checklist-slides"));
  els.btnStartEmList.addEventListener("click", () => startStudy("emergency"));
  els.btnStartSlList.addEventListener("click", () => startStudy("slides"));

  document.querySelectorAll(".btn-back-home").forEach((btn) => {
    btn.addEventListener("click", () => show("hero"));
  });

  els.btnHome.addEventListener("click", () => show("hero"));
  els.btnShowList.addEventListener("click", () => {
    if (state.track === "slides") show("checklist-slides");
    else if (state.track === "emergency") show("checklist-emergency");
    else show("checklist-slides");
  });

  els.card.addEventListener("click", flip);
  els.btnPrev.addEventListener("click", () => go(-1));
  els.btnNext.addEventListener("click", () => go(1));
  els.btnShuffle.addEventListener("click", () => {
    rebuildOrder(true);
    renderCard();
    renderProgress();
  });
  els.btnKnow.addEventListener("click", () => mark("know"));
  els.btnLearning.addEventListener("click", () => mark("learning"));

  bindChipGroup(els.chipEm);
  bindChipGroup(els.chipSl);
  bindChipGroup(els.chipAll);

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
    }
  });

  show("hero");
})();
