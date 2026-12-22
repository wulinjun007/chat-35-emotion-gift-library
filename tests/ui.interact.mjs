import fs from "fs";
const axe = fs.readFileSync("/workspace/chat-sites/_deps/node_modules/axe-core/axe.min.js", "utf8");
export default async function (page) {
  const log = []; let pass = 0, fail = 0; const ok = (n, c) => { if (c) { pass++; log.push("ok - " + n); } else { fail++; log.push("FAIL - " + n); } };
  ok("默认 18 个概念", (await page.$$eval(".cc", l => l.length)) === 18);
  ok("默认第一名是聚会隐藏成就卡 89.5", (await page.textContent(".cc h3.cn")) === "聚会隐藏成就卡" && (await page.textContent(".cc .pt")).startsWith("89.5"));
  ok("覆盖表合计 100 / 18", (await page.textContent("#cov tr:last-child")).replace(/\s/g, "") === "合计10018");
  await page.selectOption("#fscene", "wed"); ok("按婚礼筛选剩 2 个", (await page.$$eval(".cc", l => l.length)) === 2);
  await page.selectOption("#fscene", ""); await page.fill("#fq", "地图"); ok("搜索「地图」", (await page.$$eval(".cc", l => l.length)) >= 2); await page.fill("#fq", "");
  await page.fill("#w-browser", "0"); await page.fill("#w-cost", "0"); await page.fill("#w-custom", "0"); await page.fill("#w-reuse", "0");
  ok("只看情绪强度时第一名变化", (await page.textContent(".cc h3.cn")) !== "聚会隐藏成就卡");
  await page.click("#restore"); ok("恢复示例与权重", (await page.textContent(".cc h3.cn")) === "聚会隐藏成就卡");
  await page.fill("#e-name", "离职盲盒信"); await page.selectOption("#e-scene", "leave"); await page.fill("#e-buyer", "同事");
  await page.click("#save"); ok("新增后 19 个，缺字段被标出", (await page.$$eval(".cc", l => l.length)) === 19 && (await page.textContent("#list")).includes("缺字段：接收人"));
  await page.click('.cc:has(h3:text-is("离职盲盒信")) [data-edit]'); ok("点修改把内容填回表单", (await page.inputValue("#e-name")) === "离职盲盒信");
  await page.fill("#e-receiver", "离职的人"); await page.fill("#e-timing", "最后一天"); await page.fill("#e-need", "被记住"); await page.fill("#e-display", "网页信"); await page.fill("#e-fields", "姓名、留言"); await page.fill("#e-diff", "每人写一句，随机抽"); await page.click("#save");
  ok("补全后不再缺字段，仍是 19 个", (await page.$$eval(".cc", l => l.length)) === 19 && !(await page.textContent("#list")).includes("缺字段"));
  ok("离职场景本机数变 3", (await page.textContent("#cov")).includes("离职83"));
  const [dl] = await Promise.all([page.waitForEvent("download"), page.click("#exp")]); const md = fs.readFileSync(await dl.path(), "utf8");
  ok("导出 Markdown 含新概念", md.includes("离职盲盒信") && md.includes("权重（建议值）"));
  await page.reload(); ok("刷新后仍是 19 个", (await page.$$eval(".cc", l => l.length)) === 19);
  await page.click('.cc:has(h3:text-is("离职盲盒信")) [data-del]'); ok("删除后 18 个", (await page.$$eval(".cc", l => l.length)) === 18);
  const h = await page.$eval("#save", b => b.getBoundingClientRect().height); ok("按钮高度≥44px", h >= 44);
  await page.addScriptTag({ content: axe });
  const ax = await page.evaluate(async () => { const r = await axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] } }); return r.violations.map(v => v.id + ":" + v.nodes.length + ":" + v.nodes.slice(0, 2).map(n => n.target.join(" ")).join("|")); });
  ok("axe WCAG A/AA 无违规 " + JSON.stringify(ax), ax.length === 0);
  return { pass, fail, log: log.filter(l => l.startsWith("FAIL")) };
}
