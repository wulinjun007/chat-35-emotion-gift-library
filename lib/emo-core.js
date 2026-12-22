// 情绪价值数字商品：概念库、七字段完整度、加权评分（浏览器与 Node 通用）
(function (root) {
  var CHAT = "来源：用户 Grok 对话，未独立核验";
  // 9 个场景及对话给出的概念数量
  var SCENES = [
    { id: "bday", name: "生日", chat: 12 }, { id: "party", name: "朋友聚会", chat: 10 }, { id: "love", name: "情侣纪念日", chat: 12 },
    { id: "grad", name: "毕业", chat: 10 }, { id: "wed", name: "婚礼", chat: 10 }, { id: "leave", name: "离职", chat: 8 },
    { id: "join", name: "入职", chat: 8 }, { id: "fest", name: "节日", chat: 15 }, { id: "daily", name: "日常鼓励", chat: 15 }
  ];
  // 对话精选的 10 个浏览器产品（名称、交互亮点、技术友好度星级）
  var TOP10 = [
    ["生日时光胶囊生日信", "可滑动打开 + 时间轴浮现 + 一年后提醒", 5], ["情侣纪念日时光轴", "横向滑动 + 分支路径 + 双人编辑", 5],
    ["毕业成就解锁墙", "网格点击解锁 + 粒子特效 + 分享", 4], ["婚礼誓言时间轴", "纵向轴 + 语音播放 + 未来周年节点", 4],
    ["离职新章节开启动画", "书本翻页 + 光效过渡", 5], ["入职欢迎仪表盘", "可点击成员卡 + 拖拽布局", 4],
    ["每日情绪温度计", "拖动调温 + 实时文案 + 历史曲线", 5], ["成长愿望树", "浇水生长 + 种子添加 + 回访", 4],
    ["情绪天气预报", "关键词生成天气卡片 + 动画反馈", 5], ["鼓励时光隧道", "滑动穿梭 + 成功事件关联建议", 4]
  ].map(function (a, i) { return { no: i + 1, name: a[0], hi: a[1], stars: a[2] }; });
  var FIELDS = [["buyer", "购买人"], ["receiver", "接收人"], ["timing", "使用时机"], ["need", "情绪需求"], ["display", "展示方式"], ["fields", "可定制字段"], ["diff", "差异化创意"]];
  // 评分权重（建议值，可在页面上调）
  var WEIGHTS = { browser: 30, emotion: 25, cost: 20, custom: 15, reuse: 10 };
  var WNAME = { browser: "浏览器可实现度", emotion: "情绪强度", cost: "制作省力", custom: "可定制程度", reuse: "可复用场景" };
  function c(o) { return o; }
  // 本站原创的 18 个示例概念（每个场景 2 个），不是 Grok 附件里的内容
  var CONCEPTS = [
    c({ id: "c01", scene: "bday", name: "倒数蜡烛页", buyer: "好友", receiver: "寿星", timing: "生日前 7 天起每天打开", need: "被惦记", display: "网页，每天吹灭一根蜡烛露出一句话", fields: ["寿星名", "7 句话", "生日日期"], diff: "把一次祝福拆成 7 天的小期待", browser: 5, emotion: 4, cost: 4, reuse: ["fest", "love"] }),
    c({ id: "c02", scene: "bday", name: "同龄年份报", buyer: "家人", receiver: "寿星", timing: "生日当天", need: "被记住成长", display: "一页「你出生那年」小报，可导出图片", fields: ["姓名", "出生年份", "3 件家人记得的事"], diff: "只写家人亲历的事，不抓网上历史", browser: 5, emotion: 4, cost: 3, reuse: ["grad"] }),
    c({ id: "c03", scene: "party", name: "聚会隐藏成就卡", buyer: "组局的人", receiver: "到场朋友", timing: "聚会当晚或第二天", need: "被看见、好笑", display: "图片卡，发群里", fields: ["昵称", "成就", "日期", "风格"], diff: "用游戏成就的口吻写真实小事", browser: 5, emotion: 4, cost: 5, reuse: ["leave", "join", "love"] }),
    c({ id: "c04", scene: "party", name: "谁最懂我问答", buyer: "组局的人", receiver: "朋友们", timing: "聚会中途", need: "参与感", display: "手机网页问答，最后出排行", fields: ["10 个问题", "正确答案"], diff: "题目是关于组局人自己的", browser: 4, emotion: 3, cost: 4, reuse: ["bday", "wed"] }),
    c({ id: "c05", scene: "love", name: "第一次清单", buyer: "伴侣一方", receiver: "伴侣", timing: "纪念日", need: "被珍惜", display: "可勾选的「我们的第一次」清单，勾完出现一句话", fields: ["10 个第一次", "日期", "结尾一句话"], diff: "把回忆变成可点的清单", browser: 5, emotion: 5, cost: 4, reuse: ["wed"] }),
    c({ id: "c06", scene: "love", name: "异地天气双窗", buyer: "异地情侣", receiver: "对方", timing: "日常", need: "陪伴感", display: "两个城市并排的天气与时差小窗", fields: ["两人城市", "称呼", "一句早安"], diff: "只用时差和天气讲「我在想你」", browser: 4, emotion: 4, cost: 4, reuse: ["daily"] }),
    c({ id: "c07", scene: "grad", name: "毕业借书卡", buyer: "同学", receiver: "毕业生", timing: "毕业季", need: "告别与留念", display: "旧式借书卡样式，一行一个同学留言", fields: ["毕业生名", "同学留言", "学校"], diff: "借书卡的「归还日期」写成下次见面", browser: 5, emotion: 4, cost: 4, reuse: ["leave"] }),
    c({ id: "c08", scene: "grad", name: "四年数字小结", buyer: "本人或朋友", receiver: "毕业生", timing: "毕业典礼后", need: "成就感", display: "滚动数字页（自己填的次数和地点）", fields: ["数字项", "照片说明"], diff: "数字全由用户填写，不做假统计", browser: 5, emotion: 3, cost: 4, reuse: ["leave", "fest"] }),
    c({ id: "c09", scene: "wed", name: "宾客祝福地图", buyer: "新人", receiver: "宾客与新人", timing: "婚礼前后", need: "被祝福", display: "宾客从哪座城市来，落成一张点阵地图", fields: ["宾客名", "城市", "一句祝福"], diff: "用距离讲「大家为你们而来」", browser: 4, emotion: 4, cost: 3, reuse: ["party"] }),
    c({ id: "c10", scene: "wed", name: "周年信封", buyer: "新人", receiver: "未来的自己", timing: "婚礼当天写，周年打开", need: "承诺", display: "加锁的信封页，到日期才显示内容（本地）", fields: ["两人名", "信", "开启日期"], diff: "本地加锁，不上传", browser: 4, emotion: 5, cost: 4, reuse: ["love", "grad"] }),
    c({ id: "c11", scene: "leave", name: "工位交接证书", buyer: "同事", receiver: "离职的人", timing: "最后一天", need: "被认可", display: "一张「功劳证书」图片", fields: ["姓名", "3 项功劳", "签名同事"], diff: "写具体功劳，不写客套话", browser: 5, emotion: 4, cost: 5, reuse: ["grad", "join"] }),
    c({ id: "c12", scene: "leave", name: "下一站车票", buyer: "同事", receiver: "离职的人", timing: "欢送会", need: "祝福新开始", display: "车票样式图片，终点写新方向", fields: ["姓名", "出发日期", "下一站"], diff: "把离职讲成出发", browser: 5, emotion: 4, cost: 5, reuse: ["grad", "join"] }),
    c({ id: "c13", scene: "join", name: "第一周通关图", buyer: "团队负责人", receiver: "新同事", timing: "入职第一周", need: "安心", display: "5 格小地图，每天解锁一个地点（会议室、食堂）", fields: ["新人名", "5 个地点", "带教人"], diff: "把入职须知做成地图", browser: 4, emotion: 3, cost: 3, reuse: [] }),
    c({ id: "c14", scene: "join", name: "团队成员卡组", buyer: "团队", receiver: "新同事", timing: "入职当天", need: "被接纳", display: "一组可翻面的成员卡", fields: ["成员名", "一句自我介绍", "找我做什么"], diff: "每张卡写「找我做什么」", browser: 5, emotion: 3, cost: 4, reuse: ["party"] }),
    c({ id: "c15", scene: "fest", name: "年夜饭菜单卡", buyer: "家里年轻人", receiver: "全家", timing: "除夕", need: "团圆仪式感", display: "菜单图片，每道菜配一句家人的话", fields: ["菜名", "掌勺人", "一句话"], diff: "菜单上写的是人，不只是菜", browser: 5, emotion: 4, cost: 5, reuse: ["wed", "party"] }),
    c({ id: "c16", scene: "fest", name: "中秋月相信", buyer: "在外的人", receiver: "家人", timing: "中秋", need: "思念", display: "拖动月相从新月到满月，逐句出现", fields: ["称呼", "5 句话"], diff: "用月相节奏控制情绪", browser: 4, emotion: 4, cost: 4, reuse: ["love"] }),
    c({ id: "c17", scene: "daily", name: "情绪温度计", buyer: "本人", receiver: "本人", timing: "每天睡前", need: "被理解", display: "拖动温度，出一句回应，记录 7 天曲线", fields: ["名字", "回应语库"], diff: "只记录不评价", browser: 5, emotion: 3, cost: 4, reuse: [] }),
    c({ id: "c18", scene: "daily", name: "打气便签墙", buyer: "朋友", receiver: "备考或加班的人", timing: "压力期", need: "被支持", display: "一面便签墙，每天翻一张", fields: ["收件人", "便签内容", "天数"], diff: "朋友提前写好，收件人每天只能翻一张", browser: 5, emotion: 4, cost: 4, reuse: ["grad", "bday"] })
  ];
  function gaps(x) { return FIELDS.filter(function (f) { var v = x[f[0]]; return Array.isArray(v) ? !v.length : !String(v || "").trim(); }).map(function (f) { return f[1]; }); }
  function clamp(v, a, b) { v = +v; return isFinite(v) ? Math.max(a, Math.min(b, v)) : a; }
  function parts(x) {
    return { browser: clamp(x.browser, 1, 5) / 5, emotion: clamp(x.emotion, 1, 5) / 5, cost: clamp(x.cost, 1, 5) / 5, custom: Math.min((x.fields || []).length, 5) / 5, reuse: Math.min((x.reuse || []).length, 4) / 4 };
  }
  function score(x, w) {
    w = w || WEIGHTS; var p = parts(x), sum = 0, tw = 0;
    Object.keys(WEIGHTS).forEach(function (k) { var ww = +w[k] || 0; sum += ww * p[k]; tw += ww; });
    return tw ? Math.round(sum / tw * 1000) / 10 : 0;
  }
  function rank(list, w, f) {
    f = f || {}; var q = String(f.q || "").trim();
    return list.filter(function (x) { return (!f.scene || x.scene === f.scene) && (!f.minBrowser || x.browser >= f.minBrowser) && (!q || JSON.stringify(x).indexOf(q) >= 0); })
      .map(function (x) { return { x: x, s: score(x, w), gaps: gaps(x) }; })
      .sort(function (a, b) { return b.s - a.s || a.x.id.localeCompare(b.x.id); });
  }
  function coverage(list) { return SCENES.map(function (s) { return { id: s.id, name: s.name, chat: s.chat, mine: list.filter(function (x) { return x.scene === s.id; }).length }; }); }
  function sceneName(id) { var s = SCENES.filter(function (x) { return x.id === id; })[0]; return s ? s.name : id; }
  function toMd(list, w) {
    var L = ["# 情绪价值数字商品概念（导出）", "", "权重（建议值）：" + Object.keys(WEIGHTS).map(function (k) { return WNAME[k] + " " + (w || WEIGHTS)[k]; }).join("、"), ""];
    rank(list, w).forEach(function (r, i) {
      var x = r.x; L.push("## " + (i + 1) + ". " + x.name + "（" + sceneName(x.scene) + "，" + r.s + " 分）", "");
      FIELDS.forEach(function (f) { var v = x[f[0]]; L.push("- " + f[1] + "：" + (Array.isArray(v) ? v.join("、") : v || "（缺）")); });
      if (r.gaps.length) L.push("- 缺字段：" + r.gaps.join("、")); L.push("");
    });
    return L.join("\n");
  }
  function d3(v) { return v === "" || v == null || !isFinite(+v) ? 3 : +v; }
  function normalize(o, i) {
    var arr = function (v) { return Array.isArray(v) ? v.map(String) : String(v || "").split(/[、,，]/).map(function (s) { return s.trim(); }).filter(Boolean); };
    return { id: String(o.id || "u" + Date.now().toString(36) + (i || 0)), scene: SCENES.some(function (s) { return s.id === o.scene; }) ? o.scene : "daily", name: String(o.name || "未命名"),
      buyer: String(o.buyer || ""), receiver: String(o.receiver || ""), timing: String(o.timing || ""), need: String(o.need || ""), display: String(o.display || ""),
      fields: arr(o.fields), diff: String(o.diff || ""), browser: clamp(d3(o.browser), 1, 5), emotion: clamp(d3(o.emotion), 1, 5), cost: clamp(d3(o.cost), 1, 5),
      reuse: arr(o.reuse).filter(function (r) { return SCENES.some(function (s) { return s.id === r; }); }) };
  }
  var api = { CHAT: CHAT, SCENES: SCENES, TOP10: TOP10, FIELDS: FIELDS, WEIGHTS: WEIGHTS, WNAME: WNAME, CONCEPTS: CONCEPTS, gaps: gaps, parts: parts, score: score, rank: rank, coverage: coverage, sceneName: sceneName, toMd: toMd, normalize: normalize };
  if (typeof module !== "undefined") module.exports = api; else root.EmoCore = api;
})(this);
