const { chromium } = require("playwright");

const BASE = process.env.GAME_URL || "http://127.0.0.1:8765";

function fail(message) {
  throw new Error(message);
}

async function boardText(page) {
  return page.locator("#board").innerText();
}

async function play1024(page) {
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#board .tile");
  const before = await boardText(page);
  let moved = false;
  for (const key of ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]) {
    await page.keyboard.press(key);
    if ((await boardText(page)) !== before) {
      moved = true;
      break;
    }
  }
  if (!moved) fail("1024 棋盤在按方向鍵後沒有變化");
  const tiles = await page.locator("#board .tile").count();
  if (tiles !== 16) fail("1024 棋盤不是 16 格");
  console.log("1024 played");
}

async function playSnake(page) {
  await page.goto(BASE + "/snake.html", { waitUntil: "domcontentloaded" });
  await page.click("#overlay-start");
  await page.waitForSelector("#board .head");
  const overlayHidden = await page.locator("#overlay").evaluate((el) => el.hidden);
  if (!overlayHidden) fail("貪吃蛇開始後覆蓋層仍在");
  const headIndex = async () => page.locator("#board .cell").evaluateAll((cells) => cells.findIndex((cell) => cell.classList.contains("head")));
  const before = await headIndex();
  await page.waitForTimeout(450);
  const after = await headIndex();
  if (before < 0 || after < 0 || after === before) fail("貪吃蛇開始後沒有移動");
  await page.keyboard.press("ArrowUp");
  await page.waitForTimeout(200);
  console.log("snake played");
}

async function playPinball(page) {
  await page.goto(BASE + "/pinball.html", { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#table");
  const before = await page.locator("#status").innerText();
  await page.keyboard.press("Space");
  await page.waitForFunction(() => document.getElementById("status").textContent.includes("擋板"));
  await page.keyboard.down("ArrowLeft");
  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(800);
  await page.keyboard.up("ArrowLeft");
  await page.keyboard.up("ArrowRight");
  const lives = await page.locator("#lives").innerText();
  const status = await page.locator("#status").innerText();
  if (status === before) fail("彈珠台發射後狀態沒有改變");
  if (!["1", "2", "3"].includes(lives)) fail("彈珠台球數異常：" + lives);
  console.log("pinball played");
}

async function playBreakout(page) {
  await page.goto(BASE + "/breakout.html", { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#table");
  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(250);
  await page.keyboard.up("ArrowRight");
  await page.keyboard.press("Space");
  await page.waitForFunction(() => document.getElementById("status").textContent.includes("擋板"));
  await page.waitForTimeout(1200);
  const lives = await page.locator("#lives").innerText();
  const score = Number(await page.locator("#score").innerText());
  if (!["1", "2", "3"].includes(lives)) fail("打磚塊球數異常：" + lives);
  if (Number.isNaN(score) || score < 0) fail("打磚塊分數異常");
  console.log("breakout played");
}

async function playStarDodge(page) {
  await page.goto(BASE + "/star-dodge.html", { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#field");
  const before = await page.locator("#status").innerText();
  await page.keyboard.press("Space");
  await page.waitForFunction(() => document.getElementById("status").textContent.includes("隕石"));
  await page.keyboard.down("ArrowLeft");
  await page.waitForTimeout(280);
  await page.keyboard.up("ArrowLeft");
  await page.keyboard.down("d");
  await page.waitForTimeout(280);
  await page.keyboard.up("d");
  const lives = await page.locator("#lives").innerText();
  const score = Number(await page.locator("#score").innerText());
  const status = await page.locator("#status").innerText();
  if (status === before) fail("星際閃避開始後狀態沒有改變");
  if (!["1", "2", "3"].includes(lives)) fail("星際閃避護盾異常：" + lives);
  if (Number.isNaN(score) || score <= 0) fail("星際閃避分數沒有增加");
  console.log("star dodge played");
}

async function playMemory(page) {
  await page.goto(BASE + "/memory.html", { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".memory-card");
  const cards = page.locator(".memory-card");
  if ((await cards.count()) !== 16) fail("記憶翻牌不是 16 張牌");
  await cards.nth(0).click();
  await cards.nth(1).click();
  const moves = await page.locator("#moves").innerText();
  const opened = await page.locator(".memory-card.is-open").count();
  if (moves !== "1") fail("記憶翻牌翻兩張後步數不是 1：" + moves);
  if (opened < 2) fail("記憶翻牌翻兩張後沒有翻開");
  console.log("memory played");
}

async function playMole(page) {
  await page.goto(BASE + "/mole.html", { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".mole-hole");
  const holes = page.locator(".mole-hole");
  if ((await holes.count()) !== 9) fail("打地鼠不是 9 個洞");
  await page.click("#overlay-start");
  await page.waitForSelector(".mole-hole.is-up");
  await page.locator(".mole-hole.is-up").first().click();
  const score = Number(await page.locator("#score").innerText());
  if (Number.isNaN(score) || score < 1) fail("打地鼠點中後分數沒有增加");
  console.log("mole played");
}

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  try {
    await play1024(page);
    await playSnake(page);
    await playPinball(page);
    await playBreakout(page);
    await playStarDodge(page);
    await playMemory(page);
    await playMole(page);
    console.log("play games passed");
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
