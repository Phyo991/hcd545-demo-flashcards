(function () {
  const STORAGE_KEY = "hcd545-demo-cards-v1";
  const cards = window.FLASHCARDS || [];

  const els = {
    hero: document.getElementById("hero"),
    checklist: document.getElementById("checklist"),
    study: document.getElementById("study"),
    btnStart: document.getElementById("btn-start"),
    btnChecklist: document.getElementById("btn-checklist"),
    btnBackHero: document.getElementById("btn-back-hero"),
    btnStartFromList: document.getElementById("btn-start-from-list"),
    btnShowList: document.getElementById("btn-show-list"),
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
    btnLearning: document.getElementById("btn-learning"),
    chips: document.querySelectorAll(".chip")
  };

  let state = {
    deck: "all",
    order: [],
    index: 0,
    flipped: false,
    status: loadStatus()
  };

  function loadStatus() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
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
      .filter((c) => state.deck === "all" || c.deck === state.deck)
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
    return deck === "A1" ? "My A1" : deck;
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
    els.learningCount.textContent =
      learning + " still learning";

    const known = state.order.filter((id) => state.status[id] === "know").length;
    const pct = total ? Math.round((known / total) * 100) : 0;
    els.progressFill.style.width = pct + "%";
  }

  function show(view) {
    els.hero.classList.toggle("hidden", view !== "hero");
    els.checklist.classList.toggle("hidden", view !== "checklist");
    els.study.classList.toggle("hidden", view !== "study");
  }

  function startStudy() {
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

  /* Events */
  els.btnStart.addEventListener("click", startStudy);
  els.btnStartFromList.addEventListener("click", startStudy);
  els.btnChecklist.addEventListener("click", () => show("checklist"));
  els.btnBackHero.addEventListener("click", () => show("hero"));
  els.btnShowList.addEventListener("click", () => show("checklist"));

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

  els.chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      els.chips.forEach((c) => {
        c.classList.remove("active");
        c.setAttribute("aria-selected", "false");
      });
      chip.classList.add("active");
      chip.setAttribute("aria-selected", "true");
      state.deck = chip.dataset.deck;
      rebuildOrder(false);
      renderCard();
      renderProgress();
    });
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
    }
  });

  /* Default view */
  show("hero");
})();
