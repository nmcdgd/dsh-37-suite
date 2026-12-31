/* dsh-view-37-theme · official conversation.view page for the 37 skin.
 * React is provided by the host browser module table; this file needs no build step.
 */
window.__ModuleLoader__.load({
  id: "dsh-view-37-theme",
  factory: function (require) {
    "use strict";
    var React = require("react");
    var h = React.createElement;
    var PREF_KEY = "dsh-skin-37:theme-pref:v1";
    var SIGN_KEY = "dsh-skin-37:sign-pref:v1";
    var ALLOWED = { auto: 1, dawn: 1, day: 1, night: 1, black: 1 };
    var SIGNS = [
      { sym: "♈", name: "白羊座" }, { sym: "♉", name: "金牛座" }, { sym: "♊", name: "双子座" }, { sym: "♋", name: "巨蟹座" },
      { sym: "♌", name: "狮子座" }, { sym: "♍", name: "处女座" }, { sym: "♎", name: "天秤座" }, { sym: "♏", name: "天蝎座" },
      { sym: "♐", name: "射手座" }, { sym: "♑", name: "摩羯座" }, { sym: "♒", name: "水瓶座" }, { sym: "♓", name: "双鱼座" }
    ];

    function normalize(value) { return ALLOWED[value] ? value : "auto"; }
    function readPref() {
      try { return normalize(window.localStorage.getItem(PREF_KEY)); } catch (e) { return "auto"; }
    }
    function postTheme(pref) {
      try {
        var frame = document.getElementById("dsh-skin-37-wallpaper");
        if (frame && frame.contentWindow) frame.contentWindow.postMessage({ __dsh37Control: 1, type: "theme", value: pref }, "*");
      } catch (e) {}
    }
    function applyPref(value) {
      var pref = normalize(value);
      try { window.localStorage.setItem(PREF_KEY, pref); } catch (e) {}
      try { window.dispatchEvent(new CustomEvent("dsh37:theme-pref", { detail: pref })); } catch (e) {}
      postTheme(pref);
      return pref;
    }
    function normalizeSign(value) {
      if (value === null || value === undefined || value === "" || value === "auto" || value === "null") return "auto";
      var n = Number(value);
      return Number.isInteger(n) && n >= 0 && n < SIGNS.length ? String(n) : "auto";
    }
    function readSign() {
      try { return normalizeSign(window.localStorage.getItem(SIGN_KEY)); } catch (e) { return "auto"; }
    }
    function postSign(sign) {
      try {
        var frame = document.getElementById("dsh-skin-37-wallpaper");
        if (frame && frame.contentWindow) frame.contentWindow.postMessage({ __dsh37Control: 1, type: "sign", value: normalizeSign(sign) }, "*");
      } catch (e) {}
    }
    function applySign(value) {
      var sign = normalizeSign(value);
      try { window.localStorage.setItem(SIGN_KEY, sign); } catch (e) {}
      postSign(sign);
      return sign;
    }
    function todaySignIndex() {
      var d = new Date(), md = (d.getMonth() + 1) * 100 + d.getDate();
      var ranges = [[120,218,10],[219,320,11],[321,419,0],[420,520,1],[521,620,2],[621,722,3],[723,822,4],[823,922,5],[923,1022,6],[1023,1121,7],[1122,1221,8],[1222,1231,9],[101,119,9]];
      for (var i = 0; i < ranges.length; i++) if (md >= ranges[i][0] && md <= ranges[i][1]) return ranges[i][2];
      return 9;
    }
    function autoStatus() {
      var now = new Date();
      var hour = now.getHours() + now.getMinutes() / 60;
      if (hour >= 21 || hour < 6.5) return "跟随本地时间 · 现在呈星云紫夜与暗夜玻璃";
      if (hour < 9.5) return "跟随本地时间 · 现在呈暖雾清晨与晨光玻璃";
      return "跟随本地时间 · 现在呈晴空白昼与晨光玻璃";
    }

    var CHOICES = [
      { id: "auto", label: "自动", tag: "AUTO", title: "跟随本地时间", desc: "清晨、白天、夜晚顺滑流转；界面玻璃随日夜自动换装。", preview: "conic-gradient(from 22deg, #cfe6f2 0%, #c9e6f7 22%, #fdfaf2 44%, #f8ddc2 54%, #6b3aa0 68%, #090f3f 82%, #cfe6f2 100%)" },
      { id: "dawn", label: "清晨", tag: "01", title: "暖雾晨曦", desc: "清晨蓝到奶橘的柔和晨雾，适合刚开始的一天。", preview: "linear-gradient(140deg, #cfe6f2 0%, #e6e5e3 40%, #f7efe3 62%, #f2c894 100%)" },
      { id: "day", label: "白天", tag: "02", title: "晴空奶油", desc: "清透蓝天、奶油色阳光与淡彩海面，明亮通透。", preview: "linear-gradient(140deg, #b9dff5 0%, #d9edf9 40%, #fdfaf2 76%, #fff3dd 100%)" },
      { id: "night", label: "夜晚", tag: "03", title: "星云紫夜", desc: "深靛蓝到紫罗兰的星空渐变，配暗夜玻璃界面。", preview: "linear-gradient(140deg, #090f3f 0%, #24145f 46%, #55168f 100%)" },
      { id: "black", label: "纯黑", tag: "BLACK", title: "静谧线稿", desc: "纯黑底，所有会动会转的几何元素变成月白/白色线条继续呼吸；点击空白仍有白色微光。", preview: "radial-gradient(circle at 50% 42%, #1c1c26 0%, #08090d 42%, #000 78%)" }
    ];

    var VIEW_CSS = `
.dsh37v-root { height: 100%; max-height: 100%; overflow-y: auto; box-sizing: border-box; padding: 28px 32px 44px; color: #16304d; font-family: "Microsoft YaHei", "PingFang SC", "Segoe UI", sans-serif; background: transparent; scrollbar-width: thin; }
.dsh37v-shell { width: 100%; max-width: 1120px; margin: 0 auto; }
.dsh37v-hero { display: flex; align-items: flex-start; gap: 18px; margin-bottom: 24px; }
.dsh37v-hero-main { min-width: 0; flex: 1; }
.dsh37v-kicker { display: inline-flex; align-items: center; gap: 8px; padding: 4px 11px; border-radius: 999px; font-size: 10.5px; font-weight: 700; letter-spacing: 2.2px; color: #2c6d9f; background: rgba(255,255,255,.55); border: 1px solid rgba(47,111,168,.26); }
.dsh37v-kicker:before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: #c9a24b; box-shadow: 0 0 0 3px rgba(201,162,75,.22); }
.dsh37v-hero h1 { margin: 12px 0 7px; font-size: clamp(26px, 3vw, 36px); line-height: 1.15; font-weight: 800; letter-spacing: 1px; color: #16304d; }
.dsh37v-hero h1 span { color: #b8842a; }
.dsh37v-hero p { margin: 0; max-width: 650px; font-size: 13.5px; line-height: 1.75; color: rgba(22,48,77,.72); }
.dsh37v-mark { flex: none; width: 88px; height: 88px; border-radius: 24px; display: flex; align-items: center; justify-content: center; font-size: 42px; font-weight: 800; letter-spacing: -2px; color: #fff8e7; background: linear-gradient(150deg,#2f6fa8,#3f4fc4 55%,#7a3fb5); box-shadow: 0 14px 34px rgba(47,111,168,.26), inset 0 1px 0 rgba(255,255,255,.34); position: relative; overflow: hidden; }
.dsh37v-mark:after { content: ""; position: absolute; inset: 8px; border: 1px solid rgba(255,235,180,.5); border-radius: 17px; pointer-events: none; }
.dsh37v-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(188px, 1fr)); gap: 15px; }
.dsh37v-card { appearance: none; -webkit-appearance: none; display: flex; flex-direction: column; align-items: stretch; gap: 0; padding: 12px 12px 13px; border-radius: 20px; text-align: left; cursor: pointer; color: inherit; font: inherit; background: rgba(255,255,255,.58); border: 1px solid rgba(47,111,168,.22); box-shadow: 0 10px 28px rgba(33,77,125,.10), inset 0 1px 0 rgba(255,255,255,.7); -webkit-backdrop-filter: blur(16px) saturate(1.2); backdrop-filter: blur(16px) saturate(1.2); transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease, background .18s ease; }
.dsh37v-card:hover { transform: translateY(-2px); background: rgba(255,255,255,.76); border-color: rgba(47,111,168,.42); box-shadow: 0 16px 36px rgba(33,77,125,.16), inset 0 1px 0 rgba(255,255,255,.8); }
.dsh37v-card:active { transform: translateY(0) scale(.995); }
.dsh37v-card:focus-visible { outline: 2px solid #2f6fa8; outline-offset: 3px; }
.dsh37v-card.is-active { border-color: rgba(201,162,75,.85); box-shadow: 0 0 0 1.5px rgba(201,162,75,.72), 0 16px 36px rgba(33,77,125,.16), inset 0 1px 0 rgba(255,255,255,.82); background: rgba(255,252,244,.72); }
.dsh37v-preview { position: relative; height: 116px; border-radius: 13px; overflow: hidden; border: 1px solid rgba(255,255,255,.55); box-shadow: inset 0 0 0 1px rgba(0,0,0,.06), 0 4px 12px rgba(20,40,80,.14); margin-bottom: 11px; }
.dsh37v-preview:before { content: ""; position: absolute; inset: 0; background: radial-gradient(circle at 22% 12%, rgba(255,255,255,.42), transparent 38%), linear-gradient(180deg, transparent 55%, rgba(0,0,0,.10)); mix-blend-mode: soft-light; pointer-events: none; }
.dsh37v-preview:after { content: ""; position: absolute; left: 12px; right: 12px; top: 70%; height: 1px; background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent); opacity: .8; }
.dsh37v-card[data-theme="black"] .dsh37v-preview { border-color: rgba(150,160,190,.28); }
.dsh37v-card[data-theme="black"] .dsh37v-preview:before { background: radial-gradient(circle at 30% 22%, rgba(255,255,255,.075) 0 1px, transparent 1.8px), radial-gradient(circle at 72% 40%, rgba(255,225,160,.10) 0 1px, transparent 1.8px), radial-gradient(circle at 58% 74%, rgba(140,200,255,.08) 0 1px, transparent 1.8px); background-size: 41px 37px, 53px 47px, 67px 61px; mix-blend-mode: normal; }
.dsh37v-card[data-theme="black"] .dsh37v-preview:after { opacity: 0; }
.dsh37v-check { position: absolute; top: 8px; right: 8px; z-index: 2; width: 22px; height: 22px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800; color: #fff; background: rgba(22,34,70,.48); border: 1px solid rgba(255,255,255,.55); opacity: 0; transform: scale(.7); transition: opacity .15s ease, transform .15s ease; }
.dsh37v-card.is-active .dsh37v-check { opacity: 1; transform: scale(1); background: linear-gradient(160deg,#d7ac4e,#b8842a); border-color: #fff2c4; box-shadow: 0 3px 8px rgba(80,55,10,.3); }
.dsh37v-card-head { display: flex; align-items: baseline; gap: 8px; margin: 0 2px; }
.dsh37v-card-head b { font-size: 16px; font-weight: 700; letter-spacing: .4px; color: #173252; }
.dsh37v-card-head em { font-style: normal; font-size: 10px; font-weight: 700; letter-spacing: 1.4px; opacity: .46; margin-left: auto; }
.dsh37v-card-title { margin: 4px 2px 0; font-size: 12px; font-weight: 600; color: rgba(22,48,77,.74); letter-spacing: .3px; }
.dsh37v-card-desc { margin: 6px 2px 0; font-size: 11.5px; line-height: 1.6; color: rgba(22,48,77,.64); }
.dsh37v-status { margin-top: 20px; display: flex; align-items: center; gap: 12px; padding: 12px 15px; border-radius: 16px; background: rgba(255,255,255,.5); border: 1px solid rgba(47,111,168,.18); box-shadow: inset 0 1px 0 rgba(255,255,255,.55); }
.dsh37v-status-dot { width: 10px; height: 10px; flex: none; border-radius: 50%; background: linear-gradient(160deg,#ffe08a,#c9a24b); box-shadow: 0 0 0 4px rgba(201,162,75,.18); }
.dsh37v-status b { display: block; font-size: 12.5px; margin-bottom: 2px; }
.dsh37v-status span { display: block; font-size: 11.5px; line-height: 1.5; opacity: .66; }
.dsh37v-footnote { margin-top: 11px; padding: 0 4px; font-size: 11px; line-height: 1.65; opacity: .52; }

html[data-dsh-skin-37='night'] .dsh37v-root { color: #eef2ff; }
html[data-dsh-skin-37='night'] .dsh37v-kicker { color: #ffd166; background: rgba(30,32,91,.62); border-color: rgba(255,225,160,.34); }
html[data-dsh-skin-37='night'] .dsh37v-kicker:before { box-shadow: 0 0 0 3px rgba(255,209,102,.2); }
html[data-dsh-skin-37='night'] .dsh37v-hero h1 { color: #f3f1ff; text-shadow: 0 2px 18px rgba(5,6,35,.5); }
html[data-dsh-skin-37='night'] .dsh37v-hero h1 span { color: #ffd166; }
html[data-dsh-skin-37='night'] .dsh37v-hero p { color: rgba(226,232,255,.74); }
html[data-dsh-skin-37='night'] .dsh37v-mark { color: #2a1d06; background: linear-gradient(150deg,#ffe7a2,#ffbf6b 52%,#c88cff); box-shadow: 0 16px 38px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.55); }
html[data-dsh-skin-37='night'] .dsh37v-mark:after { border-color: rgba(46,26,10,.35); }
html[data-dsh-skin-37='night'] .dsh37v-card { background: rgba(28,32,88,.58); border-color: rgba(190,200,255,.24); box-shadow: 0 14px 32px rgba(2,4,24,.34), inset 0 1px 0 rgba(255,255,255,.12); }
html[data-dsh-skin-37='night'] .dsh37v-card:hover { background: rgba(42,48,118,.72); border-color: rgba(190,200,255,.44); }
html[data-dsh-skin-37='night'] .dsh37v-card.is-active { border-color: rgba(255,209,102,.82); box-shadow: 0 0 0 1.5px rgba(255,209,102,.62), 0 18px 40px rgba(0,0,0,.42), inset 0 1px 0 rgba(255,255,255,.16); background: rgba(48,42,108,.68); }
html[data-dsh-skin-37='night'] .dsh37v-card-head b { color: #f2f0ff; }
html[data-dsh-skin-37='night'] .dsh37v-card-title { color: rgba(226,232,255,.80); }
html[data-dsh-skin-37='night'] .dsh37v-card-desc { color: rgba(214,222,255,.66); }
html[data-dsh-skin-37='night'] .dsh37v-status { background: rgba(24,28,78,.56); border-color: rgba(190,200,255,.22); box-shadow: inset 0 1px 0 rgba(255,255,255,.10); }
html[data-dsh-skin-37='night'] .dsh37v-footnote { color: rgba(214,222,255,.58); }
.dsh37v-zodiac { margin-top: 16px; padding: 15px 16px 16px; border-radius: 18px; background: rgba(255,255,255,.46); border: 1px solid rgba(47,111,168,.18); box-shadow: inset 0 1px 0 rgba(255,255,255,.55), 0 8px 24px rgba(33,77,125,.07); }
.dsh37v-zodiac-head { display: flex; align-items: baseline; gap: 12px; margin: 0 2px 11px; flex-wrap: wrap; }
.dsh37v-zodiac-head h2 { margin: 0; font-size: 15px; font-weight: 700; letter-spacing: .5px; color: #173252; }
.dsh37v-zodiac-head span { font-size: 11.5px; line-height: 1.5; color: rgba(22,48,77,.62); }
.dsh37v-signs { display: grid; grid-template-columns: repeat(auto-fill, minmax(86px, 1fr)); gap: 7px; }
.dsh37v-sign { appearance: none; -webkit-appearance: none; display: inline-flex; align-items: center; justify-content: center; gap: 5px; min-height: 34px; padding: 6px 7px; border-radius: 11px; border: 1px solid rgba(47,111,168,.16); background: rgba(255,255,255,.44); color: #24405f; font: inherit; font-size: 11.5px; font-weight: 600; cursor: pointer; white-space: nowrap; transition: background .15s ease, border-color .15s ease, transform .15s ease; }
.dsh37v-sign:hover { background: rgba(255,255,255,.78); border-color: rgba(47,111,168,.4); transform: translateY(-1px); }
.dsh37v-sign:focus-visible { outline: 2px solid #2f6fa8; outline-offset: 2px; }
.dsh37v-sign em { font-style: normal; font-size: 16px; line-height: 1; color: #b8842a; }
.dsh37v-sign.is-active { border-color: rgba(201,162,75,.85); background: rgba(201,162,75,.17); color: #5e4515; box-shadow: 0 0 0 1px rgba(201,162,75,.38), inset 0 1px 0 rgba(255,255,255,.55); }
.dsh37v-sign.is-auto { font-weight: 700; }
.dsh37v-sign.is-auto em { font-size: 13px; letter-spacing: .3px; }
html[data-dsh-skin-37='night'] .dsh37v-zodiac { background: rgba(24,28,78,.52); border-color: rgba(190,200,255,.20); box-shadow: inset 0 1px 0 rgba(255,255,255,.09), 0 12px 30px rgba(0,0,0,.22); }
html[data-dsh-skin-37='night'] .dsh37v-zodiac-head h2 { color: #f2f0ff; }
html[data-dsh-skin-37='night'] .dsh37v-zodiac-head span { color: rgba(214,222,255,.64); }
html[data-dsh-skin-37='night'] .dsh37v-sign { background: rgba(34,38,96,.56); border-color: rgba(190,200,255,.18); color: #e6ebff; }
html[data-dsh-skin-37='night'] .dsh37v-sign:hover { background: rgba(54,60,132,.76); border-color: rgba(190,200,255,.42); }
html[data-dsh-skin-37='night'] .dsh37v-sign em { color: #ffd166; }
html[data-dsh-skin-37='night'] .dsh37v-sign.is-active { border-color: rgba(255,209,102,.82); background: rgba(255,209,102,.16); color: #ffe9b0; box-shadow: 0 0 0 1px rgba(255,209,102,.35), inset 0 1px 0 rgba(255,255,255,.14); }
@media (max-width: 720px) { .dsh37v-root { padding: 20px 18px 34px; } .dsh37v-mark { width: 66px; height: 66px; border-radius: 19px; font-size: 32px; } .dsh37v-grid { grid-template-columns: repeat(auto-fit, minmax(165px, 1fr)); gap: 11px; } }
@media (prefers-reduced-motion: reduce) { .dsh37v-card { transition: none; } }
`;

    function Theme37View() {
      var state = React.useState(readPref);
      var pref = state[0];
      var setPref = state[1];
      var signState = React.useState(readSign);
      var signPref = signState[0];
      var setSignPref = signState[1];
      React.useEffect(function () {
        function sync() { setPref(readPref()); }
        window.addEventListener("dsh37:theme-pref", sync);
        window.addEventListener("storage", sync);
        return function () {
          window.removeEventListener("dsh37:theme-pref", sync);
          window.removeEventListener("storage", sync);
        };
      }, []);
      function pick(id) {
        var next = applyPref(id);
        setPref(next);
      }
      function pickSign(id) {
        var next = applySign(id);
        setSignPref(next);
      }
      var active = CHOICES.filter(function (c) { return c.id === pref; })[0] || CHOICES[0];
      var cards = CHOICES.map(function (c) {
        var selected = c.id === pref;
        return h("button", {
          key: c.id, type: "button", className: "dsh37v-card" + (selected ? " is-active" : ""),
          "data-theme": c.id, "aria-pressed": selected ? "true" : "false",
          onClick: function () { pick(c.id); }
        },
          h("div", { className: "dsh37v-preview", style: { background: c.preview } },
            h("span", { className: "dsh37v-check", "aria-hidden": true }, "✓")
          ),
          h("div", { className: "dsh37v-card-head" }, h("b", null, c.label), h("em", null, c.tag)),
          h("div", { className: "dsh37v-card-title" }, c.title),
          h("div", { className: "dsh37v-card-desc" }, c.desc)
        );
      });
      var signNowText = signPref === "auto" ? "自动 · 今天 " + SIGNS[todaySignIndex()].name : "已锁定 " + SIGNS[Number(signPref)].sym + " " + SIGNS[Number(signPref)].name;
      var signButtons = [{ id: "auto", sym: "✦", name: "自动" }].concat(SIGNS.map(function (s, i) { return { id: String(i), sym: s.sym, name: s.name }; })).map(function (s) {
        var selected = signPref === s.id;
        return h("button", {
          key: s.id, type: "button", className: "dsh37v-sign" + (selected ? " is-active" : "") + (s.id === "auto" ? " is-auto" : ""),
          "data-sign": s.id, "aria-pressed": selected ? "true" : "false", title: s.name,
          onClick: function () { pickSign(s.id); }
        }, h("em", { "aria-hidden": "true" }, s.sym), s.name);
      });
      return h("div", { className: "dsh37v-root", "data-view": "theme37" },
        h("div", { className: "dsh37v-shell" },
          h("div", { className: "dsh37v-hero" },
            h("div", { className: "dsh37v-hero-main" },
              h("span", { className: "dsh37v-kicker" }, "SESSION VIEW · 37 THEME WORKSHOP"),
              h("h1", null, "37 · ", h("span", null, "主题工坊")),
              h("p", null, "给背景选一个此刻的状态。壁纸与界面玻璃会一起换装并记住选择；黄昏已移除，新增近乎纯黑的「纯黑」专注模式。")
            ),
            h("div", { className: "dsh37v-mark", "aria-hidden": "true" }, "37")
          ),
          h("div", { className: "dsh37v-grid" }, cards),
          h("div", { className: "dsh37v-zodiac" },
            h("div", { className: "dsh37v-zodiac-head" },
              h("h2", null, "星座星图"),
              h("span", null, "壁纸中央的星点连线会跟着换；默认按日期自动判断，也可以手动锁定。现在：" + signNowText)
            ),
            h("div", { className: "dsh37v-signs" }, signButtons)
          ),
          h("div", { className: "dsh37v-status" },
            h("span", { className: "dsh37v-status-dot", "aria-hidden": "true" }),
            h("div", null,
              h("b", null, "当前：" + active.label + " · " + active.title),
              h("span", null, pref === "auto" ? autoStatus() : active.desc)
            )
          ),
          h("div", { className: "dsh37v-footnote" }, "主题与星座会实时作用到 37 背景皮肤与玻璃界面，并保存到本机 localStorage；关闭或停用皮肤后此页仍保留你的选择。纯黑模式不是空背景：底色纯黑，所有会动会转的几何元素改为月白/白色线条继续呼吸；点击空白时同样有白色微光。想回到彩色画面切回「自动」或其它档即可。")
        )
      );
    }

    return {
      inject: ["slots"],
      apply: function (ctx) {
        ctx.effect(function () {
          var style = document.createElement("style");
          style.id = "dsh37v-style";
          style.textContent = VIEW_CSS;
          document.head.appendChild(style);
          return function () { if (style.parentNode) style.parentNode.removeChild(style); };
        }, "view-37-theme: styles");
        ctx.slots.inject("conversation.view", function () {
          return ctx.slots.register({
            name: "conversation.view",
            id: "theme37",
            order: 50,
            label: "37 · 主题"
          }, Theme37View);
        });
      }
    };
  }
});
