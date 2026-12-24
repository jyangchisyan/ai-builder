(function () {
  const BEST_KEY = "whack-mole-best";
  const boardEl = document.getElementById("board");
  const scoreEl = document.getElementById("score");
  const bestEl = document.getElementById("best");
  const timeEl = document.getElementById("time");
  const statusEl = document.getElementById("status");
  const overlayEl = document.getElementById("overlay");
  const overlayTitleEl = document.getElementById("overlay-title");
  const overlayTextEl = document.getElementById("overlay-text");
  let state = WhackMole.createGame();
  let best = readBest();
  let timer = 0;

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

  function secondsLeft() {
    return Math.ceil(state.ticks / 10);
  }

  function render() {
    boardEl.innerHTML = "";
    state.holes.forEach((up, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "mole-hole" + (up ? " is-up" : "");
      button.dataset.index = String(index);
      button.setAttribute("aria-label", up ? "地鼠出現" : "空洞");
      button.innerHTML = "<span class=\"mole-body\"><span class=\"mole-eye left\"></span><span class=\"mole-eye right\"></span><span class=\"mole-nose\"></span></span><span class=\"mole-dirt\"></span>";
      boardEl.appendChild(button);
    });
    scoreEl.textContent = String(state.score);
    bestEl.textContent = best ? String(best) : "—";
    timeEl.textContent = String(secondsLeft());
    if (state.over) statusEl.textContent = "時間到";
    else if (state.running) statusEl.textContent = "地鼠出現就點下去";
    else statusEl.textContent = "按開始，三十秒內盡量打中地鼠";
    overlayEl.hidden = state.running;
    if (state.over) {
      overlayTitleEl.textContent = "時間到";
      overlayTextEl.textContent = "打中 " + state.score + " 隻，漏掉 " + state.misses + " 隻。";
    } else if (!state.running) {
      overlayTitleEl.textContent = "準備打地鼠";
      overlayTextEl.textContent = "三十秒內，地鼠冒出來就點下去。";
    }
  }

  function stopLoop() {
    window.clearInterval(timer);
    timer = 0;
  }

  function tick() {
    state = WhackMole.step(state);
    if (state.over) {
      stopLoop();
      if (state.score > best) {
        best = state.score;
        writeBest(best);
      }
    }
    render();
  }

  function begin() {
    stopLoop();
    state = WhackMole.start(state.over ? WhackMole.createGame() : state);
    render();
    timer = window.setInterval(tick, 100);
  }

  boardEl.addEventListener("click", (event) => {
    const button = event.target.closest(".mole-hole");
    if (!button) return;
    state = WhackMole.whack(state, Number(button.dataset.index));
    render();
  });
  document.getElementById("start").addEventListener("click", begin);
  document.getElementById("overlay-start").addEventListener("click", begin);
  document.getElementById("restart").addEventListener("click", () => {
    stopLoop();
    state = WhackMole.createGame();
    render();
  });
  render();
})();
