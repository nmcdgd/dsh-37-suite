# 37 · 主题工坊（官方会话视图插件）· `dsh-view-37-theme` v0.3.0

注册到 DSH 官方 `conversation.view` 槽位，页签显示 **「37 · 主题」**，排在「统计」之后，和其他原生/插件页签一样由官方标签栏渲染、自动折叠、随会话挂载/卸载。

- 视图内容：`37 · 主题工坊` 页面，五张玻璃卡片：**自动 / 清晨 / 白天 / 夜晚 / 纯黑**（黄昏已移除）。
- 主题选择（v0.2.0）：写 `localStorage['dsh-skin-37:theme-pref:v1']`，派发 `window` 自定义事件 `dsh37:theme-pref` 让皮肤立即切换日夜玻璃 token；同时 `postMessage({__dsh37Control:1,type:'theme',value})` 给 `iframe#dsh-skin-37-wallpaper` 实时切换壁纸。旧的浮动 DOM「主题」胶囊已隐藏。
- 纯黑线稿（v0.3.0）：**不是空背景**。壁纸切到 `BLACK_PAL` 白色线稿调色板（`rgb(242,246,255)` / `rgb(255,255,255)` / `rgb(233,238,255)`，修复了 `rgba()` 不解析 `#rrggbb` 导致实心白块的问题）：底色 `#000`，跳过彩色水彩 washes，但星图、星点、尺规、同心圆/六边形、质数螺旋、三体旋转线框平面、水波/岛屿描边、漂浮字形全部继续动画；波浪/岛屿的灰色填充在纯黑下归零，只留月白描边；三体平面填充压到约 1/3，像细线全息网。点击空白仍有白色证明/三角/微光。界面用星云紫夜暗玻璃。
- **星座切换（v0.3.0）**：工坊卡片下方新增「星座星图」区域，13 个按钮：**自动 + 十二星座**（♈白羊 … ♓双鱼）。「自动」按当天日期判断（工坊显示「今天 摩羯座」等）；点任一星座锁定，写 `localStorage['dsh-skin-37:sign-pref:v1']`（`"auto"` 或 `"0".."11"`）并 `postMessage({__dsh37Control:1,type:'sign',value})` 给壁纸 iframe；壁纸 `forcedSign` 立即重算中央星图、星座符号、中英文名与日期区间，skin 的 `onFrameLoad` 也会重放 `type:'sign'`，iframe 热重载不丢。实测：选射手座 → 按钮金色高亮、UI 标题变「已锁定 ♐ 射手座」、壁纸中央连线和文字由 `CAPRICORN 摩羯座` 换成 `SAGITTARIUS 射手座`；切回自动恢复。注意：星座与主题互相独立，切换主题不会重置星座。
- 依赖：皮肤 `dsh-skin-antigravity-37 >= 0.6.0`（提供 iframe、sign/theme 监听与 `BLACK_PAL` 白色线稿）；无宿主逻辑，`index.js` 仅占位空实现。客户端 `client.js` 直接由 `window.__ModuleLoader__.load` 注册，React 来自宿主的 `require("react")`，无需构建。
- 许可：MIT（本插件自有 UI 代码）。
