(function () {
  const canvas = document.getElementById("field");
  const ctx = canvas.getContext("2d");
  const scoreEl = document.getElementById("score");
  const livesEl = document.getElementById("lives");
  const statusEl = document.getElementById("status");
  let state = StarDodge.createGame();
  let left = false;
  let right = false;
  let touchX = null;

  function draw() {
    ctx.fillStyle = "#101326"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < 45; i += 1) {
      const x = (i * 97 + 13) % canvas.width;
      const y = (i * 139 + state.frame * (1 + i % 3)) % canvas.height;
      ctx.fillStyle = i % 5 === 0 ? "#bda2ff" : "#7781ad";
      ctx.globalAlpha = i % 5 === 0 ? .8 : .45;
      ctx.fillRect(x, y, i % 5 === 0 ? 2 : 1, i % 5 === 0 ? 2 : 1);
    }
    ctx.globalAlpha = 1;
    state.rocks.forEach((rock) => {
      ctx.fillStyle = "#e78b72"; ctx.beginPath(); ctx.arc(rock.x, rock.y, rock.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffccb0"; ctx.beginPath(); ctx.arc(rock.x - rock.r * .25, rock.y - rock.r * .2, rock.r * .22, 0, Math.PI * 2); ctx.fill();
    });
    const ship = state.ship;
    ctx.fillStyle = "#8fe5df"; ctx.shadowColor = "#6ae9ff"; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.moveTo(ship.x, ship.y - 19); ctx.lineTo(ship.x + 16, ship.y + 14); ctx.lineTo(ship.x, ship.y + 8); ctx.lineTo(ship.x - 16, ship.y + 14); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0;
    scoreEl.textContent = String(state.score); livesEl.textContent = String(state.lives);
    statusEl.textContent = state.over ? "任務結束，按重新出發再試一次" : state.running ? "小心隕石！" : "按空白鍵或點畫面開始";
  }

  function frame() { state = StarDodge.step(state, Number(right) - Number(left)); draw(); requestAnimationFrame(frame); }
  function begin() { state = StarDodge.start(state); draw(); }
  document.addEventListener("keydown", (event) => {
    if (event.code === "Space" && !state.running) { event.preventDefault(); begin(); }
    if (["ArrowLeft", "a", "A"].includes(event.key)) { event.preventDefault(); left = true; }
    if (["ArrowRight", "d", "D"].includes(event.key)) { event.preventDefault(); right = true; }
  });
  document.addEventListener("keyup", (event) => {
    if (["ArrowLeft", "a", "A"].includes(event.key)) left = false;
    if (["ArrowRight", "d", "D"].includes(event.key)) right = false;
  });
  canvas.addEventListener("pointerdown", (event) => {
    const rect = canvas.getBoundingClientRect();
    touchX = (event.clientX - rect.left) * canvas.width / rect.width;
    if (!state.running) begin();
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", (event) => {
    if (touchX === null) return;
    const rect = canvas.getBoundingClientRect();
    touchX = (event.clientX - rect.left) * canvas.width / rect.width;
    left = touchX < state.ship.x - 8; right = touchX > state.ship.x + 8;
  });
  canvas.addEventListener("pointerup", () => { touchX = null; left = false; right = false; });
  document.getElementById("restart").addEventListener("click", () => { state = StarDodge.createGame(); left = false; right = false; draw(); });
  draw(); requestAnimationFrame(frame);
})();
