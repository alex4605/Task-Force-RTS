# 給 AI 助手的專案守則

Task Force RTS：React 19 + TypeScript + Vite 的即時戰略遊戲，Canvas 2D 繪圖，純前端、沒有伺服器。
使用者以中文（台灣）溝通；遊戲內文字用繁體中文，程式碼註解用英文。

## 完成的定義

1. `npm run check` 全部通過（型別 → 防護檢查 → 測試 → 建置 → 檔案大小）。開發中用 `npm run check:fast`（數秒）。
2. 修 bug：先寫一個會失敗的測試，再修。
3. 改到畫面或操作：在瀏覽器實際打開看過，不能只靠型別檢查。
4. 如實回報：哪些驗證過、哪些沒有。

檢查沒過就修正原因。**不可以**刪測試、加 `.skip`、加 `any` / `@ts-ignore`、放寬 `guard-baseline.json`、或用 `--no-verify`。標準真的需要調整時，說明理由請使用者決定。

## 改動範圍

- 只做被要求的事。順手發現的問題寫在回覆裡，不要一起改。
- 遊戲數值（傷害、射程、造價、冷卻、生成間隔）屬於平衡設計，沒有被要求就不要動。單位與裝備要符合該年代史實。
- 不新增套件；真的需要先問。
- 一次一個主題、小步提交。重構與改行為分開提交。

## 程式放哪裡

- `src/game/engine.ts`（2.2 萬行）與 `procedural.ts` 已經太大，**只減不增**。新系統一律開新模組，由引擎呼叫；參考 `sof.ts`、`asw.ts`、`economy.ts`、`allied/alliedOps.ts`。
- 新檔案上限 800 行。
- `src/game/` 不可以 import React，也不可以在模組頂層或 `update()` 路徑使用 `window` / `document`：測試會在 Node 裡跑整個引擎。繪圖只放在 `src/game/render/`。
- 動手前先搜尋有沒有現成的：`dist`、`nearestTo`（procedural.ts）、`requiredDepth`（naval/draft.ts）、`shipMapSpeed`（speedScale.ts）。

## 引擎的規則

- 每幀呼叫 `engine.update(dt)`，所有計時都乘 `dt`；不要用 `setTimeout`，延遲動作用 `scheduledActions`。
- 引擎物件是可變的，React 每 120 ms 取一次快照。改了島嶼／設施要 `islandsVersion++`，改了戰報要走 `addCombatLog`。
- 換關時狀態在 `loadSector` 重設。新增的引擎欄位**一定**要在那裡清空，否則會帶到下一局。
- 引擎的所有欄位都會進存檔（`src/game/save/`），只能放純資料、`Map`、`Set`；放函式或類別實例會讓存檔失敗。`scheduledActions` 不會存，超過幾秒的延遲要改用計時欄位。改變地圖生成會讓舊的戰鬥存檔失效；改變存檔格式要提高 `SAVE_VERSION`。
- 地圖每局隨機（`mapLayout.ts` 依 `engine.mapSeed` 決定島嶼與艦隊位置）。不要寫死島嶼附近的座標，要從 `islands` 或 `installations` 取位置。
- 每幀執行的程式碼：先做便宜的判斷（冷卻、距離平方），再做昂貴的（視線、A*、多邊形）。A* 必須節流。會成長的陣列要有清除條件。
- 地圖深度格是 40 單位，導航格是 110 單位；兩者不一致時船會卡住，改航行邏輯後要跑 `npx vitest run tests/eras -t stuck`。
- 新增單位要同時補：型別（`types/game.ts`）、數值、增援選單、繪圖、圖鑑。`Record<型別, …>` 的編譯錯誤會提醒缺哪些，不要用 `Partial` 或 `as` 繞過。

## 指令

| 指令 | 用途 |
|---|---|
| `npm run dev` | 開發伺服器（http://localhost:3000） |
| `npm run check:fast` | 型別 + 防護檢查 |
| `npm test` | 五個時代的模擬、繪圖、航行、資料表與畫面測試（約 1.5 分鐘） |
| `npx vitest run tests/eras/era3.test.ts` | 只測一個時代 |
| `npm run check` | 全部，等同 CI |
| `npm run guard -- --tighten` | 檔案變小後收緊上限 |

開發版可在瀏覽器主控台使用 `__engine` 與 `__camera({x, y})`。

推送到 `main` 會自動發佈到 GitHub Pages，請在分支上工作。
