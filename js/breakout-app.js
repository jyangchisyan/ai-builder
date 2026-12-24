(function () {
  const canvas = document.getElementById("table");
  const context = canvas.getContext("2d");
  const scoreElement = document.getElementById("score");
  const livesElement = document.getElementById("lives");
  const statusElement = document.getElementById("status");
  const overlay = document.getElementById("overlay");
  const overlayTitle = document.getElementById("overlay-title");
  const overlayText = document.getElementById("overlay-text");
  let state = BreakoutGame.createGame();
  const keys = { ArrowLeft: -1, ArrowRight: 1, a: -1, d: 1, A: -1, D: 1 };
  let hold = 0;

  function canvasX(event) {
    const rect = canvas.getBoundingClientRect();
    return (event.clientX - rect.left) * canvas.width / rect.width;
  }

  function render() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#2b3c55");
    gradient.addColorStop(1, "#3a2a40");
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = "#e7b773";
    context.lineWidth = 5;
    context.beginPath();
    context.roundRect(8, 8, canvas.width - 16, canvas.height - 16, 18);
    context.stroke();

    state.bricks.forEach((brick) => {
      if (!brick.alive) return;
      context.fillStyle = brick.color;
      context.beginPath();
      context.roundRect(brick.x, brick.y, brick.w, brick.h, 4);
      context.fill();
    });

    context.fillStyle = "#f4d36a";
    context.beginPath();
    context.roundRect(state.paddle.x, state.paddle.y, state.paddle.w, state.paddle.h, 6);
    context.fill();

    context.fillStyle = "#fff4c8";
    context.shadowColor = "#fff1a8";
    context.shadowBlur = 12;
    context.beginPath();
    context.arc(state.ball.x, state.ball.y, state.ball.r, 0, Math.PI * 2);
    context.fill();
    context.shadowBlur = 0;

    scoreElement.textContent = String(state.score);
    livesElement.textContent = String(state.lives);
    if (state.won) {
      statusElement.textContent = "全部磚塊清除，過關了";
      overlay.hidden = false;
      overlayTitle.textContent = "過關";
      overlayText.textContent = "分數 " + state.score;
    } else if (state.over) {
      statusElement.textContent = "球用完了，按重新開始再挑戰";
      overlay.hidden = false;
      overlayTitle.textContent = "遊戲結束";
      overlayText.textContent = "分數 " + state.score;
    } else {
      overlay.hidden = true;
      statusElement.textContent = state.launched ? "左右移動擋板，把球彈回去" : "按空白鍵或點畫面發球";
    }
  }

  function frame() {
    if (hold) state = BreakoutGame.movePaddle(state, state.paddle.x + hold * 6);
    state = BreakoutGame.step(state);
    render();
    requestAnimationFrame(frame);
  }

  document.addEventListener("keydown", (event) => {
    if (event.code === "Space") {
      event.preventDefault();
      state = BreakoutGame.launch(state);
    }
    if (keys[event.key]) {
      event.preventDefault();
      hold = keys[event.key];
    }
  });
  document.addEventListener("keyup", (event) => {
    if (keys[event.key] && hold === keys[event.key]) hold = 0;
  });
  canvas.addEventListener("pointermove", (event) => {
    state = BreakoutGame.movePaddle(state, canvasX(event) - state.paddle.w / 2);
  });
  canvas.addEventListener("pointerdown", (event) => {
    state = BreakoutGame.movePaddle(state, canvasX(event) - state.paddle.w / 2);
    if (!state.launched) state = BreakoutGame.launch(state);
    canvas.setPointerCapture(event.pointerId);
  });
  document.getElementById("restart").addEventListener("click", () => {
    state = BreakoutGame.createGame();
    hold = 0;
    render();
  });
  document.getElementById("overlay-restart").addEventListener("click", () => {
    state = BreakoutGame.createGame();
    hold = 0;
    render();
  });
  render();
  requestAnimationFrame(frame);
})();
