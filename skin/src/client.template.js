window.__ModuleLoader__.load({
  id: "dsh-skin-antigravity-37",
  factory: function () {
    "use strict";

    /** Layer identity for ctx.theme.overrideTokens (one layer per source). */
    var SOURCE = "dsh-skin-antigravity-37";
    /** Same-origin route served by this bundle's Host half (index.js). */
    var WALLPAPER_ROUTE = "skin-assets/antigravity-37/wallpaper.html";
    /** Enable the wallpaper's own proof / triangle / prime interactions; the host forwards gestures. */
    var WALLPAPER_QUERY = "?interactive=1";
    var ATTR = "data-dsh-skin-37";
    var FRAME_ID = "dsh-skin-37-wallpaper";
    var STYLE_ID = "dsh-skin-37-style";

    /**
     * A real pointer press becomes a wallpaper "proof" only when it lands on the bare backdrop:
     * never on controls, editable areas, composer, or text/content elements, and never when the
     * hovered target uses a non-default cursor (pointer, text, grab, resize ...).
     */
    var PRESS_SKIP_SELECTOR = [
      "a[href]", "area[href]", "button", "input", "textarea", "select", "option", "optgroup", "summary", "label", "fieldset",
      "[contenteditable='']", "[contenteditable='true']", "[contenteditable='plaintext-only']",
      "[role='button']", "[role='link']", "[role='menuitem']", "[role='menuitemcheckbox']", "[role='menuitemradio']",
      "[role='tab']", "[role='checkbox']", "[role='radio']", "[role='switch']", "[role='combobox']", "[role='option']",
      "[role='slider']", "[role='spinbutton']", "[role='textbox']", "[role='searchbox']", "[role='dialog']",
      "[role='alertdialog']", "[role='menu']", "[role='menubar']", "[role='listbox']", "[role='tree']", "[role='treeitem']",
      "[role='tooltip']", "[role='status']", "[role='alert']", "[role='progressbar']",
      "[data-composer-card]", "[data-composer-overlay]",
      "p", "span", "h1", "h2", "h3", "h4", "h5", "h6", "li", "ul", "ol", "dl", "dt", "dd", "pre", "code", "kbd", "samp",
      "table", "thead", "tbody", "tfoot", "tr", "td", "th", "blockquote", "figure", "figcaption",
      "img", "picture", "svg", "canvas", "video", "audio", "math"
    ].join(",");

    /**
     * Alias-token override layers. The skin follows the wallpaper's own day/night rhythm:
     * daytime uses the bright "晨光玻璃" light palette (also forced while the host prefers dark),
     * night uses a dark indigo-violet "星云紫夜" glass palette with light ink.
     */
    var TOKENS = /*__TOKENS_JSON__*/;
    var NIGHT_TOKENS = /*__NIGHT_TOKENS_JSON__*/;
    /** Local-time window in which the deep indigo night palette + dark glass UI are active. */
    var NIGHT_FROM_HOUR = 21.0;
    var NIGHT_UNTIL_HOUR = 6.5;

    function isNightNow() {
      var now = new Date();
      var hour = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
      return hour >= NIGHT_FROM_HOUR || hour < NIGHT_UNTIL_HOUR;
    }

    /** Manual wallpaper-time preference chosen in the header gear panel. */
    var THEME_PREF_KEY = "dsh-skin-37:theme-pref:v1";
    var SIGN_PREF_KEY = "dsh-skin-37:sign-pref:v1";
    var THEME_CHOICES = [
      { id: "auto", label: "自动", hint: "跟随本地时间流转" },
      { id: "dawn", label: "清晨", hint: "暖雾晨曦" },
      { id: "day", label: "白天", hint: "晴空奶油" },
      { id: "night", label: "夜晚", hint: "星云紫夜" },
      { id: "black", label: "纯黑", hint: "静谧纯黑 · 点击才有微光" }
    ];
    function normalizeThemePref(value) {
      return value === "dawn" || value === "day" || value === "night" || value === "black" ? value : "auto";
    }
    function readThemePref() {
      try { return normalizeThemePref(window.localStorage.getItem(THEME_PREF_KEY)); } catch (error) { return "auto"; }
    }
    function writeThemePref(value) {
      try { window.localStorage.setItem(THEME_PREF_KEY, normalizeThemePref(value)); } catch (error) {}
    }
    function normalizeSignPref(value) {
      if (value === null || value === undefined || value === "" || value === "auto" || value === "null") return "auto";
      var n = Number(value);
      return Number.isInteger(n) && n >= 0 && n < 12 ? String(n) : "auto";
    }
    function readSignPref() {
      try { return normalizeSignPref(window.localStorage.getItem(SIGN_PREF_KEY)); } catch (error) { return "auto"; }
    }
    /** Which of the two glass UI palettes should accompany the chosen wallpaper period? */
    function uiModeForPref(pref) {
      if (pref === "night" || pref === "black") return "night";
      if (pref === "auto") return isNightNow() ? "night" : "day";
      return "day";
    }

    var SETTINGS_CSS = `
.dsh37-settings-btn, .dsh37-theme-panel { display: none !important; } /* 已升级为官方会话视图页签插件 dsh-view-37-theme，旧的浮动胶囊隐藏 */
.dsh37-settings-btn { position: fixed; z-index: 60; display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px 0 8px; border-radius: 999px; cursor: pointer; font: 600 12px/1 "Microsoft YaHei","PingFang SC","Segoe UI",sans-serif; letter-spacing: .3px; white-space: nowrap; color: #1d3d60; background: rgba(250,252,255,.62); border: 1px solid rgba(47,111,168,.30); box-shadow: 0 2px 8px rgba(24,72,118,.10), inset 0 1px 0 rgba(255,255,255,.55); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); transition: background .18s ease, border-color .18s ease, transform .18s ease, color .18s ease; }
.dsh37-settings-btn:hover { background: rgba(255,255,255,.86); border-color: rgba(47,111,168,.55); transform: translateY(-1px); }
.dsh37-settings-btn:active { transform: translateY(0) scale(.97); }
.dsh37-settings-btn svg { width: 14px; height: 14px; display: block; color: #b8842a; flex: none; }
.dsh37-settings-btn .dsh37-dot { width: 6px; height: 6px; border-radius: 50%; background: #2f6fa8; box-shadow: 0 0 0 2px rgba(47,111,168,.18); flex: none; }
html[data-dsh-skin-37='night'] .dsh37-settings-btn { color: #e3e9ff; background: rgba(34,38,98,.62); border-color: rgba(190,200,255,.30); box-shadow: 0 4px 14px rgba(4,6,30,.35), inset 0 1px 0 rgba(255,255,255,.12); }
html[data-dsh-skin-37='night'] .dsh37-settings-btn:hover { background: rgba(56,62,140,.86); border-color: rgba(255,209,102,.55); }
html[data-dsh-skin-37='night'] .dsh37-settings-btn svg { color: #ffd166; }
html[data-dsh-skin-37='night'] .dsh37-settings-btn .dsh37-dot { background: #ffd166; box-shadow: 0 0 0 2px rgba(255,209,102,.20); }
.dsh37-theme-panel { position: fixed; z-index: 61; width: 286px; padding: 13px 13px 11px; border-radius: 18px; box-sizing: border-box; color: #16304d; background: rgba(249,252,255,.965); border: 1px solid rgba(47,111,168,.26); box-shadow: 0 18px 46px rgba(20,55,100,.22), 0 2px 8px rgba(20,55,100,.10), inset 0 1px 0 rgba(255,255,255,.75); -webkit-backdrop-filter: blur(20px) saturate(1.2); backdrop-filter: blur(20px) saturate(1.2); font-family: "Microsoft YaHei","PingFang SC","Segoe UI",sans-serif; opacity: 0; visibility: hidden; pointer-events: none; transform: translateY(-6px) scale(.98); transform-origin: 80% 0; transition: opacity .16s ease, transform .16s ease, visibility .16s; }
.dsh37-theme-panel.is-open { opacity: 1; visibility: visible; pointer-events: auto; transform: translateY(0) scale(1); }
html[data-dsh-skin-37='night'] .dsh37-theme-panel { color: #eef2ff; background: rgba(24,26,76,.965); border-color: rgba(190,200,255,.30); box-shadow: 0 22px 56px rgba(2,4,24,.55), 0 2px 10px rgba(2,4,24,.35), inset 0 1px 0 rgba(255,255,255,.14); }
.dsh37-theme-head { display: flex; align-items: flex-start; gap: 10px; padding: 2px 3px 9px; }
.dsh37-theme-head b { display: block; font-size: 14px; letter-spacing: .4px; font-weight: 700; }
.dsh37-theme-head span { display: block; margin-top: 3px; font-size: 11px; letter-spacing: .3px; opacity: .66; }
.dsh37-theme-close { margin-left: auto; width: 24px; height: 24px; padding: 0; border-radius: 50%; border: 1px solid rgba(47,111,168,.22); background: rgba(255,255,255,.45); color: inherit; font-size: 15px; line-height: 20px; cursor: pointer; opacity: .72; flex: none; }
.dsh37-theme-close:hover { opacity: 1; border-color: #c9a24b; }
html[data-dsh-skin-37='night'] .dsh37-theme-close { background: rgba(255,255,255,.08); border-color: rgba(190,200,255,.24); }
.dsh37-theme-list { display: flex; flex-direction: column; gap: 5px; }
.dsh37-opt { display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 10px; border-radius: 12px; border: 1px solid transparent; background: transparent; color: inherit; font: inherit; font-size: 13px; line-height: 1.2; text-align: left; cursor: pointer; transition: background .15s ease, border-color .15s ease; }
.dsh37-opt:hover { background: rgba(47,111,168,.09); }
html[data-dsh-skin-37='night'] .dsh37-opt:hover { background: rgba(190,200,255,.09); }
.dsh37-opt .dsh37-swatch { width: 22px; height: 22px; border-radius: 8px; flex: none; border: 1px solid rgba(255,255,255,.65); box-shadow: 0 2px 6px rgba(20,30,80,.18), inset 0 0 0 1px rgba(0,0,0,.06); }
.dsh37-opt[data-dsh37-theme='auto'] .dsh37-swatch { background: conic-gradient(from 20deg, #cfe6f2, #c9e6f7, #f6ddc0, #55168f, #4b1f7a, #cfe6f2); }
.dsh37-opt[data-dsh37-theme='dawn'] .dsh37-swatch { background: linear-gradient(140deg, #cfe6f2, #f7efe3 58%, #f2c894); }
.dsh37-opt[data-dsh37-theme='day'] .dsh37-swatch { background: linear-gradient(140deg, #c9e6f7, #eef6fb 55%, #fdfaf2); }
.dsh37-opt[data-dsh37-theme='dusk'] .dsh37-swatch { background: linear-gradient(140deg, #b9c8e8, #d9c8e8 45%, #f6ddc0); }
.dsh37-opt[data-dsh37-theme='night'] .dsh37-swatch { background: linear-gradient(140deg, #090f3f, #31176f 55%, #55168f); }
.dsh37-opt b { font-weight: 600; letter-spacing: .3px; }
.dsh37-opt i { margin-left: auto; font-style: normal; font-size: 11px; opacity: .58; white-space: nowrap; }
.dsh37-opt .dsh37-check { width: 16px; height: 16px; border-radius: 50%; border: 1.5px solid currentColor; opacity: .32; flex: none; display: inline-flex; align-items: center; justify-content: center; }
.dsh37-opt.is-active { border-color: rgba(201,162,75,.68); background: rgba(201,162,75,.13); }
.dsh37-opt.is-active .dsh37-check { opacity: 1; border-color: #c9a24b; background: #c9a24b; }
.dsh37-opt.is-active .dsh37-check:after { content: ""; width: 7px; height: 4px; border-left: 1.8px solid #fff; border-bottom: 1.8px solid #fff; transform: translateY(-1px) rotate(-45deg); }
html[data-dsh-skin-37='night'] .dsh37-opt.is-active { border-color: rgba(255,209,102,.66); background: rgba(255,209,102,.14); }
html[data-dsh-skin-37='night'] .dsh37-opt.is-active .dsh37-check { border-color: #ffd166; background: #ffd166; }
html[data-dsh-skin-37='night'] .dsh37-opt.is-active .dsh37-check:after { border-color: #241a05; }
.dsh37-theme-foot { margin-top: 9px; padding: 8px 4px 1px; border-top: 1px solid rgba(47,111,168,.14); font-size: 11px; line-height: 1.55; opacity: .64; }
html[data-dsh-skin-37='night'] .dsh37-theme-foot { border-top-color: rgba(190,200,255,.16); }
`;

    var CSS = [
      /* The wallpaper iframe sits underneath the app; the whole window keeps a pale fallback while it loads. */
      "html[" + ATTR + "] { background-color: #eaf3fc !important; color-scheme: light !important; }",
      /* Night fallback: deep indigo while the iframe loads, dark native controls. Later rule wins. */
      "html[" + ATTR + "='night'] { background-color: #0a0d30 !important; color-scheme: dark !important; }",
      "html[" + ATTR + "] body { background: transparent !important; background-color: transparent !important; }",
      /* One isolated bottom layer. It sits at negative z-index in the ROOT stacking context, below every
         in-flow / positioned app node, so #root NEVER gets position or z-index of its own: no extra
         stacking context is created and dialogs, menus and toasts portalled outside #root stay on top.
         (Same principle as dsh-ui-appearance / dsh-plugin-wallpaper.) */
      "iframe#" + FRAME_ID + " { position: fixed !important; inset: 0 !important; left: 0 !important; top: 0 !important;",
      "  width: 100vw !important; height: 100vh !important; max-width: none !important; max-height: none !important; margin: 0 !important; padding: 0 !important;",
      "  border: 0 !important; border-radius: 0 !important; display: block !important; z-index: -1 !important; isolation: isolate !important; pointer-events: none !important;",
      "  user-select: none !important; -webkit-user-drag: none !important; background: transparent !important; opacity: 1 !important; visibility: visible !important; }",
      /* #root keeps the host's own layout; only its paint is made see-through so the centre veil
         (bg-base) and sidebar fill tokens colour the glass above the wallpaper. */
      "html[" + ATTR + "] #root { background: transparent !important; }",
      "html[" + ATTR + "] #root > div { background-color: transparent !important; }",
      /* Windows in-frame caption strip (if present) gets a lighter glass than the sidebar body. */
      "html[" + ATTR + "][data-windows-titlebar] #root > div::before { background-color: rgba(242, 248, 254, 0.62) !important; }",
      "html[" + ATTR + "='night'][data-windows-titlebar] #root > div::before { background-color: rgba(16, 18, 56, 0.55) !important; }",
      /* Composer capsule: frosted glass instead of the opaque white input card. The stable
         data-composer-card attribute targets only the chat composer; forms, approval cards and
         notices keep their own readable surface tokens. */
      "html[" + ATTR + "] [data-composer-card] { background: linear-gradient(180deg, rgba(255, 255, 255, 0.20), rgba(246, 250, 255, 0.06)) !important;",
      "  -webkit-backdrop-filter: blur(16px) saturate(1.3) !important; backdrop-filter: blur(16px) saturate(1.3) !important;",
      "  box-shadow: 0 10px 32px rgba(26, 72, 118, 0.11), 0 2px 8px rgba(26, 72, 118, 0.06), inset 0 0 0 1px rgba(255, 255, 255, 0.34) !important; }",
      /* Composer at night: smoked violet glass with the same near-invisible body, plus a cool rim light. */
      "html[" + ATTR + "='night'] [data-composer-card] { background: linear-gradient(180deg, rgba(150, 160, 255, 0.17), rgba(16, 20, 58, 0.10)) !important;",
      "  -webkit-backdrop-filter: blur(16px) saturate(1.3) !important; backdrop-filter: blur(16px) saturate(1.3) !important;",
      "  box-shadow: 0 10px 32px rgba(4, 6, 26, 0.30), 0 2px 8px rgba(4, 6, 26, 0.20), inset 0 0 0 1px rgba(200, 212, 255, 0.24) !important; }",
      "html[" + ATTR + "] [data-composer-card] .dsh-empty-editor, html[" + ATTR + "] [data-composer-card] [contenteditable] { background: transparent !important; }",
      /* Soften embedded surfaces that sit directly on the wallpaper. */
      "html[" + ATTR + "] ::selection { background: rgba(201, 162, 75, 0.32) !important; }"
    ].join("\n");

    function setAttrs(doc, on, mode) {
      var targets = [doc.documentElement, doc.body];
      for (var i = 0; i < targets.length; i++) {
        if (!targets[i]) continue;
        if (on) targets[i].setAttribute(ATTR, mode === "night" ? "night" : "day");
        else targets[i].removeAttribute(ATTR);
      }
    }

    function installWallpaper(ctx) {
      ctx.effect(function () {
        var doc = document;
        var view = doc.defaultView || window;

        var previous = doc.getElementById(FRAME_ID);
        if (previous) previous.remove();

        var style = doc.createElement("style");
        style.id = STYLE_ID;
        style.textContent = CSS + SETTINGS_CSS;
        doc.head.appendChild(style);

        var frame = doc.createElement("iframe");
        frame.id = FRAME_ID;
        frame.title = "37 · 数字几何动态壁纸";
        frame.setAttribute("aria-hidden", "true");
        frame.setAttribute("tabindex", "-1");
        frame.setAttribute("frameborder", "0");
        frame.setAttribute("scrolling", "no");
        try {
          frame.src = new URL(WALLPAPER_ROUTE + WALLPAPER_QUERY, doc.baseURI).href;
        } catch (error) {
          frame.src = "/" + WALLPAPER_ROUTE + WALLPAPER_QUERY;
        }
        if (doc.body.firstChild) doc.body.insertBefore(frame, doc.body.firstChild);
        else doc.body.appendChild(frame);
        var onFrameLoad = function () { sendThemeToFrame(readThemePref()); sendSignToFrame(readSignPref()); };
        frame.addEventListener("load", onFrameLoad);

        /* Forward gestures to the same-origin wallpaper document. The iframe keeps
           pointer-events:none, so the UI never loses a click; the bridge inside the
           wallpaper replays a synthetic mousedown / mousemove on its own window. */
        var postPointer = function (kind, x, y) {
          try {
            var targetWindow = frame.contentWindow;
            if (targetWindow) targetWindow.postMessage({ __dsh37Input: 1, kind: kind, x: x, y: y }, "*");
          } catch (error) { /* decorative only: never disturb the host UI */ }
        };
        var onPointerDown = function (event) {
          if (event.button !== 0 || event.isPrimary === false) return;
          var target = event.target;
          if (!target || target.nodeType !== 1) return;
          if (target.closest("#" + FRAME_ID)) return;
          if (target.closest(PRESS_SKIP_SELECTOR)) return;
          var cursor = "";
          try { cursor = view.getComputedStyle(target).cursor; } catch (error) { return; }
          if (cursor !== "auto" && cursor !== "default") return;
          postPointer("press", event.clientX, event.clientY);
        };
        var lastMove = 0;
        var onPointerMove = function (event) {
          var now = view.performance.now();
          if (now - lastMove < 33) return;
          lastMove = now;
          postPointer("move", event.clientX, event.clientY);
        };
        view.addEventListener("pointerdown", onPointerDown, true);
        view.addEventListener("pointermove", onPointerMove, { capture: true, passive: true });

        /* ---------- 37 · 背景主题设置：顶部标签行旁的小齿轮按钮 + 四时段面板 ---------- */
        var themePref = readThemePref();
        function sendThemeToFrame(pref) {
          try {
            if (frame.contentWindow) frame.contentWindow.postMessage({ __dsh37Control: 1, type: "theme", value: pref }, "*");
          } catch (error) {}
        }
        function sendSignToFrame(sign) {
          try {
            if (frame.contentWindow) frame.contentWindow.postMessage({ __dsh37Control: 1, type: "sign", value: normalizeSignPref(sign) }, "*");
          } catch (error) {}
        }

        var settingsBtn = doc.createElement("button");
        settingsBtn.type = "button";
        settingsBtn.className = "dsh37-settings-btn";
        settingsBtn.title = "37 · 背景主题设置";
        settingsBtn.setAttribute("aria-label", "37 · 背景主题设置");
        settingsBtn.setAttribute("aria-haspopup", "dialog");
        settingsBtn.setAttribute("aria-expanded", "false");
        settingsBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.7 20 7.35v9.3L12 21.3 4 16.65v-9.3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.7" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 11.1v1.8M11.1 12h1.8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg><span>主题</span><i class="dsh37-dot" aria-hidden="true"></i>';
        doc.body.appendChild(settingsBtn);

        var settingsPanel = doc.createElement("div");
        settingsPanel.className = "dsh37-theme-panel";
        settingsPanel.setAttribute("role", "dialog");
        settingsPanel.setAttribute("aria-label", "37 · 背景主题设置");
        var panelHtml = '<div class="dsh37-theme-head"><div><b>37 · 背景主题</b><span>四时段流转 / 手动锁定</span></div><button type="button" class="dsh37-theme-close" aria-label="关闭" title="关闭">×</button></div><div class="dsh37-theme-list">';
        for (var ci = 0; ci < THEME_CHOICES.length; ci++) {
          var choice = THEME_CHOICES[ci];
          panelHtml += '<button type="button" class="dsh37-opt" data-dsh37-theme="' + choice.id + '" aria-pressed="false"><span class="dsh37-swatch" aria-hidden="true"></span><b>' + choice.label + '</b><i>' + choice.hint + '</i><span class="dsh37-check" aria-hidden="true"></span></button>';
        }
        panelHtml += '</div><div class="dsh37-theme-foot">选「夜晚」会同步切换星云紫夜暗玻璃界面，其余时段为晨光玻璃。手动选择只改变壁纸显示与界面配色，不改系统时间。</div>';
        settingsPanel.innerHTML = panelHtml;
        doc.body.appendChild(settingsPanel);

        function syncThemeSelection() {
          var opts = settingsPanel.querySelectorAll("[data-dsh37-theme]");
          for (var i = 0; i < opts.length; i++) {
            var active = opts[i].getAttribute("data-dsh37-theme") === themePref;
            opts[i].classList.toggle("is-active", active);
            opts[i].setAttribute("aria-pressed", active ? "true" : "false");
          }
        }
        function applyThemePref(value) {
          themePref = normalizeThemePref(value);
          writeThemePref(themePref);
          syncThemeSelection();
          sendThemeToFrame(themePref);
          try { view.dispatchEvent(new view.CustomEvent("dsh37:theme-pref", { detail: themePref })); } catch (error) {}
        }
        function closeThemePanel() {
          settingsPanel.classList.remove("is-open");
          settingsBtn.setAttribute("aria-expanded", "false");
        }
        function findSettingsAnchor() {
          var tablist = doc.querySelector("[data-conversation-tabs]");
          if (!tablist || !tablist.isConnected) return null;
          var r = tablist.getBoundingClientRect();
          if (r.width < 50 || r.height < 8 || r.bottom < 0 || r.top > view.innerHeight) return null;
          var host = tablist.parentElement;
          var right = r.right;
          if (host) {
            var kids = host.children;
            for (var i = 0; i < kids.length; i++) {
              if (kids[i] === settingsBtn || kids[i] === settingsPanel) continue;
              var kr = kids[i].getBoundingClientRect();
              if (kr.width > 0 && kr.height > 0 && kr.top < r.bottom + 12 && kr.bottom > r.top - 12) right = Math.max(right, kr.right);
            }
            var hr = host.getBoundingClientRect();
            if (hr.width > 0) right = Math.min(right, hr.right - 2);
          }
          var x = right + 14;
          if (x + 84 > view.innerWidth - 8) x = Math.max(8, view.innerWidth - 92);
          return { x: x, centerY: r.top + Math.min(r.height, 35) / 2 };
        }
        function positionSettings() {
          var anchor = findSettingsAnchor();
          if (!anchor) {
            settingsBtn.style.display = "none";
            closeThemePanel();
            return;
          }
          settingsBtn.style.display = "inline-flex";
          settingsBtn.style.left = Math.round(anchor.x) + "px";
          settingsBtn.style.top = Math.round(anchor.centerY - 14) + "px";
          if (settingsPanel.classList.contains("is-open")) {
            var br = settingsBtn.getBoundingClientRect();
            var pw = 286;
            var left = Math.min(Math.max(8, br.right - pw), Math.max(8, view.innerWidth - pw - 8));
            var ph = settingsPanel.offsetHeight || 300;
            var top = br.bottom + 8;
            if (top + ph > view.innerHeight - 8) top = Math.max(8, br.top - ph - 8);
            settingsPanel.style.left = Math.round(left) + "px";
            settingsPanel.style.top = Math.round(top) + "px";
          }
        }
        function onSettingsBtnClick(ev) {
          ev.preventDefault();
          ev.stopPropagation();
          if (settingsPanel.classList.contains("is-open")) { closeThemePanel(); return; }
          positionSettings();
          settingsPanel.classList.add("is-open");
          settingsBtn.setAttribute("aria-expanded", "true");
        }
        function onSettingsPanelClick(ev) {
          var t = ev.target;
          if (!t || !t.closest) return;
          var opt = t.closest("[data-dsh37-theme]");
          if (opt) { applyThemePref(opt.getAttribute("data-dsh37-theme")); return; }
          if (t.closest(".dsh37-theme-close")) closeThemePanel();
        }
        function onOutsidePointerDown(ev) {
          if (!settingsPanel.classList.contains("is-open")) return;
          var t = ev.target;
          if (t && (settingsBtn.contains(t) || settingsPanel.contains(t))) return;
          closeThemePanel();
        }
        function onSettingsKeyDown(ev) {
          if (ev.key === "Escape" && settingsPanel.classList.contains("is-open")) closeThemePanel();
        }
        settingsBtn.addEventListener("click", onSettingsBtnClick);
        settingsPanel.addEventListener("click", onSettingsPanelClick);
        view.addEventListener("pointerdown", onOutsidePointerDown, true);
        view.addEventListener("keydown", onSettingsKeyDown, true);
        view.addEventListener("resize", positionSettings);
        var settingsTimer = view.setInterval(positionSettings, 180);
        syncThemeSelection();
        positionSettings();

        return function () {
          view.clearInterval(settingsTimer);
          settingsBtn.removeEventListener("click", onSettingsBtnClick);
          settingsPanel.removeEventListener("click", onSettingsPanelClick);
          view.removeEventListener("pointerdown", onOutsidePointerDown, true);
          view.removeEventListener("keydown", onSettingsKeyDown, true);
          view.removeEventListener("resize", positionSettings);
          frame.removeEventListener("load", onFrameLoad);
          if (settingsBtn.parentNode) settingsBtn.parentNode.removeChild(settingsBtn);
          if (settingsPanel.parentNode) settingsPanel.parentNode.removeChild(settingsPanel);
          view.removeEventListener("pointerdown", onPointerDown, true);
          view.removeEventListener("pointermove", onPointerMove, true);
          if (frame.parentNode) frame.parentNode.removeChild(frame);
          if (style.parentNode) style.parentNode.removeChild(style);
        };
      }, "skin-37: wallpaper layer");
    }

    return {
      inject: ["theme"],
      apply: function (ctx) {
        /* Palette first so the first painted frame already matches the wallpaper. The layer is
           swapped again whenever local time crosses into / out of the night window. */
        ctx.effect(function () {
          var doc = document;
          var win = doc.defaultView || window;
          function modeNow() { return uiModeForPref(readThemePref()); }
          function tokensFor(mode) { return mode === "night" ? NIGHT_TOKENS : TOKENS; }
          var mode = modeNow();
          var release = ctx.theme.overrideTokens(SOURCE, tokensFor(mode));
          setAttrs(doc, true, mode);
          function check() {
            var next = modeNow();
            if (next === mode) return;
            mode = next;
            /* Same source replaces the whole layer; the previous disposer becomes a no-op. */
            release = ctx.theme.overrideTokens(SOURCE, tokensFor(mode));
            setAttrs(doc, true, mode);
          }
          var timer = win.setInterval(check, 30000);
          win.addEventListener("visibilitychange", check);
          win.addEventListener("dsh37:theme-pref", check);
          return function () {
            win.clearInterval(timer);
            win.removeEventListener("visibilitychange", check);
            win.removeEventListener("dsh37:theme-pref", check);
            release();
            setAttrs(doc, false);
          };
        }, "skin-37: 晨光玻璃 / 星云紫夜 palette");
        installWallpaper(ctx);
      }
    };
  }
});
