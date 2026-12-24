const assert = require("node:assert/strict");
const game = require("../js/memory-logic.js");

function sequence(values) {
  let index = 0;
  return () => {
    const value = values[index % values.length];
    index += 1;
    return value;
  };
}

{
  const state = game.createGame(() => 0);
  assert.equal(state.cards.length, 16);
  assert.equal(state.moves, 0);
  assert.equal(state.matched, 0);
  assert.equal(state.won, false);
  const counts = {};
  state.cards.forEach((card) => {
    counts[card.value] = (counts[card.value] || 0) + 1;
    assert.equal(card.flipped, false);
    assert.equal(card.matched, false);
  });
  game.PAIRS.forEach((pair) => assert.equal(counts[pair], 2));
}

{
  const state = game.createGame(sequence([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]));
  const first = game.flip(state, 0);
  assert.equal(first.cards[0].flipped, true);
  assert.deepEqual(first.open, [0]);
  const again = game.flip(first, 0);
  assert.equal(again, first);
}

{
  const state = {
    cards: [
      { id: 0, value: "日", flipped: false, matched: false },
      { id: 1, value: "日", flipped: false, matched: false },
      { id: 2, value: "月", flipped: false, matched: false }
    ],
    open: [],
    moves: 0,
    matched: 0,
    locked: false,
    won: false
  };
  const opened = game.flip(game.flip(state, 0), 1);
  assert.equal(opened.moves, 1);
  assert.equal(opened.matched, 1);
  assert.equal(opened.cards[0].matched, true);
  assert.equal(opened.cards[1].matched, true);
  assert.equal(opened.locked, false);
}

{
  const state = {
    cards: [
      { id: 0, value: "日", flipped: false, matched: false },
      { id: 1, value: "月", flipped: false, matched: false }
    ],
    open: [],
    moves: 0,
    matched: 0,
    locked: false,
    won: false
  };
  const mismatch = game.flip(game.flip(state, 0), 1);
  assert.equal(mismatch.moves, 1);
  assert.equal(mismatch.locked, true);
  assert.equal(game.flip(mismatch, 0), mismatch);
  const hidden = game.hideMismatch(mismatch);
  assert.equal(hidden.locked, false);
  assert.equal(hidden.cards[0].flipped, false);
  assert.equal(hidden.cards[1].flipped, false);
  assert.deepEqual(hidden.open, []);
}

{
  const cards = [];
  for (let i = 0; i < 8; i += 1) {
    cards.push({ id: i * 2, value: game.PAIRS[i], flipped: false, matched: false });
    cards.push({ id: i * 2 + 1, value: game.PAIRS[i], flipped: false, matched: false });
  }
  let state = { cards, open: [], moves: 0, matched: 0, locked: false, won: false };
  for (let i = 0; i < 8; i += 1) {
    state = game.flip(state, i * 2);
    state = game.flip(state, i * 2 + 1);
  }
  assert.equal(state.matched, 8);
  assert.equal(state.moves, 8);
  assert.equal(state.won, true);
  assert.equal(game.flip(state, 0), state);
}

console.log("memory logic tests passed");
