# HANDOFF

## 目標

- 目標：完成可玩的 1024、貪吃蛇、彈珠台、打磚塊、星際閃避、記憶翻牌與打地鼠小遊戲。

## 進行中

| 負責人 | 負責路徑 | 分支 | 狀態 | 下一步 |
| --- | --- | --- | --- | --- |
| Grok | `HANDOFF.md`、`README.md`、`.github/workflows/play-games.yml`、`tests/play-games.js` | `main` | 打地鼠已提交 | 提交 README／CI／HANDOFF，然後推送 |

## 共用鎖

- 目前持有者：Grok
- 鎖住的檔案：`HANDOFF.md`、`README.md`、`.github/workflows/play-games.yml`、`tests/play-games.js`

## 進度

- 已完成：新增打地鼠並提交為 `fce28ac`。首頁可進入這款遊戲。README 與 Play games Action 已改成七款遊戲。本機邏輯測試、play-games 與桌面／手機檢查已通過。
- 未完成：README、Play games Action 與 HANDOFF 尚未提交。尚未推送。GitHub Pages 仍只涵蓋原本六款遊戲。
- 改過的檔案：`index.html`、`mole.html`、`mole.css`、`js/mole-logic.js`、`js/mole-app.js`、`tests/mole-logic.test.js`、`README.md`、`.github/workflows/play-games.yml`、`tests/play-games.js`、`HANDOFF.md`
- 跑過的檢查與結果：
  - 分支 `main`，打地鼠提交 `fce28ac`，尚未推送。工作區還有未提交的 README、CI 與 HANDOFF 變更。
  - `node tests/logic.test.js`、`node tests/snake-logic.test.js`、`node tests/pinball-logic.test.js`、`node tests/breakout-logic.test.js`、`node tests/star-dodge-logic.test.js`、`node tests/memory-logic.test.js`、`node tests/mole-logic.test.js` 皆通過。
  - 本機 `NODE_PATH=/tmp/play-games-ci/node_modules node tests/play-games.js` 通過，輸出 `1024 played`、`snake played`、`pinball played`、`breakout played`、`star dodge played`、`memory played`、`mole played`、`play games passed`。
  - 本機 `/`、`/mole.html`、`/mole.css`、`/js/mole-logic.js`、`/js/mole-app.js`、`/snake.html`、`/pinball.html`、`/breakout.html`、`/star-dodge.html`、`/memory.html` 皆為 HTTP 200。
  - 桌面 1280×900：首頁有「打地鼠」，1024 可移動。打地鼠按開始後點中得分 1。重來回到分數 0、秒數 30。回遊戲大廳回到 1024。
  - 手機 390×844：首頁入口與打地鼠棋盤都在畫面內。點中冒出的地鼠可以得分。
- 下一步：提交 README、Play games Action 與 HANDOFF，然後推到 `origin/main`。
- 交出的一方：Grok
