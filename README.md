# ai-builder

七款可直接在瀏覽器遊玩的靜態小遊戲：1024、貪吃蛇、彈珠台、打磚塊、星際閃避、記憶翻牌、打地鼠。不需安裝套件，用本機靜態伺服器開啟即可。

線上遊玩：https://jyangchisyan.github.io/ai-builder/

![Play games](https://github.com/jyangchisyan/ai-builder/actions/workflows/play-games.yml/badge.svg)

## 遊戲

| 遊戲 | 頁面 | 玩法 |
| --- | --- | --- |
| 1024 | `index.html` | 4×4 棋盤。方向鍵或 WASD 移動，相同數字合成下一階。合成 1024 即過關，可選擇繼續。手機可在棋盤上滑動。 |
| 貪吃蛇 | `snake.html` | 20×20 棋盤。按開始後用方向鍵或 WASD 移動，吃到果實得 10 分。撞牆或撞到自己結束。手機可在棋盤上滑動。 |
| 彈珠台 | `pinball.html` | 空白鍵發射。`←` `→` 或 `A` `D` 控制左右擋板。手機點畫面左半或右半會發射並抬起對應擋板。共 3 球。 |
| 打磚塊 | `breakout.html` | `←` `→` 或 `A` `D` 移動擋板，空白鍵或點畫面發球。手機可拖曳擋板。清完 40 塊磚過關，共 3 球。 |
| 星際閃避 | `star-dodge.html` | 空白鍵或點畫面開始。`←` `→` 或 `A` `D` 左右移動飛船，躲開落下的隕石。手機可拖曳飛船。共 3 層護盾，撐越久分數越高。 |
| 記憶翻牌 | `memory.html` | 4×4 共 16 張牌。點兩張找出相同圖案。配對成功會留著，沒配對會蓋回去。八組都找到即過關，並記下最少步數。 |
| 打地鼠 | `mole.html` | 3×3 共 9 個洞。按開始後三十秒內，地鼠冒出來就點下去。打中得分，漏掉會記一次。分數越高，地鼠出現越快。並記下最高分。 |

首頁 `index.html` 可連到另外六款遊戲。各遊戲頁都有回到 1024 的連結。

## GitHub Pages

- 1024：https://jyangchisyan.github.io/ai-builder/
- 貪吃蛇：https://jyangchisyan.github.io/ai-builder/snake.html
- 彈珠台：https://jyangchisyan.github.io/ai-builder/pinball.html
- 打磚塊：https://jyangchisyan.github.io/ai-builder/breakout.html
- 星際閃避：https://jyangchisyan.github.io/ai-builder/star-dodge.html
- 記憶翻牌：https://jyangchisyan.github.io/ai-builder/memory.html
- 打地鼠：https://jyangchisyan.github.io/ai-builder/mole.html

## 本機執行

需要 Python 3。在專案根目錄執行：

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

然後開啟：

- 1024：http://127.0.0.1:8765/
- 貪吃蛇：http://127.0.0.1:8765/snake.html
- 彈珠台：http://127.0.0.1:8765/pinball.html
- 打磚塊：http://127.0.0.1:8765/breakout.html
- 星際閃避：http://127.0.0.1:8765/star-dodge.html
- 記憶翻牌：http://127.0.0.1:8765/memory.html
- 打地鼠：http://127.0.0.1:8765/mole.html

## 測試

需要 Node.js。邏輯測試不依賴額外套件：

```bash
node tests/logic.test.js
node tests/snake-logic.test.js
node tests/pinball-logic.test.js
node tests/breakout-logic.test.js
node tests/star-dodge-logic.test.js
node tests/memory-logic.test.js
node tests/mole-logic.test.js
```

通過時會分別印出 `logic tests passed`、`snake logic tests passed`、`pinball logic tests passed`、`breakout logic tests passed`、`star dodge logic tests passed`、`memory logic tests passed`、`mole logic tests passed`。

## GitHub Actions

`.github/workflows/play-games.yml` 會在 push 與 pull request 時啟動靜態伺服器，用 Chromium 打開七款遊戲並實際操作：1024 移動棋盤、貪吃蛇開始並移動、彈珠台發射、打磚塊發球、星際閃避開始並移動飛船、記憶翻牌翻開兩張牌、打地鼠開始並點中冒出的地鼠。

## 檔案

- 畫面：`index.html`、`snake.html`、`pinball.html`、`breakout.html`、`star-dodge.html`、`memory.html`、`mole.html` 與對應 CSS
- 邏輯與操作：`js/`
- 測試：`tests/`
