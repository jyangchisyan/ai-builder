(function () {
  const canvas = document.getElementById("table");
  const context = canvas.getContext("2d");
  const scoreElement = document.getElementById("score");
  const livesElement = document.getElementById("lives");
  const statusElement = document.getElementById("status");
  let state = PinballGame.createGame();
  const keys = { ArrowLeft: "left", a: "left", A: "left", ArrowRight: "right", d: "right", D: "right" };

  function drawFlipper(flipper, active) {
    const segment = PinballGame.flipperSegment(flipper, active);
    context.save();
    context.translate(flipper.x, flipper.y);
    context.rotate(segment.angle);
    context.fillStyle = active ? "#ffce72" : "#e87952";
    context.beginPath();
    context.roundRect(-8, -PinballGame.FLIPPER_THICKNESS, (flipper.length || PinballGame.FLIPPER_LENGTH) + 8, PinballGame.FLIPPER_THICKNESS * 2, 8);
    context.fill();
    context.restore();
  }

  function render() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#263957"); gradient.addColorStop(1, "#342542");
    context.fillStyle = gradient; context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = "#e7b773"; context.lineWidth = 5;
    context.beginPath(); context.roundRect(8, 8, 404, 664, 18); context.stroke();
    context.strokeStyle = "#f0c27a"; context.lineWidth = 4;
    context.beginPath(); context.moveTo(PinballGame.LANE.x, PinballGame.LANE.openY); context.lineTo(PinballGame.LANE.x, 652); context.stroke();
    PinballGame.GUIDES.forEach((guide) => {
      context.beginPath(); context.moveTo(guide.x1, guide.y1); context.lineTo(guide.x2, guide.y2); context.stroke();
    });
    state.bumpers.forEach((bumper) => {
      context.fillStyle = bumper.flash ? "#fff1a8" : "#ed7c69";
      context.shadowColor = "#f17d76"; context.shadowBlur = bumper.flash ? 24 : 10;
      context.beginPath(); context.arc(bumper.x, bumper.y, bumper.r, 0, Math.PI * 2); context.fill();
      context.shadowBlur = 0; context.fillStyle = "#fff6dc"; context.font = "bold 13px sans-serif"; context.textAlign = "center"; context.textBaseline = "middle";
      context.fillText(String(bumper.value), bumper.x, bumper.y);
    });
    PinballGame.FLIPPERS.forEach((flipper) => drawFlipper(flipper, flipper.id === "left" ? state.left : state.right));
    context.fillStyle = "#f4d36a"; context.shadowColor = "#fff1a8"; context.shadowBlur = 15;
    context.beginPath(); context.arc(state.ball.x, state.ball.y, state.ball.r, 0, Math.PI * 2); context.fill(); context.shadowBlur = 0;
    context.fillStyle = "#fff"; context.font = "12px sans-serif"; context.textAlign = "center";
    context.fillText("★  ★  ★", 210, 480);
    scoreElement.textContent = String(state.score); livesElement.textContent = String(state.lives);
    statusElement.textContent = state.over ? "遊戲結束，按重新開始再挑戰" : state.ball.launched ? "左右擋板接住彈珠！" : "按空白鍵發射彈珠";
  }

  function frame() { state = PinballGame.step(state); render(); requestAnimationFrame(frame); }
  document.addEventListener("keydown", (event) => {
    if (event.code === "Space") { event.preventDefault(); state = PinballGame.launch(state); }
    if (keys[event.key]) { event.preventDefault(); state = { ...state, [keys[event.key]]: true }; }
  });
  document.addEventListener("keyup", (event) => { if (keys[event.key]) state = { ...state, [keys[event.key]]: false }; });
  canvas.addEventListener("pointerdown", (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * canvas.width / rect.width;
    if (x < canvas.width / 2) state = { ...state, left: true }; else state = { ...state, right: true };
    if (!state.ball.launched) state = PinballGame.launch(state);
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointerup", () => { state = { ...state, left: false, right: false }; });
  document.getElementById("restart").addEventListener("click", () => { state = PinballGame.createGame(); render(); });
  render(); requestAnimationFrame(frame);
})();
