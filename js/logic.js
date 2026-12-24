(function (root) {
  const SIZE = 4;
  const WIN_VALUE = 1024;

  function emptyBoard() {
    return Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
  }

  function cloneBoard(board) {
    return board.map((row) => row.slice());
  }

  function boardsEqual(a, b) {
    for (let r = 0; r < SIZE; r += 1) {
      for (let c = 0; c < SIZE; c += 1) {
        if (a[r][c] !== b[r][c]) return false;
      }
    }
    return true;
  }

  function emptyCells(board) {
    const cells = [];
    for (let r = 0; r < SIZE; r += 1) {
      for (let c = 0; c < SIZE; c += 1) {
        if (board[r][c] === 0) cells.push([r, c]);
      }
    }
    return cells;
  }

  function slideLine(line) {
    const values = line.filter((value) => value !== 0);
    const merged = [];
    let scoreGain = 0;

    for (let i = 0; i < values.length; i += 1) {
      if (values[i] === values[i + 1]) {
        const next = values[i] * 2;
        merged.push(next);
        scoreGain += next;
        i += 1;
      } else {
        merged.push(values[i]);
      }
    }

    while (merged.length < SIZE) merged.push(0);
    return { line: merged, scoreGain };
  }

  function readLine(board, direction, index) {
    const line = [];
    for (let i = 0; i < SIZE; i += 1) {
      if (direction === "left") line.push(board[index][i]);
      if (direction === "right") line.push(board[index][SIZE - 1 - i]);
      if (direction === "up") line.push(board[i][index]);
      if (direction === "down") line.push(board[SIZE - 1 - i][index]);
    }
    return line;
  }

  function writeLine(board, direction, index, line) {
    for (let i = 0; i < SIZE; i += 1) {
      if (direction === "left") board[index][i] = line[i];
      if (direction === "right") board[index][SIZE - 1 - i] = line[i];
      if (direction === "up") board[i][index] = line[i];
      if (direction === "down") board[SIZE - 1 - i][index] = line[i];
    }
  }

  function move(board, direction) {
    const next = cloneBoard(board);
    let scoreGain = 0;

    for (let index = 0; index < SIZE; index += 1) {
      const slid = slideLine(readLine(next, direction, index));
      writeLine(next, direction, index, slid.line);
      scoreGain += slid.scoreGain;
    }

    return {
      board: next,
      scoreGain,
      moved: !boardsEqual(board, next),
    };
  }

  function spawn(board, random = Math.random) {
    const cells = emptyCells(board);
    if (cells.length === 0) return { board: cloneBoard(board), spawned: null };

    const [row, col] = cells[Math.floor(random() * cells.length)];
    const value = random() < 0.9 ? 2 : 4;
    const next = cloneBoard(board);
    next[row][col] = value;
    return { board: next, spawned: { row, col, value } };
  }

  function hasWon(board) {
    return board.some((row) => row.some((value) => value >= WIN_VALUE));
  }

  function canMove(board) {
    if (emptyCells(board).length > 0) return true;

    for (let r = 0; r < SIZE; r += 1) {
      for (let c = 0; c < SIZE; c += 1) {
        const value = board[r][c];
        if (c + 1 < SIZE && board[r][c + 1] === value) return true;
        if (r + 1 < SIZE && board[r + 1][c] === value) return true;
      }
    }
    return false;
  }

  function createGame(random = Math.random) {
    let board = emptyBoard();
    board = spawn(board, random).board;
    board = spawn(board, random).board;
    return {
      board,
      score: 0,
      won: false,
      over: false,
      keepGoing: false,
    };
  }

  function applyMove(state, direction, random = Math.random) {
    if (state.over) return { ...state, moved: false };
    if (state.won && !state.keepGoing) return { ...state, moved: false };

    const result = move(state.board, direction);
    if (!result.moved) return { ...state, moved: false };

    const spawned = spawn(result.board, random);
    const next = {
      board: spawned.board,
      score: state.score + result.scoreGain,
      won: state.won || hasWon(spawned.board),
      over: false,
      keepGoing: state.keepGoing,
      moved: true,
    };
    next.over = !canMove(next.board);
    return next;
  }

  const api = {
    SIZE,
    WIN_VALUE,
    emptyBoard,
    cloneBoard,
    slideLine,
    move,
    spawn,
    hasWon,
    canMove,
    createGame,
    applyMove,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.Game1024 = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
