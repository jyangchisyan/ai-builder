(function (root) {
  const WIDTH = 420;
  const HEIGHT = 640;

  function createGame(random = Math.random) {
    return { ship: { x: WIDTH / 2, y: HEIGHT - 58, r: 17 }, rocks: [], score: 0, lives: 3, frame: 0, running: false, over: false, random };
  }

  function start(state) {
    if (state.over) return createGame(state.random);
    return { ...state, running: true };
  }

  function step(state, direction = 0) {
    if (!state.running || state.over) return state;
    const frame = state.frame + 1;
    const ship = { ...state.ship, x: Math.max(22, Math.min(WIDTH - 22, state.ship.x + direction * 5.5)) };
    const rocks = state.rocks.map((rock) => ({ ...rock, y: rock.y + rock.speed }));
    const spawnEvery = Math.max(14, 38 - Math.floor(state.score / 140));
    if (frame % spawnEvery === 0) rocks.push({ x: 18 + state.random() * (WIDTH - 36), y: -20, r: 10 + state.random() * 13, speed: 2.4 + Math.min(4, state.score / 500) + state.random() * 1.7 });
    let lives = state.lives;
    const survivors = [];
    for (const rock of rocks) {
      if (Math.hypot(rock.x - ship.x, rock.y - ship.y) < rock.r + ship.r - 2) lives -= 1;
      else if (rock.y - rock.r < HEIGHT) survivors.push(rock);
    }
    const score = state.score + 1;
    return { ...state, ship, rocks: survivors, score, lives, frame, running: lives > 0, over: lives <= 0 };
  }

  const api = { WIDTH, HEIGHT, createGame, start, step };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.StarDodge = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
