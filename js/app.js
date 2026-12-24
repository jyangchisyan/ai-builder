(function () {
  const gameApi = window.Game1024;
  const boardEl = document.getElementById("board");
  const scoreEl = document.getElementById("score");
  const bestEl = document.getElementById("best");
  const overlayEl = document.getElementById("overlay");
  const overlayTitleEl = document.getElementById("overlay-title");
  const overlayTextEl = document.getElementById("overlay-text");
  const newGameBtn = document.getElementById("new-game");
  const keepGoingBtn = document.getElementById("keep-going");
  const retryBtn = document.getElementById("retry");

  const BEST_KEY = "game-1024-best";
  let state = gameApi.createGame();
  let touchStart = null;

  function bestScore() {
    try {
      return Number(localStorage.getItem(BEST_KEY) || 0);
    } catch {
      return 0;
    }
  }

  function saveBest(score) {
    try {
      if (score > bestScore()) localStorage.setItem(BEST_KEY, String(score));
    } catch {
      // Ignore storage failures so the board can still render.
    }
  }

  function tileClass(value) {
    return value === 0 ? "tile empty" : `tile v${value}`;
  }

  function render() {
    boardEl.innerHTML = "";
    for (let r = 0; r < gameApi.SIZE; r += 1) {
      for (let c = 0; c < gameApi.SIZE; c += 1) {
        const value = state.board[r][c];
        const tile = document.createElement("div");
        tile.className = tileClass(value);
        tile.textContent = value === 0 ? "" : String(value);
        tile.setAttribute("aria-label", value === 0 ? "空格" : String(value));
        boardEl.appendChild(tile);
      }
    }

    scoreEl.textContent = String(state.score);
    saveBest(state.score);
    bestEl.textContent = String(bestScore());
    renderOverlay();
  }

  function renderOverlay() {
    if (state.over) {
      overlayEl.hidden = false;
      overlayTitleEl.textContent = state.won ? "達到 1024，且無法再移動" : "無法再移動";
      overlayTextEl.textContent = `本局分數 ${state.score}`;
      keepGoingBtn.hidden = true;
      retryBtn.hidden = false;
      return;
    }

    if (state.won && !state.keepGoing) {
      overlayEl.hidden = false;
      overlayTitleEl.textContent = "達到 1024";
      overlayTextEl.textContent = "你可以繼續挑戰更高分，或重新開始。";
      keepGoingBtn.hidden = false;
      retryBtn.hidden = false;
      return;
    }

    overlayEl.hidden = true;
  }

  function startGame() {
    state = gameApi.createGame();
    render();
  }

  function handleMove(direction) {
    const next = gameApi.applyMove(state, direction);
    if (!next.moved) return;
    state = next;
    render();
  }

  const keyMap = {
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowUp: "up",
    ArrowDown: "down",
    a: "left",
    d: "right",
    w: "up",
    s: "down",
    A: "left",
    D: "right",
    W: "up",
    S: "down",
  };

  document.addEventListener("keydown", (event) => {
    const direction = keyMap[event.key];
    if (!direction) return;
    event.preventDefault();
    handleMove(direction);
  });

  boardEl.addEventListener(
    "touchstart",
    (event) => {
      const touch = event.changedTouches[0];
      touchStart = { x: touch.clientX, y: touch.clientY };
    },
    { passive: true }
  );

  boardEl.addEventListener(
    "touchend",
    (event) => {
      if (!touchStart) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStart.x;
      const dy = touch.clientY - touchStart.y;
      touchStart = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      if (Math.abs(dx) > Math.abs(dy)) handleMove(dx > 0 ? "right" : "left");
      else handleMove(dy > 0 ? "down" : "up");
    },
    { passive: true }
  );

  newGameBtn.addEventListener("click", startGame);
  retryBtn.addEventListener("click", startGame);
  keepGoingBtn.addEventListener("click", () => {
    if (state.over) return;
    state = { ...state, keepGoing: true };
    render();
  });

  render();
})();
