const assert = require("node:assert/strict");
const game = require("../js/mole-logic.js");

{
  const state = game.createGame(() => 0);
  assert.equal(state.holes.length, 9);
  assert.equal(state.score, 0);
  assert.equal(state.running, false);
  assert.equal(state.over, false);
  assert.equal(state.ticks, game.GAME_TICKS);
  assert.equal(game.step(state).ticks, game.GAME_TICKS);
  assert.equal(game.whack(state, 0).score, 0);
}

{
  const started = game.start(game.createGame(() => 0));
  assert.equal(started.running, true);
  let state = started;
  for (let i = 0; i < 4; i += 1) state = game.step(state);
  assert.equal(state.active, 0);
  assert.equal(state.holes[0], 1);
}

{
  let state = game.start(game.createGame(() => 0));
  for (let i = 0; i < 4; i += 1) state = game.step(state);
  const hit = game.whack(state, 0);
  assert.equal(hit.score, 1);
  assert.equal(hit.active, -1);
  assert.equal(hit.holes[0], 0);
  assert.equal(game.whack(hit, 0).score, 1);
}

{
  let state = game.start(game.createGame(() => 0));
  for (let i = 0; i < 4; i += 1) state = game.step(state);
  const show = state.show;
  for (let i = 0; i < show; i += 1) state = game.step(state);
  assert.equal(state.misses, 1);
  assert.equal(state.active, -1);
  assert.equal(state.holes[0], 0);
}

{
  let state = game.start(game.createGame(() => 0.99));
  state = { ...state, ticks: 1, wait: 99, active: -1 };
  state = game.step(state);
  assert.equal(state.over, true);
  assert.equal(state.running, false);
  assert.equal(state.ticks, 0);
  const restarted = game.start(state);
  assert.equal(restarted.running, true);
  assert.equal(restarted.score, 0);
  assert.equal(restarted.ticks, game.GAME_TICKS);
}

console.log("mole logic tests passed");
