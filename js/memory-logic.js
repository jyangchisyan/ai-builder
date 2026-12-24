(function (root) {
  const PAIRS = ["日", "月", "星", "山", "水", "花", "鳥", "魚"];
  const SIZE = 16;

  function shuffle(items, random) {
    const next = items.slice();
    for (let i = next.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      const swap = next[i];
      next[i] = next[j];
      next[j] = swap;
    }
    return next;
  }

  function cloneCards(cards) {
    return cards.map((card) => ({ ...card }));
  }

  function createGame(random = Math.random) {
    const values = shuffle(PAIRS.concat(PAIRS), random);
    return {
      cards: values.map((value, index) => ({
        id: index,
        value,
        flipped: false,
        matched: false
      })),
      open: [],
      moves: 0,
      matched: 0,
      locked: false,
      won: false
    };
  }

  function flip(state, index) {
    if (state.won || state.locked) return state;
    const current = state.cards[index];
    if (!current || current.flipped || current.matched) return state;

    const cards = cloneCards(state.cards);
    cards[index] = { ...cards[index], flipped: true };
    const open = state.open.concat(index);
    if (open.length < 2) {
      return { ...state, cards, open };
    }

    const moves = state.moves + 1;
    const first = cards[open[0]];
    const second = cards[open[1]];
    if (first.value === second.value) {
      cards[open[0]] = { ...first, matched: true };
      cards[open[1]] = { ...second, matched: true };
      const matched = state.matched + 1;
      return {
        ...state,
        cards,
        open: [],
        moves,
        matched,
        locked: false,
        won: matched === PAIRS.length
      };
    }

    return { ...state, cards, open, moves, locked: true };
  }

  function hideMismatch(state) {
    if (!state.locked || state.open.length !== 2) return state;
    const cards = cloneCards(state.cards).map((card, index) => (
      state.open.includes(index) ? { ...card, flipped: false } : card
    ));
    return { ...state, cards, open: [], locked: false };
  }

  const api = { PAIRS, SIZE, createGame, flip, hideMismatch };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.MemoryMatch = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
