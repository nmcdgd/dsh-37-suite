# 37 · 数字几何背景（`dsh-skin-antigravity-37`）

把用户提供的「37 · 数字几何动态主题」壁纸做成 DeepSeek Harness 的整窗背景皮肤：壁纸铺在界面最底层，界面随本地时间自动换装——白天是浅蓝白「晨光玻璃」，夜里（21:00–06:30）是深靛紫罗兰「星云紫夜」暗玻璃。

- 包名：`dsh-skin-antigravity-37` ／ 版本 `0.6.0`
- 插件页里的名字：**37 · 数字几何背景**
- 宿主要求：DSH `^0.4.0-rc.2`（在 Windows Desktop 0.4.0-rc.2 实测）

## 怎么用

1. 安装并启用后立即生效，不需要重启。
2. 在「插件」页找到 **37 · 数字几何背景**，点右侧开关即可：
   - **运行中**：整窗铺壁纸 + 自动日夜玻璃界面 + 背景点击交互。
   - **已关闭**：壁纸、样式、颜色覆写、事件监听与日夜定时器一并撤掉，恢复启用前的原界面（包括你原本的深色主题）。
3. 偏好（是否启用）保存在当前 profile 里，重启后仍然有效。

## 它做了什么

- **背景层**：一个 `position: fixed; inset: 0; z-index: -1; pointer-events: none` 的 iframe 挂在 `body` 里，由本插件 Host 侧只读路由 `/skin-assets/antigravity-37/wallpaper.html` 提供单文件壁纸（零外部资源、底图与全部图形内嵌）。
- **不给 `#root` 加 `position` / `z-index`**：背景层留在根层叠上下文的负层级，弹窗、菜单、toast 仍在最上面（已实测模型菜单正常浮在壁纸上）。
- **日夜双主题（官方 `ctx.theme.overrideTokens()`）**：
  - 白天（06:30–21:00）：整套晨光玻璃覆盖，250 个 `--dsw-*` 变量，宿主偏好 light/dark 都保持浅色玻璃 + 深墨蓝字。
  - 夜晚（21:00–06:30）：254 个 `--dsw-*` 变量，基于宿主 dark tokens 的暗夜玻璃（深靛/紫罗兰半透明表面、月白文字、霓虹紫强调、暖金状态点）。每 30 秒与本机时间对照一次，到点自动热切换并在 `visibilitychange` 时复查。停用后所有层自动移除。
- **近乎无底的毛玻璃输入框**：聊天输入胶囊 `[data-composer-card]` 单独定制——白天是白 20%→6% 渐变 + `blur(16px) saturate(1.3)`；夜里是紫白 17%→10% 渐变 + 冷色高光描边。聊天输入可透出壁纸；表单、审批卡片、通知仍用各自较实的表面，保证可读。
- **主遮罩极轻**：白天 `--dsw-alias-bg-base` 仅 5% 白、侧栏 22% 白；夜里主遮罩 10% 深靛、侧栏 32% 深靛，让四时段的壁纸尽量完整可见。
- **背景点击交互（Host 转发）**：原版壁纸的 canvas 交互已恢复，iframe 仍是 `pointer-events:none` 不吃 UI 点击。宿主在真实 `pointerdown`（主键）落在「纯背景」时用 `postMessage` 把坐标转给壁纸，壁纸在自己的 window 重放同坐标 `mousedown`；`pointermove` 以约 30Hz 转发，驱动鼠标视差。效果：
  - 单击空白：展开小证明图案（D1 小斐波那契螺旋 / D2 小尺规圆 / D3 小黄金矩形 / D4 小曲线映射，以及嵌套三角），带水波涟漪与金蓝粒子；
  - 连点三处：三金点连成大三角并标出 0.618 黄金分割点；
  - 每点一次：右侧黄金螺旋点亮一个质数（2→37 共 12 个，进度显示在 37 下方，点满触发庆祝动画后重置）；
  - 无操作约 11 秒自动泛起小涟漪。
- **哪些点击不会触发壁纸**：`PRESS_SKIP_SELECTOR` 里的控件/内容（按钮、链接、输入框、可编辑区、`[data-composer-card]`、对话框、菜单、`p/span/li/pre/code/table/svg/img` 等），以及计算样式 cursor 不是 `auto`/`default` 的目标（pointer/text/grab/resize 等）。因此点按钮、菜单、聊天文字、代码、输入框、侧栏条目都不会误触发证明图案；只有露出的纯背景（箭头光标处）才会。监听是 passive 的，不 `preventDefault`，不影响选字、滚动和输入。
- **壁纸**：四时段渐变、多图层 canvas（点阵、尺规、三元组、六边形、同心圆、质数螺旋 2→37、海平线、分形岛屿、漂浮字形等）与星座星图；跟随本地真实时间自动流动。
- **三体旋转三角 · 3D 全息平面（v0.3.0，鼠标追踪）**：在画面左侧（`W*0.285, H*0.43`）挂一张透视网格平面；金、青、紫三枚三角形各自自旋（同时带反向旋转的内三角），沿三条略有差异的轨道相互追逐、轨道半径起伏，并带渐隐拖尾与细线牵引，像一组三体舞。整张平面随鼠标平滑倾斜/偏转/漂移（复用宿主的 `pointermove` 坐标转发），透视投影全用 Canvas 现画、零外部资源；夜里用 lighter 叠加发光，白天保持柔和低对比。`prefers-reduced-motion` 下冻结为静态构图。
- **官方会话视图「37 · 主题」（v0.6.0，配套插件 `dsh-view-37-theme` v0.3.0）**：通过官方 `conversation.view` 槽位注册页签，和 对话/轨迹/上下文/无限N代/编队/统计 一样由官方标签栏渲染（自动折叠、随会话挂卸）。视图页提供 **自动 / 清晨 / 白天 / 夜晚 / 纯黑** 五档（**黄昏已移除**）以及 **星座星图：自动 + 十二星座** 切换。主题写 `localStorage["dsh-skin-37:theme-pref:v1"]` 并派发 `dsh37:theme-pref` 让宿主皮肤切两套玻璃 token（夜晚/纯黑→星云紫夜暗玻璃，其余→晨光玻璃），同时 `postMessage({__dsh37Control:1,type:"theme",value})` 给壁纸 iframe；星座写 `localStorage["dsh-skin-37:sign-pref:v1"]`（`"auto"` 或 `"0".."11"`），用 `postMessage({__dsh37Control:1,type:"sign",value})` 驱动壁纸 `forcedSign`，iframe 每次 load 由皮肤 `onFrameLoad` 重放主题与星座。**纯黑是白色线稿模式，不是空背景**：壁纸用 `BLACK_PAL`（注意把颜色写成 `rgb(...)` 字符串，因为绘图辅助 `rgba(color,a)` 不解析 `#rrggbb`，写成 hex 会忽略透明度变成实心白块），背景 `#000`，跳过彩色 `drawWashes`，其余星图/星点/尺规/同心圆/六边形/质数螺旋/三体线框平面/波形山脊/漂浮字形全部继续动画并统一成白/月白线条；纯黑下波形与岛屿填充归零只留描边，三体平面片填充压到 32%，三角形仍自旋并带柔光；点击空白保留白色证明/三角/微光。旧的浮动 DOM「主题」胶囊已隐藏，不再出现在标签行旁。

## 为嵌入做的调整（相对原始压缩包）

- 默认 **24fps** 省电档（原版 30fps），`document.hidden` / 不可见时暂停，遵循 `prefers-reduced-motion`（冻结首帧、只每分钟重绘色板）。
- 默认**不播开机动画**；默认隐藏左下角设置按钮/面板，不读本地存储。
- **夜空改成「星云紫夜」**：`bgTop #090f3f → bgBottom #55168f`，`ink #dbe7ff`，`accent #66e0ff`，`gold #ffd36e`，`cream #fff6fc`，`star 1.05`，`tint #1b0a52 @ 0.42`。夜晚让水彩底图淡出（`baseOpacity 0.11`）露出饱和的靛紫天空渐变；同时在海浪/岛屿绘制里按 `star` 加入 `nightDamp`（夜里约 0.19 倍亮色填充），压掉底部刺眼的浅蓝光带。清晨/白天/黄昏的 `baseOpacity=1` 且 `star≤0.4 → nightDamp=1`，画面与原版保持一致（已用 ego 截图回归对照）。
- 原始压缩包与嵌入基线保留在 `extracted/antigravity-37-theme/` 与 `wallpaper-embed/`；宿主定制副本在 `src/wallpaper.html`（被 `assets/wallpaper.html` 引用）。
- 壁纸 URL 参数（加在 `WALLPAPER_ROUTE` 后）：`?theme=night`（`dawn|day|dusk|night|auto`，或 `?t=22` 精确小时）、`?fps=30` 改帧率、`?boot=1&bootms=1800` 开机动画、`?scrim=0.3` 压暗 / `?scrim=-0.25` 提亮（`&scrimColor=RRGGBB`）、`?interactive=1` 原版点击交互（宿主默认已带）、`?ui=1` 恢复壁纸自带设置面板。

## 外观微调

源工程在工作区的 `src/` 与 `tools/`：

| 想改什么 | 改哪里 |
| --- | --- |
| 白天主区/侧栏/卡片/气泡透明度与配色 | `src/palette.overrides.json` |
| 夜晚暗玻璃配色 | `src/palette.night.overrides.json` |
| 夜晚/清晨/白天壁纸色板、底图透明度；纯黑线稿 `BLACK_PAL`（`rgb(...)` 字符串） | `src/wallpaper.html` 的 `PALETTES`／`BLACK_PAL`（含 `baseOpacity`） |
| 夜晚海浪亮度抑制强度 | `src/wallpaper.html` → `drawWavesAndIsland` 的 `nightDamp` |
| 三体平面位置/大小/倾斜幅度 | `src/wallpaper.html` → `drawThreeBodyPlane` 的 `cx/cy/R/rotX/rotY/rotZ` |
| 输入框透明度 / 毛玻璃 | `src/client.template.js` 的 CSS（搜 `data-composer-card`） |
| 日/夜界面切换时间 | `src/client.template.js` 的 `NIGHT_FROM_HOUR`（21.0）与 `NIGHT_UNTIL_HOUR`（6.5） |
| 哪些地方允许触发壁纸点击 | `src/client.template.js` 的 `PRESS_SKIP_SELECTOR` 与 cursor 判定 |

改完执行 `node tools/build.mjs` 重新生成 `client.js` 与 `assets/wallpaper.html`，然后对插件行 `include:ui-skin-antigravity-37` 调一次 `plugin_manager set_plugin enabled:true`（或 UI 开关一次）热重载。

> `tools/extract-tokens.mjs` 从宿主安装包重新抽取调色板基线，换 DSH 版本后重跑它再 `build.mjs` 即可对齐新 token。

## 已知限制

- 皮肤自带日夜节奏，宿主设置里的「深色/浅色」不改变皮肤配色（要原界面就停用）。
- 暗/亮界面在 21:00 与 06:30 阈值切换；壁纸关键帧：夜保持到 05:30→07:30 过渡到清晨，09:30→12:00 转白天，16:30→18:48 开始转夜、21:00 全夜。阈值附近几分钟可能出现「半明半暗壁纸 + 刚切换的界面」，可自行微调 `NIGHT_FROM_HOUR`/`NIGHT_UNTIL_HOUR` 与 `KEYFRAMES`。
- 只有纯背景（箭头光标处）会触发壁纸交互；点文字/控件不会。触屏的 `pointerdown` 理论可用，未在触摸屏验证；`prefers-reduced-motion` 下壁纸冻结为首帧，点击动画基本不可见是预期行为。
- 动画常驻 + 指针转发会占用少量 GPU/CPU（24fps 上限、mousemove 约 30Hz）；长时间办公可一键停用。长时间功耗未测。
- 皮肤依赖 0.4.0-rc.2 的 `ctx.theme.overrideTokens`、`webServer.register` 以及 `#root > div`/`[data-composer-card]` 这两个布局锚点；DSH 大版本升级后若失效，按上表重跑抽取/调整即可。`engines.dsh` 已限定 `^0.4.0-rc.2`。
- 原始 37 壁纸的版权/来源归原包作者与用户提供方；本插件只做嵌入、配色与宿主交互适配，未新增外部美术素材。

## 文件

- `index.js` — Host 路由（仅 `GET/HEAD /skin-assets/antigravity-37/wallpaper.html`，需宿主认证）
- `client.js` — Client 注入（生成物：日夜两套 palette + iframe + 玻璃 CSS + 事件转发）
- `assets/wallpaper.html` — 嵌入版壁纸（由 `src/wallpaper.html` 生成：星云紫夜、底图淡出、海浪压暗、宿主输入桥）
- `locale/zh.json`、`locale/en.json`、`icon.svg`、`cordis.patch.yml`
