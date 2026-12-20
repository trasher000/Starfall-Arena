# Starfall Arena 5v5

A browser game by **404 not found** for Programming Design Lab (I) at National Chung Cheng University. One player and four computer teammates face five computer opponents.

![Warrior crossing the middle bridge](screenshots/dash.png)

## Play locally

Download the repository using **Code → Download ZIP** and extract it. Open **index.html** for English or **zh-TW.html** for Traditional Chinese in a desktop browser. Both files are self-contained. No server or game engine is required.

繁體中文版請開啟 **zh-TW.html**。按 WASD 或方向鍵移動，用滑鼠瞄準，按 J、K、L 放技能。依序摧毀同一路的三座塔後，攻擊敵方核心即可獲勝。

| Class | J or 1 | K or 2 | L or 3 |
| --- | --- | --- | --- |
| Warrior | Dash | Spin | Judgment |
| Mage | Fireball | Frost Nova | Lightning |
| Ranger | Arrow | Roll | Arrow Rain |

Move with WASD or the arrow keys. Aim with the mouse. Basic attacks are automatic. Follow the blue minions, destroy the three towers in one lane in order, then destroy the enemy core. A tower gives priority to minions in range. You can attack an unlocked tower alone, but you risk taking its shots.

## How the game works

- `startGame` sets up the match. `mkHero` and `U` build and register units.
- `loop` computes elapsed time, capped at 50 ms per update. `step` updates combat before the game draws the field, minimap and player panel.
- `ai` remembers whether a hero is retreating. `danger` looks for nearby support, which may still be outside tower range.
- `dseg` checks the path covered by a dash. A hit list keeps the same dash from damaging a target twice.

## Data and checks

[Playtest summary](data/playtest_summary.csv) contains one row per class across 15 matches. The first three numeric columns are counts. Duration is the approximate mean in seconds. The four remaining columns are approximate per-match means. Team and enemy kills refer to the two scoreboard totals. Player kills and deaths refer to the human-controlled hero. This game uses rules and requires no training dataset.

To check the logic from the repository root, run `node tests/check.cjs` with Node.js 22 or later. No npm install is needed. The script loads both game files with a stub display. It checks object identity, core protection, retreat thresholds and an isolated level-one dash against one tower. Each of the three update rates should produce one hit and 94 HP of damage. These are logic checks, not browser performance measurements.

More screenshots: [Selection](screenshots/selection.png) · [Mage](screenshots/mage.png) · [Ranger](screenshots/ranger.png)
