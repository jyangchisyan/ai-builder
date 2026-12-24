(function (root) {
  const SIZE = 20;
  const START = [{ x: 9, y: 10 }, { x: 8, y: 10 }, { x: 7, y: 10 }];
  const VECTORS = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };

  function same(a, b) { return a.x === b.x && a.y === b.y; }
  function spawnFood(snake, random = Math.random) {
    const free = [];
    for (let y = 0; y < SIZE; y += 1) for (let x = 0; x < SIZE; x += 1) {
      const cell = { x, y };
      if (!snake.some((part) => same(part, cell))) free.push(cell);
    }
    if (!free.length) return null;
    return { ...free[Math.floor(random() * free.length)] };
  }

  function createGame(random = Math.random) {
    const snake = START.map((cell) => ({ ...cell }));
    return { snake, direction: "right", food: spawnFood(snake, random), score: 0, over: false, won: false };
  }

  function tick(state, direction = state.direction, random = Math.random) {
    if (state.over || state.won) return { ...state, moved: false };
    const vector = VECTORS[direction] || VECTORS[state.direction];
    const current = VECTORS[state.direction];
    const nextDirection = vector.x + current.x === 0 && vector.y + current.y === 0 ? state.direction : direction;
    const step = VECTORS[nextDirection];
    const head = { x: state.snake[0].x + step.x, y: state.snake[0].y + step.y };
    const eating = state.food && same(head, state.food);
    const body = eating ? state.snake : state.snake.slice(0, -1);
    const hit = head.x < 0 || head.y < 0 || head.x >= SIZE || head.y >= SIZE || body.some((part) => same(part, head));
    if (hit) return { ...state, direction: nextDirection, over: true, moved: true };
    const snake = [head, ...(eating ? state.snake : state.snake.slice(0, -1))];
    const won = snake.length === SIZE * SIZE;
    return { snake, direction: nextDirection, food: eating && !won ? spawnFood(snake, random) : state.food, score: state.score + (eating ? 10 : 0), over: false, won, moved: true };
  }

  const api = { SIZE, createGame, spawnFood, tick };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SnakeGame = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
