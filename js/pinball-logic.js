(function (root) {
  const WIDTH = 420;
  const HEIGHT = 680;
  const BUMPERS = [{ x: 125, y: 190, r: 34, value: 100 }, { x: 295, y: 190, r: 34, value: 100 }, { x: 210, y: 300, r: 40, value: 250 }, { x: 115, y: 390, r: 28, value: 150 }, { x: 305, y: 390, r: 28, value: 150 }];
  const FLIPPER_LENGTH = 118;
  const FLIPPER_THICKNESS = 8;
  const FLIPPER_REST = 0.26;
  const FLIPPER_ACTIVE = -0.18;
  const FLIPPERS = [
    { id: "left", x: 34, y: 574, side: 1, length: 146 },
    { id: "right", x: 358, y: 574, side: -1, length: 118 }
  ];
  const LANE = { x: 368, openY: 148 };
  const GUIDES = [
    { x1: 22, y1: 500, x2: 70, y2: 566 },
    { x1: 356, y1: 492, x2: 328, y2: 556 },
    { x1: 368, y1: 148, x2: 300, y2: 92 }
  ];

  function createGame() {
    return { ball: { x: 390, y: 620, vx: 0, vy: 0, r: 9, launched: false }, score: 0, lives: 3, left: false, right: false, over: false, bumpers: BUMPERS.map((bumper) => ({ ...bumper, flash: 0 })) };
  }

  function launch(state) {
    if (state.over || state.ball.launched) return state;
    return { ...state, ball: { ...state.ball, launched: true, vx: 0, vy: -15.6 } };
  }

  function flipperAngle(flipper, active) {
    const swing = active ? FLIPPER_ACTIVE : FLIPPER_REST;
    return flipper.side === 1 ? swing : Math.PI - swing;
  }

  function flipperSegment(flipper, active) {
    const angle = flipperAngle(flipper, active);
    const length = flipper.length || FLIPPER_LENGTH;
    const back = 8;
    return {
      x1: flipper.x - Math.cos(angle) * back,
      y1: flipper.y - Math.sin(angle) * back,
      x2: flipper.x + Math.cos(angle) * length,
      y2: flipper.y + Math.sin(angle) * length,
      angle,
      length
    };
  }

  function closestOnSegment(px, py, segment) {
    const abx = segment.x2 - segment.x1;
    const aby = segment.y2 - segment.y1;
    const ab2 = abx * abx + aby * aby || 1;
    const t = Math.max(0, Math.min(1, ((px - segment.x1) * abx + (py - segment.y1) * aby) / ab2));
    return { x: segment.x1 + abx * t, y: segment.y1 + aby * t, t };
  }

  function hitGuide(ball, guide) {
    const hit = closestOnSegment(ball.x, ball.y, guide);
    const dx = ball.x - hit.x;
    const dy = ball.y - hit.y;
    const distance = Math.hypot(dx, dy) || 0.0001;
    const minDistance = ball.r + 4;
    if (distance >= minDistance) return false;
    const nx = dx / distance;
    const ny = dy / distance;
    ball.x = hit.x + nx * minDistance;
    ball.y = hit.y + ny * minDistance;
    const approach = ball.vx * nx + ball.vy * ny;
    if (approach < 0) {
      ball.vx -= 1.7 * approach * nx;
      ball.vy -= 1.7 * approach * ny;
    }
    return true;
  }

  function hitLane(ball, prevX) {
    const startedInLane = prevX >= LANE.x;
    if (ball.y <= LANE.openY) {
      if (startedInLane || ball.x >= LANE.x) ball.vx = Math.min(ball.vx, -5.2);
      return;
    }
    if (startedInLane) {
      if (ball.x < LANE.x + ball.r) {
        ball.x = LANE.x + ball.r;
        if (ball.vx < 0) ball.vx = Math.abs(ball.vx) * 0.86;
      }
    } else if (ball.x > LANE.x - ball.r) {
      ball.x = LANE.x - ball.r;
      if (ball.vx > 0) ball.vx = -Math.abs(ball.vx) * 0.86;
    }
  }

  function hitFlipper(ball, flipper, active) {
    const segment = flipperSegment(flipper, active);
    const hit = closestOnSegment(ball.x, ball.y, segment);
    const dx = ball.x - hit.x;
    const dy = ball.y - hit.y;
    const distance = Math.hypot(dx, dy) || 0.0001;
    const minDistance = ball.r + FLIPPER_THICKNESS;
    if (distance >= minDistance) return false;
    const nx = dx / distance;
    const ny = dy / distance;
    ball.x = hit.x + nx * minDistance;
    ball.y = hit.y + ny * minDistance;
    const approach = ball.vx * nx + ball.vy * ny;
    if (approach < 0) {
      ball.vx -= 1.85 * approach * nx;
      ball.vy -= 1.85 * approach * ny;
    }
    if (active) {
      ball.vy = Math.min(ball.vy, -11.5);
      ball.vx += (hit.t - 0.4) * flipper.side * 2.4;
    } else if (ball.vy > -4.6) {
      ball.vy = -4.6;
    }
    return true;
  }

  function containBall(ball, prevX) {
    const left = ball.r + 10;
    const top = ball.r + 10;
    const tableRight = WIDTH - ball.r - 10;
    const startedInLane = prevX >= LANE.x;
    if (ball.x < left) { ball.x = left; ball.vx = Math.abs(ball.vx) * 0.86; }
    if (ball.y < top) { ball.y = top; ball.vy = Math.abs(ball.vy) * 0.86; }
    if (ball.y <= LANE.openY) {
      if (ball.x > tableRight) { ball.x = tableRight; ball.vx = -Math.abs(ball.vx) * 0.86; }
      return;
    }
    if (startedInLane) {
      if (ball.x < LANE.x + ball.r) ball.x = LANE.x + ball.r;
      if (ball.x > tableRight) { ball.x = tableRight; ball.vx = -Math.abs(ball.vx) * 0.86; }
    } else if (ball.x > LANE.x - ball.r) {
      ball.x = LANE.x - ball.r;
      if (ball.vx > 0) ball.vx = -Math.abs(ball.vx) * 0.86;
    }
  }

  function step(state) {
    if (state.over || !state.ball.launched) return state;
    const ball = { ...state.ball, vy: state.ball.vy + 0.16 };
    let score = state.score;
    const bumpers = state.bumpers.map((bumper) => ({ ...bumper, flash: Math.max(0, bumper.flash - 1) }));
    if (ball.x < ball.r + 10) { ball.x = ball.r + 10; ball.vx = Math.abs(ball.vx) * 0.86; }
    if (ball.x > WIDTH - ball.r - 10) { ball.x = WIDTH - ball.r - 10; ball.vx = -Math.abs(ball.vx) * 0.86; }
    if (ball.y < ball.r + 10) { ball.y = ball.r + 10; ball.vy = Math.abs(ball.vy) * 0.86; }
    bumpers.forEach((bumper) => {
      const dx = ball.x - bumper.x;
      const dy = ball.y - bumper.y;
      const distance = Math.hypot(dx, dy);
      if (distance < ball.r + bumper.r) {
        const angle = Math.atan2(dy, dx);
        ball.x = bumper.x + Math.cos(angle) * (ball.r + bumper.r + 1);
        ball.y = bumper.y + Math.sin(angle) * (ball.r + bumper.r + 1);
        const speed = Math.max(7.4, Math.hypot(ball.vx, ball.vy));
        ball.vx = Math.cos(angle) * speed;
        ball.vy = Math.sin(angle) * speed;
        score += bumper.value;
        bumper.flash = 8;
      }
    });
    const substeps = 4;
    for (let i = 0; i < substeps; i++) {
      const prevX = ball.x;
      ball.x += ball.vx / substeps;
      ball.y += ball.vy / substeps;
      hitLane(ball, prevX);
      GUIDES.forEach((guide) => hitGuide(ball, guide));
      FLIPPERS.forEach((flipper) => {
        hitFlipper(ball, flipper, flipper.id === "left" ? state.left : state.right);
      });
      containBall(ball, prevX);
    }
    if (ball.y > HEIGHT + ball.r) {
      const lives = state.lives - 1;
      const next = { ...state, lives, score, bumpers, over: lives <= 0, ball: { x: 390, y: 620, vx: 0, vy: 0, r: 9, launched: false } };
      return next;
    }
    return { ...state, ball, score, bumpers };
  }

  const api = { WIDTH, HEIGHT, BUMPERS, FLIPPERS, FLIPPER_LENGTH, FLIPPER_THICKNESS, LANE, GUIDES, createGame, launch, step, flipperAngle, flipperSegment };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.PinballGame = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
