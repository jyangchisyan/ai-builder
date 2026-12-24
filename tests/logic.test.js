const assert = require("node:assert/strict");
const game = require("../js/logic.js");

function board(rows) {
  return rows.map((row) => row.slice());
}

{
  const result = game.slideLine([2, 0, 2, 4]);
  assert.deepEqual(result.line, [4, 4, 0, 0]);
  assert.equal(result.scoreGain, 4);
}

{
  const result = game.slideLine([2, 2, 2, 2]);
  assert.deepEqual(result.line, [4, 4, 0, 0]);
  assert.equal(result.scoreGain, 8);
}

{
  const result = game.slideLine([4, 4, 8, 0]);
  assert.deepEqual(result.line, [8, 8, 0, 0]);
}

{
  const start = board([
    [2, 0, 2, 0],
    [4, 4, 0, 0],
    [0, 0, 0, 0],
    [2, 0, 0, 2],
  ]);
  const left = game.move(start, "left");
  assert.equal(left.moved, true);
  assert.deepEqual(left.board[0], [4, 0, 0, 0]);
  assert.deepEqual(left.board[1], [8, 0, 0, 0]);
  assert.deepEqual(left.board[3], [4, 0, 0, 0]);
  assert.equal(left.scoreGain, 16);
}

{
  const start = board([
    [2, 4, 8, 16],
    [32, 64, 128, 256],
    [2, 4, 8, 16],
    [32, 64, 128, 256],
  ]);
  const left = game.move(start, "left");
  assert.equal(left.moved, false);
}

{
  const start = board([
    [2, 0, 0, 0],
    [2, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ]);
  const up = game.move(start, "up");
  assert.deepEqual(
    up.board.map((row) => row[0]),
    [4, 0, 0, 0]
  );
}

{
  const start = game.emptyBoard();
  start[0][0] = 1024;
  assert.equal(game.hasWon(start), true);
}

{
  const full = board([
    [2, 4, 2, 4],
    [4, 2, 4, 2],
    [2, 4, 2, 4],
    [4, 2, 4, 2],
  ]);
  assert.equal(game.canMove(full), false);
}

{
  const almost = board([
    [2, 4, 2, 4],
    [4, 2, 4, 2],
    [2, 4, 2, 4],
    [4, 2, 4, 4],
  ]);
  assert.equal(game.canMove(almost), true);
}

{
  let calls = 0;
  const random = () => {
    calls += 1;
    return 0;
  };
  const state = game.createGame(random);
  const filled = state.board.flat().filter((value) => value !== 0);
  assert.equal(filled.length, 2);
  assert.equal(state.score, 0);
  assert.ok(calls >= 2);
}

{
  const state = {
    board: board([
      [2, 2, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ]),
    score: 0,
    won: false,
    over: false,
    keepGoing: false,
  };
  const next = game.applyMove(state, "left", () => 0);
  assert.equal(next.moved, true);
  assert.equal(next.score, 4);
  assert.equal(next.board[0][0], 4);
  assert.equal(next.board.flat().filter((value) => value !== 0).length, 2);
}

{
  const state = {
    board: board([
      [512, 512, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ]),
    score: 0,
    won: false,
    over: false,
    keepGoing: false,
  };
  const next = game.applyMove(state, "left", () => 0);
  assert.equal(next.board[0][0], 1024);
  assert.equal(next.won, true);
  assert.equal(next.score, 1024);
  const blocked = game.applyMove(next, "right", () => 0);
  assert.equal(blocked.moved, false);
}

{
  const state = {
    board: board([
      [2, 4, 2, 4],
      [4, 2, 4, 2],
      [2, 4, 2, 4],
      [4, 8, 0, 4],
    ]),
    score: 0,
    won: false,
    over: false,
    keepGoing: false,
  };
  const next = game.applyMove(state, "left", () => 0);
  assert.equal(next.moved, true);
  assert.deepEqual(next.board[3], [4, 8, 4, 2]);
  assert.equal(next.over, true);
}

{
  const rolls = [0, 0];
  const state = {
    board: board([
      [512, 512, 2, 4],
      [8, 16, 2, 4],
      [2, 4, 8, 16],
      [4, 2, 16, 8],
    ]),
    score: 0,
    won: false,
    over: false,
    keepGoing: false,
  };
  const next = game.applyMove(state, "left", () => rolls.shift() ?? 0);
  assert.equal(next.board[0][0], 1024);
  assert.equal(next.won, true);
  assert.equal(next.over, true);
  const continued = game.applyMove({ ...next, keepGoing: true }, "right", () => 0);
  assert.equal(continued.moved, false);
}

console.log("logic tests passed");
