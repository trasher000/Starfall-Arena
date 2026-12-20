// Run with Node.js. The test evaluates the game script in memory with a minimal UI stub.
// No game file is changed. Drawing and browser events are outside the scope of this check.
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const assert = require("node:assert/strict");
const noop = () => {};
const context = new Proxy({}, {get: () => () => ({addColorStop: noop})});
function element() {
  return {style: {setProperty: noop}, getContext: () => context, addEventListener: noop,
          getBoundingClientRect: () => ({width: 1280, height: 720, left: 0, top: 0})};
}
for (const lang of ["index.html", "zh-TW.html"]) {
  const html = fs.readFileSync(path.join(__dirname, "..", lang), "utf8");
  const code = html.split("<script>")[1].split("</script>")[0];
  const sandbox = {assert, console, innerWidth:1280, innerHeight:720, devicePixelRatio:1,
    performance, setTimeout:noop, addEventListener:noop, requestAnimationFrame:noop,
    document:{getElementById:element,createElement:element,querySelectorAll:()=>[],querySelector:element}};
  sandbox.window = sandbox;
  console.log(lang);
  const tests = `
    startGame("w");
    assert.equal(units.filter(x => x === me).length, 1);
    assert.equal(new Set(units.map(x=>x.id)).size,units.length);
    const enemyCore = units.find(x => x.kind === "n" && x.team === 1);
    const mid = LT[1][1];
    assert.equal(able(mid[1]),false);
    for(const lane of LT[1]) lane[0].hp = 0;
    assert.equal(able(enemyCore),false);
    assert.equal(able(mid[1]),true);
    mid[1].hp=0;
    mid[2].hp=0;
    assert.equal(able(enemyCore),true);
    console.log("Hero reference, unique IDs and core protection passed.");
    startGame("w");
    const bot = units.find(x=>x.kind==="h" && x.ai);
    bot.ret=0;
    for(const [hp,want] of [[0.50,0],[0.30,0],[0.29,1],[0.50,1],[0.85,1],[0.86,0]]){
      bot.hp=bot.mh*hp;
      ai(bot,0.02);
      assert.equal(bot.ret,want);
    }
    console.log("Retreat state sequence passed.");
    for(const hz of [25,60,120]){
      startGame("w");
      const tower = LT[1][1][0];
      units=[me,tower]; camps=[]; me.at=tower.at=10;
      me.x=tower.x-180; me.y=tower.y;
      cast(me,0,tower.x,tower.y);
      let hits=0, startHP=tower.hp;
      for(let n=0;n<hz;n++){
        const old=tower.hp;
        step(1/hz);
        if(tower.hp<old) hits++;
      }
      assert.equal(hits,1);
      assert.equal(startHP-tower.hp,94);
      console.log(hz+" updates/s: "+hits+" hit, "+(startHP-tower.hp)+" HP lost");
    }
  `;
  vm.runInNewContext(code.slice(0,code.lastIndexOf("})();"))+tests+"})();",sandbox,{timeout:10000});
}
