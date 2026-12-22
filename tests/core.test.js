// node tests/core.test.js
const assert = require("assert"); const C = require("../lib/emo-core.js");
let pass = 0, fail = 0; const t = (n, f) => { try { f(); pass++; console.log("ok -", n); } catch (e) { fail++; console.log("FAIL -", n, e.message); } };
t("复算：九个场景概念数加总 = 100", () => assert.strictEqual(C.SCENES.reduce((a, s) => a + s.chat, 0), 100));
t("复算：10 个精选产品 5 星 5 个、4 星 5 个、平均 4.5", () => { assert.strictEqual(C.TOP10.filter(x => x.stars === 5).length, 5); assert.strictEqual(C.TOP10.reduce((a, x) => a + x.stars, 0) / 10, 4.5); });
t("18 个示例，每个场景 2 个", () => { assert.strictEqual(C.CONCEPTS.length, 18); C.coverage(C.CONCEPTS).forEach(c => assert.strictEqual(c.mine, 2, c.name)); });
t("示例全部七字段完整", () => C.CONCEPTS.forEach(x => assert.deepStrictEqual(C.gaps(x), [], x.name)));
t("示例 id 不重复、复用场景都合法", () => { assert.strictEqual(new Set(C.CONCEPTS.map(x => x.id)).size, 18); C.CONCEPTS.forEach(x => x.reuse.forEach(r => assert.ok(C.SCENES.some(s => s.id === r)))); });
t("缺字段能被识别", () => assert.deepStrictEqual(C.gaps({ buyer: "a", receiver: "", timing: "x", need: "x", display: "x", fields: [], diff: "x" }), ["接收人", "可定制字段"]));
t("满分概念 = 100 分", () => assert.strictEqual(C.score({ browser: 5, emotion: 5, cost: 5, fields: [1, 2, 3, 4, 5], reuse: [1, 2, 3, 4] }), 100));
t("手算一例：聚会成就卡", () => { const x = C.CONCEPTS.find(c => c.id === "c03"); // 30×1 + 25×0.8 + 20×1 + 15×0.8 + 10×0.75 = 89.5
  assert.strictEqual(C.score(x), 89.5); });
t("权重为 0 的项不计入", () => assert.strictEqual(C.score({ browser: 5, emotion: 1, cost: 1, fields: [], reuse: [] }, { browser: 10, emotion: 0, cost: 0, custom: 0, reuse: 0 }), 100));
t("改权重会改变排名", () => { const a = C.rank(C.CONCEPTS)[0].x.id, b = C.rank(C.CONCEPTS, { browser: 0, emotion: 50, cost: 0, custom: 0, reuse: 0 })[0].x.id; assert.notStrictEqual(a, b); });
t("默认排名第一是聚会隐藏成就卡", () => assert.strictEqual(C.rank(C.CONCEPTS)[0].x.name, "聚会隐藏成就卡"));
t("筛选：场景、最低可实现度、关键词", () => { assert.strictEqual(C.rank(C.CONCEPTS, null, { scene: "wed" }).length, 2); assert.ok(C.rank(C.CONCEPTS, null, { minBrowser: 5 }).every(r => r.x.browser === 5)); assert.ok(C.rank(C.CONCEPTS, null, { q: "地图" }).length >= 2); });
t("分值越界会被夹住", () => { const n = C.normalize({ name: "x", browser: 9, emotion: -1, cost: "a" }); assert.strictEqual(n.browser, 5); assert.strictEqual(n.emotion, 1); assert.strictEqual(n.cost, 3); });
t("normalize：顿号分隔字段、非法场景回落", () => { const n = C.normalize({ name: "x", scene: "zzz", fields: "昵称、日期,照片", reuse: ["bday", "nope"] }); assert.deepStrictEqual(n.fields, ["昵称", "日期", "照片"]); assert.strictEqual(n.scene, "daily"); assert.deepStrictEqual(n.reuse, ["bday"]); });
t("Markdown 导出含七字段和缺字段提示", () => { const md = C.toMd([C.CONCEPTS[0], { id: "z", scene: "bday", name: "空", fields: [], reuse: [] }]); assert.ok(md.includes("差异化创意")); assert.ok(md.includes("缺字段：购买人")); });
console.log("\n" + pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
