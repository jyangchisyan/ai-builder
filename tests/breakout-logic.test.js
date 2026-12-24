const assert = require("node:assert/strict");
const breakout = require("../js/breakout-logic.js");

{
  const state = breakout.createGame();
  assert.equal(state.lives, 3);
  assert.equal(state.score, 0);
  assert.equal(state.launched, false);
  assert.equal(state.bricks.length, 40);
  assert.equal(state.bricks.every((brick) => brick.alive), true);
}

{
  const launched = breakout.launch(breakout.createGame());
  assert.equal(launched.launched, true);
  assert.ok(launched.ball.vy < 0);
}

{
  const state = breakout.movePaddle(breakout.createGame(), -40);
  assert.equal(state.paddle.x, 8);
  const right = breakout.movePaddle(breakout.createGame(), 999);
  assert.equal(right.paddle.x, breakout.WIDTH - 8 - breakout.PADDLE_W);
}

{
  const state = {
    ...breakout.createGame(),
    launched: true,
    ball: { x: 16, y: 240, vx: -4, vy: 0, r: 7 }
  };
  const next = breakout.step(state);
  assert.ok(next.ball.vx > 0);
  assert.ok(next.ball.x >= 15);
}

{
  const state = breakout.createGame();
  const brick = state.bricks[0];
  const next = breakout.step({
    ...state,
    launched: true,
    ball: { x: brick.x + brick.w / 2, y: brick.y + brick.h + 6, vx: 0, vy: -4, r: 7 }
  });
  assert.equal(next.bricks[0].alive, false);
  assert.equal(next.score, brick.points);
  assert.ok(next.ball.vy > 0);
}

{
  let state = {
    ...breakout.createGame(),
    launched: true,
    ball: { x: 210, y: 560, vx: 0, vy: 5, r: 7 }
  };
  for (let i = 0; i < 4; i++) state = breakout.step(state);
  assert.equal(state.lives, 2);
  assert.equal(state.launched, false);
  assert.equal(state.over, false);
}

{
  let state = {
    ...breakout.createGame(),
    lives: 1,
    launched: true,
    ball: { x: 210, y: 560, vx: 0, vy: 5, r: 7 }
  };
  for (let i = 0; i < 4; i++) state = breakout.step(state);
  assert.equal(state.lives, 0);
  assert.equal(state.over, true);
}

{
  const state = breakout.createGame();
  const bricks = state.bricks.map((brick, index) => ({ ...brick, alive: index === 0 }));
  const brick = bricks[0];
  const next = breakout.step({
    ...state,
    bricks,
    launched: true,
    ball: { x: brick.x + brick.w / 2, y: brick.y + brick.h + 6, vx: 0, vy: -4, r: 7 }
  });
  assert.equal(next.won, true);
  assert.equal(next.over, true);
}

{
  let state = breakout.launch(breakout.createGame());
  for (let i = 0; i < 400; i++) {
    state = breakout.movePaddle(state, state.ball.x - state.paddle.w / 2);
    state = breakout.step(state);
    if (!state.launched && !state.over) state = breakout.launch(state);
  }
  assert.ok(state.score >= 100);
  assert.ok(Math.abs(state.ball.vx) >= 1.2);
}

console.log("breakout logic tests passed");
