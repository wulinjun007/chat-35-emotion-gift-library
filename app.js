(function () {
  var C = window.EmoCore, $ = function (s) { return document.querySelector(s); }, KEY = "chat35-concepts";
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var st = load();
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.list)) return s; } catch (e) {} return { list: JSON.parse(JSON.stringify(C.CONCEPTS)), w: Object.assign({}, C.WEIGHTS) }; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  var opts = C.SCENES.map(function (s) { return '<option value="' + s.id + '">' + s.name + "</option>"; }).join("");
  $("#fscene").innerHTML += opts; $("#e-scene").innerHTML = opts;
  ["#e-browser", "#e-emotion", "#e-cost"].forEach(function (id) { $(id).innerHTML = [1, 2, 3, 4, 5].map(function (n) { return "<option" + (n === 3 ? " selected" : "") + ">" + n + "</option>"; }).join(""); });
  $("#e-reuse").innerHTML = C.SCENES.map(function (s) { return '<label class="ck"><input type="checkbox" value="' + s.id + '">' + s.name + "</label>"; }).join("");
  $("#wbox").innerHTML = Object.keys(C.WEIGHTS).map(function (k) { return '<div class="wl"><label for="w-' + k + '"><span>' + C.WNAME[k] + '</span></label><input type="range" min="0" max="50" step="5" id="w-' + k + '"><output id="o-' + k + '" for="w-' + k + '" aria-label="' + C.WNAME[k] + ' 当前权重"></output></div>'; }).join("");
  function syncW() { Object.keys(C.WEIGHTS).forEach(function (k) { $("#w-" + k).value = st.w[k]; $("#o-" + k).textContent = st.w[k]; }); }
  function render() {
    var f = { scene: $("#fscene").value, minBrowser: +$("#fmin").value, q: $("#fq").value }, rows = C.rank(st.list, st.w, f);
    $("#lc").textContent = "共 " + st.list.length + " 个概念，当前显示 " + rows.length + " 个";
    $("#list").innerHTML = rows.length ? rows.map(function (r, i) { var x = r.x, p = C.parts(x);
      return '<li class="cc"><div class="ch"><span class="rk">' + (i + 1) + '</span><div><h3 class="cn">' + esc(x.name) + '</h3><p class="sc">' + C.sceneName(x.scene) + " · " + esc(x.buyer || "?") + " → " + esc(x.receiver || "?") + '</p></div><b class="pt">' + r.s + '<small>分</small></b></div>'
        + '<p>' + esc(x.display) + '</p><p class="df">' + esc(x.diff) + '</p>'
        + '<div class="bars">' + Object.keys(C.WEIGHTS).map(function (k) { return '<span title="' + C.WNAME[k] + '"><i style="width:' + Math.round(p[k] * 100) + '%"></i><em>' + C.WNAME[k] + "</em></span>"; }).join("") + "</div>"
        + (r.gaps.length ? '<p class="gap">缺字段：' + r.gaps.join("、") + "</p>" : "")
        + '<div class="btns"><button type="button" class="b sm" data-edit="' + x.id + '">修改</button><button type="button" class="b sm" data-del="' + x.id + '">删除</button></div></li>'; }).join("") : '<li class="none">没有符合条件的概念。</li>';
    $("#cov").innerHTML = C.coverage(st.list).map(function (c) { return "<tr><td>" + c.name + "</td><td>" + c.chat + "</td><td>" + c.mine + "</td></tr>"; }).join("") + "<tr><td>合计</td><td>" + C.SCENES.reduce(function (a, s) { return a + s.chat; }, 0) + "</td><td>" + st.list.length + "</td></tr>";
    save();
  }
  function fill(x) {
    $("#edh").textContent = x ? "修改：" + x.name : "新增概念"; x = x || {};
    $("#e-id").value = x.id || ""; ["name", "buyer", "receiver", "timing", "need", "display", "diff"].forEach(function (k) { $("#e-" + k).value = x[k] || ""; });
    $("#e-fields").value = (x.fields || []).join("、"); $("#e-scene").value = x.scene || "bday";
    ["browser", "emotion", "cost"].forEach(function (k) { $("#e-" + k).value = x[k] || 3; });
    Array.prototype.forEach.call(document.querySelectorAll("#e-reuse input"), function (c) { c.checked = (x.reuse || []).indexOf(c.value) >= 0; });
  }
  $("#ed").addEventListener("submit", function (e) { e.preventDefault();
    var o = { id: $("#e-id").value || undefined, scene: $("#e-scene").value, fields: $("#e-fields").value, browser: +$("#e-browser").value, emotion: +$("#e-emotion").value, cost: +$("#e-cost").value,
      reuse: Array.prototype.filter.call(document.querySelectorAll("#e-reuse input"), function (c) { return c.checked; }).map(function (c) { return c.value; }) };
    ["name", "buyer", "receiver", "timing", "need", "display", "diff"].forEach(function (k) { o[k] = $("#e-" + k).value; });
    var n = C.normalize(o, st.list.length), i = st.list.findIndex(function (x) { return x.id === n.id; });
    if (i >= 0) st.list[i] = n; else st.list.push(n);
    fill(null); render(); $("#lc").textContent += " · 已保存「" + n.name + "」"; });
  $("#new").addEventListener("click", function () { fill(null); });
  $("#list").addEventListener("click", function (e) { var t = e.target;
    if (t.dataset.edit) { fill(st.list.filter(function (x) { return x.id === t.dataset.edit; })[0]); $("#e-name").focus(); }
    if (t.dataset.del) { st.list = st.list.filter(function (x) { return x.id !== t.dataset.del; }); render(); } });
  ["#fscene", "#fmin", "#fq"].forEach(function (id) { $(id).addEventListener("input", render); });
  $("#wbox").addEventListener("input", function (e) { var k = e.target.id.slice(2); st.w[k] = +e.target.value; $("#o-" + k).textContent = st.w[k]; render(); });
  $("#exp").addEventListener("click", function () { var b = new Blob([C.toMd(st.list, st.w)], { type: "text/markdown" }), a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "情绪商品概念.md"; document.body.appendChild(a); a.click(); a.remove(); });
  $("#restore").addEventListener("click", function () { st = { list: JSON.parse(JSON.stringify(C.CONCEPTS)), w: Object.assign({}, C.WEIGHTS) }; syncW(); fill(null); render(); });
  syncW(); render();
})();
