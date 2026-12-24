const assert = require("node:assert/strict");
const game = require("../js/star-dodge-logic.js");

{
  const initial = game.createGame(() => 0.5);
  assert.equal(initial.lives, 3);
  assert.equal(initial.score, 0);
  assert.equal(initial.running, false);
  assert.equal(game.step(initial, 1).frame, 0);
}

{
  const initial = game.start(game.createGame(() => 0.5));
  const next = game.step(initial, -1);
  assert.equal(next.frame, 1);
  assert.equal(next.score, 1);
  assert.ok(next.ship.x < initial.ship.x);
}

{
  const state = { ...game.createGame(() => 0.5), running: true, rocks: [{ x: 210, y: 582, r: 14, speed: 2 }] };
  const next = game.step(state);
  assert.equal(next.lives, 2);
  assert.equal(next.rocks.length, 0);
}

{
  const state = { ...game.createGame(() => 0.5), running: true, lives: 1, rocks: [{ x: 210, y: 582, r: 14, speed: 2 }] };
  const next = game.step(state);
  assert.equal(next.over, true);
  assert.equal(next.running, false);
}

console.log("star dodge logic tests passed");
