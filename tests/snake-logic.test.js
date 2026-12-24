const assert = require("node:assert/strict");
const game = require("../js/snake-logic.js");

{
  const state = game.createGame(() => 0);
  assert.equal(state.snake.length, 3);
  assert.equal(state.food.x, 0);
  assert.equal(state.food.y, 0);
}

{
  const state = { snake: [{ x: 2, y: 2 }, { x: 1, y: 2 }, { x: 0, y: 2 }], direction: "right", food: { x: 3, y: 2 }, score: 0, over: false, won: false };
  const next = game.tick(state, "right", () => 0);
  assert.equal(next.score, 10);
  assert.equal(next.snake.length, 4);
  assert.deepEqual(next.snake[0], { x: 3, y: 2 });
  assert.notDeepEqual(next.food, next.snake[0]);
}

{
  const state = { snake: [{ x: 2, y: 2 }, { x: 1, y: 2 }], direction: "right", food: { x: 9, y: 9 }, score: 0, over: false, won: false };
  const next = game.tick(state, "left", () => 0);
  assert.equal(next.direction, "right");
  assert.deepEqual(next.snake[0], { x: 3, y: 2 });
}

{
  const state = { snake: [{ x: 0, y: 0 }, { x: 0, y: 1 }], direction: "up", food: { x: 4, y: 4 }, score: 0, over: false, won: false };
  assert.equal(game.tick(state).over, true);
}

{
  const state = { snake: [{ x: 2, y: 2 }, { x: 2, y: 1 }, { x: 1, y: 1 }, { x: 1, y: 2 }], direction: "right", food: { x: 8, y: 8 }, score: 0, over: false, won: false };
  assert.equal(game.tick(state, "up").over, true);
}

console.log("snake logic tests passed");
