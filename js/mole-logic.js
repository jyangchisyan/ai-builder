(function (root) {
  const HOLES = 9;
  const GAME_TICKS = 300;

  function nextShow(score) {
    return Math.max(6, 12 - Math.floor(score / 4));
  }

  function nextWait(score) {
    return Math.max(3, 8 - Math.floor(score / 5));
  }

  function emptyHoles() {
    return Array(HOLES).fill(0);
  }

  function createGame(random = Math.random) {
    return {
      holes: emptyHoles(),
      score: 0,
      misses: 0,
      ticks: GAME_TICKS,
      running: false,
      over: false,
      wait: 4,
      show: 0,
      active: -1,
      random
    };
  }

  function start(state) {
    if (state.running) return state;
    if (state.over) return { ...createGame(state.random), running: true };
    return { ...state, running: true };
  }

  function step(state) {
    if (!state.running || state.over) return state;

    const ticks = state.ticks - 1;
    let holes = state.holes.slice();
    let misses = state.misses;
    let active = state.active;
    let show = state.show;
    let wait = state.wait;

    if (active >= 0) {
      show -= 1;
      if (show <= 0) {
        holes[active] = 0;
        misses += 1;
        active = -1;
        wait = nextWait(state.score);
      }
    } else {
      wait -= 1;
      if (wait <= 0) {
        active = Math.min(HOLES - 1, Math.floor(state.random() * HOLES));
        holes = emptyHoles();
        holes[active] = 1;
        show = nextShow(state.score);
      }
    }

    const over = ticks <= 0;
    return {
      ...state,
      holes,
      misses,
      ticks: Math.max(0, ticks),
      running: !over,
      over,
      wait,
      show,
      active
    };
  }

  function whack(state, index) {
    if (!state.running || state.over) return state;
    if (index !== state.active || !state.holes[index]) return state;
    const holes = state.holes.slice();
    holes[index] = 0;
    const score = state.score + 1;
    return {
      ...state,
      holes,
      score,
      active: -1,
      show: 0,
      wait: nextWait(score)
    };
  }

  const api = { HOLES, GAME_TICKS, createGame, start, step, whack };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.WhackMole = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
