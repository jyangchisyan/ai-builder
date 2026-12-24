(function () {
  const game = window.SnakeGame;
  const board = document.getElementById("board");
  const score = document.getElementById("score");
  const overlay = document.getElementById("overlay");
  const title = document.getElementById("overlay-title");
  const text = document.getElementById("overlay-text");
  let state = game.createGame();
  let timer = null;
  let touchStart = null;
  let queuedDirection = state.direction;

  function render() {
    board.replaceChildren();
    const cells = Array.from({ length: game.SIZE * game.SIZE }, () => document.createElement("div"));
    cells.forEach((cell) => { cell.className = "cell"; board.appendChild(cell); });
    state.snake.forEach((part, index) => cells[part.y * game.SIZE + part.x].className = index === 0 ? "cell snake head" : "cell snake");
    if (state.food) cells[state.food.y * game.SIZE + state.food.x].className = "cell food";
    score.textContent = String(state.score);
    if (state.over || state.won) {
      clearInterval(timer);
      timer = null;
      title.textContent = state.won ? "你贏了！" : "遊戲結束";
      text.textContent = `分數：${state.score}`;
      overlay.hidden = false;
      document.getElementById("overlay-start").textContent = "再玩一次";
    } else if (timer) overlay.hidden = true;
  }

  function tick() { state = game.tick(state, queuedDirection); queuedDirection = state.direction; render(); }
  function start() {
    clearInterval(timer);
    state = game.createGame();
    queuedDirection = state.direction;
    render();
    timer = setInterval(tick, 140);
    overlay.hidden = true;
  }
  const keys = { ArrowUp: "up", w: "up", W: "up", ArrowDown: "down", s: "down", S: "down", ArrowLeft: "left", a: "left", A: "left", ArrowRight: "right", d: "right", D: "right" };
  document.addEventListener("keydown", (event) => {
    const direction = keys[event.key];
    if (direction && timer) {
      event.preventDefault();
      const candidate = game.tick({ ...state, direction: queuedDirection }, direction);
      if (candidate.direction === direction || direction === queuedDirection) queuedDirection = direction;
    }
  });
  board.addEventListener("touchstart", (event) => { const t = event.changedTouches[0]; touchStart = { x: t.clientX, y: t.clientY }; }, { passive: true });
  board.addEventListener("touchend", (event) => {
    if (!touchStart || !timer) return;
    const t = event.changedTouches[0];
    const dx = t.clientX - touchStart.x;
    const dy = t.clientY - touchStart.y;
    touchStart = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    const direction = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
    const candidate = game.tick({ ...state, direction: queuedDirection }, direction);
    if (candidate.direction === direction || direction === queuedDirection) queuedDirection = direction;
  }, { passive: true });
  document.getElementById("start").addEventListener("click", start);
  document.getElementById("overlay-start").addEventListener("click", start);
  render();
  overlay.hidden = false;
})();
