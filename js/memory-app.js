(function () {
  const BEST_KEY = "memory-match-best";
  const boardEl = document.getElementById("board");
  const movesEl = document.getElementById("moves");
  const bestEl = document.getElementById("best");
  const statusEl = document.getElementById("status");
  const overlayEl = document.getElementById("overlay");
  const overlayTextEl = document.getElementById("overlay-text");
  let state = MemoryMatch.createGame();
  let hideTimer = 0;
  let best = readBest();

  function readBest() {
    try {
      const value = Number(localStorage.getItem(BEST_KEY));
      return Number.isFinite(value) && value > 0 ? value : 0;
    } catch (error) {
      return 0;
    }
  }

  function writeBest(value) {
    try {
      localStorage.setItem(BEST_KEY, String(value));
    } catch (error) {
      // Ignore storage failures so the game can continue.
    }
  }

  function render() {
    boardEl.innerHTML = "";
    state.cards.forEach((card, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "memory-card" + (card.flipped || card.matched ? " is-open" : "") + (card.matched ? " is-matched" : "");
      button.dataset.index = String(index);
      button.setAttribute("aria-label", card.flipped || card.matched ? card.value : "未翻開的牌");
      button.disabled = card.matched || state.won;
      button.innerHTML = "<span class=\"memory-face memory-back\">?</span><span class=\"memory-face memory-front\">" + card.value + "</span>";
      boardEl.appendChild(button);
    });
    movesEl.textContent = String(state.moves);
    bestEl.textContent = best ? String(best) : "—";
    statusEl.textContent = state.won ? "全部配對完成" : state.locked ? "沒配對到，牌會蓋回去" : "點兩張牌，找出相同的圖案";
    overlayEl.hidden = !state.won;
    if (state.won) overlayTextEl.textContent = "用了 " + state.moves + " 步完成。";
  }

  function scheduleHide() {
    window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      state = MemoryMatch.hideMismatch(state);
      render();
    }, 700);
  }

  function choose(index) {
    const next = MemoryMatch.flip(state, index);
    if (next === state) return;
    state = next;
    if (state.won && (best === 0 || state.moves < best)) {
      best = state.moves;
      writeBest(best);
    }
    render();
    if (state.locked) scheduleHide();
  }

  function restart() {
    window.clearTimeout(hideTimer);
    state = MemoryMatch.createGame();
    render();
  }

  boardEl.addEventListener("click", (event) => {
    const button = event.target.closest(".memory-card");
    if (!button) return;
    choose(Number(button.dataset.index));
  });
  document.getElementById("restart").addEventListener("click", restart);
  document.getElementById("overlay-restart").addEventListener("click", restart);
  render();
})();
