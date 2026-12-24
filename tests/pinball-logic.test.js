const assert = require("node:assert/strict");
const pinball = require("../js/pinball-logic.js");

{
  const state = pinball.createGame();
  assert.equal(state.lives, 3);
  assert.equal(state.ball.launched, false);
  assert.equal(pinball.launch(state).ball.launched, true);
}

{
  const state = { ...pinball.createGame(), ball: { x: 115, y: 360, vx: 0, vy: 12, r: 9, launched: true } };
  const next = pinball.step(state);
  assert.ok(next.ball.vy < 0);
}

{
  const state = { ...pinball.createGame(), ball: { x: 210, y: 690, vx: 0, vy: 5, r: 9, launched: true } };
  const next = pinball.step(state);
  assert.equal(next.lives, 2);
  assert.equal(next.ball.launched, false);
}

{
  const left = pinball.flipperSegment(pinball.FLIPPERS[0], false);
  const right = pinball.flipperSegment(pinball.FLIPPERS[1], false);
  assert.ok(left.x2 > left.x1);
  assert.ok(right.x2 < right.x1);
  assert.ok(Math.abs((left.x2 + right.x2) / 2 - 210) < 20);
}

{
  const state = { ...pinball.createGame(), left: true, ball: { x: 140, y: 500, vx: 0, vy: 4, r: 9, launched: true } };
  let next = state;
  for (let i = 0; i < 12; i++) next = pinball.step(next);
  assert.ok(next.ball.vy < 0);
}

{
  const state = { ...pinball.createGame(), right: true, ball: { x: 280, y: 500, vx: 0, vy: 4, r: 9, launched: true } };
  let next = state;
  for (let i = 0; i < 12; i++) next = pinball.step(next);
  assert.ok(next.ball.vy < 0);
}

{
  const state = { ...pinball.createGame(), ball: { x: 210, y: 540, vx: 0, vy: 5, r: 9, launched: true } };
  const next = pinball.step(state);
  assert.ok(next.ball.vy > 0);
}

{
  let state = pinball.launch(pinball.createGame());
  let entered = false;
  for (let i = 0; i < 90; i++) {
    state = pinball.step(state);
    if (state.ball.launched && state.ball.x < 350) entered = true;
    if (!state.ball.launched) break;
  }
  assert.equal(entered, true);
}

{
  const state = { ...pinball.createGame(), ball: { x: 300, y: 480, vx: 0, vy: 4, r: 9, launched: true } };
  let next = state;
  let bounced = false;
  for (let i = 0; i < 28; i++) {
    next = pinball.step(next);
    if (next.ball.launched && next.ball.vy < 0) bounced = true;
  }
  assert.equal(next.ball.launched, true);
  assert.equal(bounced, true);
}

{
  const state = { ...pinball.createGame(), ball: { x: 150, y: 500, vx: 0, vy: 4, r: 9, launched: true } };
  let next = state;
  let bounced = false;
  for (let i = 0; i < 28; i++) {
    next = pinball.step(next);
    if (next.ball.launched && next.ball.vy < 0) bounced = true;
  }
  assert.equal(next.ball.launched, true);
  assert.equal(bounced, true);
}

{
  const state = { ...pinball.createGame(), ball: { x: 340, y: 300, vx: 14, vy: 1, r: 9, launched: true } };
  let next = state;
  for (let i = 0; i < 12; i++) next = pinball.step(next);
  assert.equal(next.ball.launched, true);
  assert.ok(next.ball.x < pinball.LANE.x);
}

{
  const state = { ...pinball.createGame(), ball: { x: 40, y: 540, vx: 0, vy: 6, r: 9, launched: true } };
  let next = state;
  let bounced = false;
  for (let i = 0; i < 24; i++) {
    next = pinball.step(next);
    if (next.ball.launched && next.ball.vy < 0) bounced = true;
  }
  assert.equal(next.ball.launched, true);
  assert.equal(bounced, true);
}

{
  for (const x of [190, 230]) {
    const state = { ...pinball.createGame(), ball: { x, y: 540, vx: 0, vy: 6, r: 9, launched: true } };
    let next = state;
    let bounced = false;
    for (let i = 0; i < 24; i++) {
      next = pinball.step(next);
      if (next.ball.launched && next.ball.vy < 0) bounced = true;
    }
    assert.equal(next.ball.launched, true);
    assert.equal(bounced, true);
  }
}

console.log("pinball logic tests passed");
