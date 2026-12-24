(function (root) {
  const WIDTH = 420;
  const HEIGHT = 560;
  const PADDLE_W = 78;
  const PADDLE_H = 12;
  const PADDLE_Y = 518;
  const BALL_R = 7;
  const BRICK_ROWS = 5;
  const BRICK_COLS = 8;
  const BRICK_W = 44;
  const BRICK_H = 16;
  const BRICK_GAP = 6;
  const BRICK_TOP = 58;
  const BRICK_LEFT = (WIDTH - (BRICK_COLS * BRICK_W + (BRICK_COLS - 1) * BRICK_GAP)) / 2;
  const ROW_COLORS = ["#f0b27a", "#e8945a", "#de7344", "#d45b32", "#c45c26"];
  const ROW_POINTS = [10, 20, 30, 40, 50];

  function makeBricks() {
    const bricks = [];
    for (let row = 0; row < BRICK_ROWS; row++) {
      for (let col = 0; col < BRICK_COLS; col++) {
        bricks.push({
          x: BRICK_LEFT + col * (BRICK_W + BRICK_GAP),
          y: BRICK_TOP + row * (BRICK_H + BRICK_GAP),
          w: BRICK_W,
          h: BRICK_H,
          alive: true,
          color: ROW_COLORS[row],
          points: ROW_POINTS[row]
        });
      }
    }
    return bricks;
  }

  function paddleBounds(x) {
    const left = Math.max(8, Math.min(WIDTH - 8 - PADDLE_W, x));
    return { x: left, y: PADDLE_Y, w: PADDLE_W, h: PADDLE_H };
  }

  function ballOnPaddle(paddle) {
    return { x: paddle.x + paddle.w / 2, y: paddle.y - BALL_R - 1, vx: 0, vy: 0, r: BALL_R };
  }

  function createGame() {
    const paddle = paddleBounds((WIDTH - PADDLE_W) / 2);
    return {
      paddle,
      ball: ballOnPaddle(paddle),
      bricks: makeBricks(),
      score: 0,
      lives: 3,
      launched: false,
      over: false,
      won: false
    };
  }

  function movePaddle(state, x) {
    if (state.over) return state;
    const paddle = paddleBounds(x);
    const ball = state.launched ? state.ball : ballOnPaddle(paddle);
    return { ...state, paddle, ball };
  }

  function launch(state) {
    if (state.over || state.launched) return state;
    return { ...state, launched: true, ball: { ...state.ball, vx: 2.6, vy: -4.8 } };
  }

  function hitBrick(ball, brick) {
    const nearestX = Math.max(brick.x, Math.min(ball.x, brick.x + brick.w));
    const nearestY = Math.max(brick.y, Math.min(ball.y, brick.y + brick.h));
    const dx = ball.x - nearestX;
    const dy = ball.y - nearestY;
    if (dx * dx + dy * dy > ball.r * ball.r) return null;
    const overlapX = ball.r - Math.abs(ball.x - (brick.x + brick.w / 2)) + brick.w / 2;
    const overlapY = ball.r - Math.abs(ball.y - (brick.y + brick.h / 2)) + brick.h / 2;
    if (overlapX < overlapY) {
      ball.vx = ball.x < brick.x + brick.w / 2 ? -Math.abs(ball.vx) : Math.abs(ball.vx);
      ball.x += ball.vx > 0 ? overlapX : -overlapX;
    } else {
      ball.vy = ball.y < brick.y + brick.h / 2 ? -Math.abs(ball.vy) : Math.abs(ball.vy);
      ball.y += ball.vy > 0 ? overlapY : -overlapY;
    }
    return brick;
  }

  function step(state) {
    if (state.over || !state.launched) return state;
    const ball = { ...state.ball };
    const paddle = state.paddle;
    let score = state.score;
    const bricks = state.bricks.map((brick) => ({ ...brick }));

    ball.x += ball.vx;
    ball.y += ball.vy;

    if (ball.x < ball.r + 8) { ball.x = ball.r + 8; ball.vx = Math.abs(ball.vx); }
    if (ball.x > WIDTH - ball.r - 8) { ball.x = WIDTH - ball.r - 8; ball.vx = -Math.abs(ball.vx); }
    if (ball.y < ball.r + 8) { ball.y = ball.r + 8; ball.vy = Math.abs(ball.vy); }

    if (ball.vy > 0 && ball.y + ball.r >= paddle.y && ball.y - ball.r <= paddle.y + paddle.h && ball.x >= paddle.x - ball.r && ball.x <= paddle.x + paddle.w + ball.r) {
      const offset = (ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2);
      const speed = Math.min(7.2, Math.hypot(ball.vx, ball.vy) + 0.08);
      ball.vx = Math.max(-5.4, Math.min(5.4, offset * 5.2));
      if (Math.abs(ball.vx) < 1.6) ball.vx = ball.vx < 0 || offset < 0 ? -1.6 : 1.6;
      ball.vy = -Math.sqrt(Math.max(8, speed * speed - ball.vx * ball.vx));
      ball.y = paddle.y - ball.r - 0.5;
    }

    if (Math.abs(ball.vx) < 1.2) ball.vx = ball.vx <= 0 ? -1.2 : 1.2;

    for (const brick of bricks) {
      if (!brick.alive) continue;
      if (hitBrick(ball, brick)) {
        brick.alive = false;
        score += brick.points;
        break;
      }
    }

    if (ball.y - ball.r > HEIGHT) {
      const lives = state.lives - 1;
      if (lives <= 0) {
        return { ...state, ball, bricks, score, lives: 0, launched: false, over: true, won: false };
      }
      const nextPaddle = paddleBounds(paddle.x);
      return { ...state, paddle: nextPaddle, ball: ballOnPaddle(nextPaddle), bricks, score, lives, launched: false };
    }

    const won = bricks.every((brick) => !brick.alive);
    return { ...state, ball, bricks, score, launched: !won, over: won, won };
  }

  const api = {
    WIDTH, HEIGHT, PADDLE_W, PADDLE_H, PADDLE_Y, BALL_R, BRICK_ROWS, BRICK_COLS,
    createGame, movePaddle, launch, step
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.BreakoutGame = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
