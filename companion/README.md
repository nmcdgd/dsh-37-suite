# 37 · 像素双宠（打版 v0.8.0）· `dsh-companion-37`

依附在 DSH 主对话或右侧侧边对话输入框框沿的两只像素小伙伴（黑曜棱镜原版骨架帧）+ 一个弹簧滞后的柔光彗星鼠标挂件。**独立伴生小插件**，不修改壁纸皮肤 `dsh-skin-antigravity-37`。

> **v0.8.0 会话跟随**：宠物现在跟随当前活动会话——默认在主对话输入框上沿；打开或切换到右侧侧边对话（Side conversation），或点击侧边对话的输入框/区域时，两只宠物会自动跑到侧边对话的 composer 上沿；再点击主输入框或主对话区域就回到主对话。`state.activeKind` 记录 `main`/`side`，`findComposerCard()` 每次扫描同时找 main composer（main slot + `variant="main"`）与 side composer（`[data-sidechat], [data-sidebar-chat]` 内最大的可见 `[data-composer-card]`），由焦点、点击、`sideKey`（`data-composer-session` 或节点 id）出现/切换决定活动目标；子代理侧栏、review 预览和 dockkit 浮窗仍排除。打字、标点反应、回车/发送按钮对活动的侧边输入框同样生效。
> **v0.7.0 光标与不挡字**：鼠标挂件改成弹簧滞后的柔光彗星（K=220、ζ=0.95，1500px/s 时约滞后 100px；230ms 尾迹收拢）；命中聊天文字/输入框/按钮/可编辑区时整层约 120–170ms 淡出。
> **v0.6.0 视觉更新**：宠物说话气泡换成 8-bit 像素贴纸风（奶油/冰蓝纸底、深蓝像素框、硬投影、阶梯像素尾巴），不再是圆角玻璃胶囊。
> **v0.5.0 重力 + 双向叠头**：宠物不再被钉在框沿，也不是浮空摆件。拖住可以拎高，松手后受重力自然下落，落回输入框上沿或落在另一只的头顶。**紫猫可以站在鲸鱼头上，鲸鱼也可以站在紫猫头上**；叠塔会稳定保持（不再 3 秒自动散），并跨热重载/重启记住横向位置与叠放关系。拖动底层会抽走支撑，上层自然掉落；双击任意一只回默认框角（底下的塔会跟着移动或重新落地）。点空白背景不再惊动宠物；磁力光点保持关闭。

![角色帧预览](mockups/prism-frames-preview.png)

## 两只像素宠物

- 像素帧由 Obsidian Prism 原版 `clawd-mascot/rig` 导出（`cat` 紫猫、`whale` 小鲸鱼，PX=3）：尾巴循环、眨眼、喷水三帧、`pet/happy/tilt/wow/salute/walkA/B` 等。来源/许可见下。
- **默认站位**：小鲸鱼在当前活动 composer 的左上角、紫猫在右上角，紧贴输入框上沿；输入框多行增高/窗口缩放/切会话时保持贴合。主对话是默认会话；侧边对话成为当前会话时宠物会到侧边输入框上沿；两处都不可用时隐藏宠物，鼠标彗星仍可用。
- **跟随主对话或侧边对话**（v0.8.0）：`findMainComposerCard()` 仍严格限定 `[data-slot="main.conversation"] [data-conversation-content][data-conversation-variant="main"]`；`findSideComposerCard()` 只从 `[data-sidechat], [data-sidebar-chat]` 的侧边对话根里取可见 `[data-composer-card]`，并排除 `[inert]`、隐藏/零尺寸和视口外卡片。`findComposerCard()` 的选择顺序：当前焦点在某个候选 composer 内 → 选它；否则如果 `sideKey !== state.lastSideKey`（新开侧边对话、切换到另一个 side session、侧边面板重新出现或关闭）→ 新出现选 side、消失选 main；否则维持 `state.activeKind`。`onGlobalPointerDown`/`onFocusIn` 在点击或聚焦主对话区域、右栏侧边对话面板及其 composer 时更新 `activeKind` 并把下一次扫描提前到下一帧（平时 350ms 扫描一次）。右栏全屏时主 composer 不再作为候选（被盖住），侧边 composer 仍可停靠；关闭侧边对话后回到主 composer。`onInputEvent/onCompositionEnd/onKeyDown/onGlobalPointerDown` 用 `composerKind(card)` 判断 main 或 side，活动输入框里的输入、中文合成、回车与发送按钮都会驱动宠物，但子代理/review 的 embedded composer 仍不触发。
- **拖动、重力与落地**（`src/companion.template.js` → `stepPet` / `onPointerMove` / `onPointerUp`）：
  - 按住任一只可在输入框上方自由拎高（水平仍保持在输入框范围内，不会丢到屏幕外；向下不能穿入输入框）。
  - 松手后 `vy=0` 开始自由落体，`GRAVITY=2300 px/s²`、最大 1800 px/s，`dt` 限制在 1–50ms 防跳帧。每帧只允许落在它**从上往下穿过**的支撑面（不会瞬移吸附）：
    - 下方有另一只、且水平中心距 < `min(wA,wB)*0.66`（约 31.7px）→ 落在对方头顶；
    - 否则落到输入框上沿（`rimBottomY = card.top + 4`）。
  - 落地砸得重会有挤压回弹（`is-happy` 短动画 + 小星芒/爱心）；落到头顶会冒爱心、星芒和气泡（猫「登高望远喵！」，鲸鱼「上面风景更好～」）。
- **叠头位置**：`supportOffset` 鲸鱼=23px（猫坐在鲸背）、猫=5px（鲸鱼趴在猫耳上）；叠好后上层跟随底层的横向位置，底层持续轻微承重挤扁、上层轻晃；两层为上限（只有两只）。**无自动超时散架**。
  - 拖动底层：`bottom.dragging` 使上层立即失去有效支撑并开始下落（落到上沿或重新落到被拖走的底层新位置）。
  - 拖动上层：上层离开，底层留在原处。双击底层归位会把仍在它头上的上层一起带走；双击上层只归位上层。
- **持久化**：`localStorage` 键 `dsh-comp37:positions:v1`，每只保存 `{ rx, on? }`（`rx` 相对输入框左边界；`on` 表示站在哪只头上）。`restorePositions` 重建叠塔（`pendingRest`、`restDx`）；若支撑关系失效则按普通上沿位置继续物理落地。双击归位会清掉该只的 `custom`/`rest` 并重存。
- **互动**：空闲摇尾眨眼；打字时猫抖耳、鲸喷水；草稿 `？/?` 结尾猫歪头，`！/!` 结尾鲸惊跳（只读 `[data-composer-input]` 末尾，2.2 秒冷却，合成输入中不判断）；发送（Enter 或点发送按钮后草稿清空）一起敬礼；AI 运行中鲸喷水值班；完成一起欢呼撒星；点一下冒爱心+一句本地短台词（1.5 秒左右）。全部零模型调用、默认无音效、不读正文不回传。
- **点界面空白背景**：宠物不参与、不移动。只有发送按钮点击用于判断庆祝时机。

## 鼠标柔光彗星（v0.7.0 重做）

- 透明 Canvas（`pointer-events:none`，z-index 1，在宠物下面、UI 上面）实时绘制。**不再有椭圆轨道、环线或大三角围绕指针**；改成一颗跟在后面的柔光头部 + 230ms 生命期的柔光尾迹 + 稀疏小星芒。
- **追不上手感**：头部位置用阻尼弹簧追真实指针，`K=220`、`ζ=0.95`、`C=2ζ√K≈28.17`、`dt=4–50ms`、速度上限 2500px/s；每帧 `v += ((target-x)*K - v*C)*dt; x += v*dt`。高速时滞后约 `v/√K`（1500px/s 约 100px），停手约 250–320ms 收拢；位移跳变 >460px（瞬移/切窗口回来）直接 snap，避免拉出长条。
- **尾迹**：头部每移动 ≥6px 记一个点，最多 20 个，寿命 230ms、按年龄平方衰减；宽点在最前、旧点越来越细。金/青/紫三色柔和光斑（夜版加 `lighter` 叠加，白天用较深琥珀/蓝/靛）；每个采样按位置轻叠 1–2 个小四角星。静止不产生新尾迹，只剩半径约 17px 的柔和头部光晕和 3 颗绕它 9.5×4.2px 小椭圆转的微光点。
- **不挡字**：`cursorIsOverTextOrControl(x,y)` 用 `document.elementFromPoint` 命中 `[data-composer-card]`、`input/textarea/select`、`contenteditable`、`[role=textbox]`、`p/span/li/code/pre/table...`、`button/a[href]/label`、文本叶子节点或计算 cursor 为 text/pointer/grab 时，目标透明度切 0，整层按时间常数 85ms 淡出（约 120–170ms 基本看不见），离开文字/控件后淡入；尾迹同时停止记录并快速清掉。因此鼠标压在聊天字、输入框、按钮、侧边栏时不会盖住白箭头或字。
- **调参**：都在 `drawCursorCompanion`（`K/zeta/2500/230/6/20/haloR=17`、`trailCols`、`cursorAlpha` 的 0.085 时间常数、`cursorIsOverTextOrControl` 的命中列表）。鼠标移出窗口/`prefers-reduced-motion` 不绘制。
## 磁力流体光边（仍关闭）

v0.2.0 的 44 颗吸附光珠遮挡输入且观感差，v0.3.0 起 `FLUID_ENABLED=false`：旧流体 Canvas `display:none`、`drawFluid` 直接 return，不在输入框边缘铺任何光点。鼠标挂件是另一张独立 Canvas，不是流体光边。

## 来源、许可与署名

- 宠物像素帧来自 [Obsidian Prism · 黑曜棱镜](https://github.com/RMvdesi/obsidian-prism)（Copyright (C) 2026 RMvdesi，`GPL-3.0-only`）的 `vendor/clawd-mascot/rig`（`01-palettes-and-habitat.js`、`02-sprite-atlas.js`、`04-pose-and-physics.js`）。`tools/extract-prism-frames.mjs` 从离线参考副本 `_research/obsidian-prism-ref` 烘焙出 `src/prism-frames.json`（不打包也不加载 Prism 的安装器/daemon/CDP）。衍生帧使本伴生包按 **GPL-3.0-only** 发布，`LICENSE`、`NOTICE`、`THIRD_PARTY_NOTICES.md` 随包附带；对外分发请保留署名并遵守 GPL。Prism 声明鲸鱼视觉灵感来自 `chimney / @wp3171216237` 的 dsh-TUI，原声明已保留。
- 物理参考（非代码复制）：Prism `08/09` 的拖拽/落地手感研究记录见 `_research/obsidian-prism-ref`；我们的实现是独立的简化重力模型，无 Prism daemon 依赖。

## 文件与架构

`client.js`（生成物）← `tools/build.mjs` ← `src/companion.template.js` + `src/prism-frames.json`（`tools/extract-prism-frames.mjs` 生成）；`locale/zh.json`、`locale/en.json`、`icon.svg`、`cordis.patch.yml`、`index.js`、`LICENSE`、`NOTICE`、`THIRD_PARTY_NOTICES.md`、`mockups/`。

原型为纯 DOM/SVG 浮层（`body > #dsh-comp37-layer`, `z-index:25`，只有两只宠物身体 `pointer-events:auto`；两张 Canvas 全部 `pointer-events:none`）。正式版仍建议迁到官方 `conversation.input.overlay` React 槽位与 `useInput/useSession/useProjection`。

## 已知限制

- 无养成/好感/投喂/等级/音效/右键菜单；仅持久化横向位置与叠塔关系，不保存拖拽中状态。
- 只有两只，最多两层；物理简化为垂直重力 + 头部支撑，没有 Prism 那么复杂的抛掷旋转/多级反弹/横向惯性；如需更“弹”可再调 `GRAVITY`、加落地反弹等。
- 侧边跟随只覆盖 DSH 的 Side conversation（`data-sidechat` / `data-sidebar-chat`），不跟随子代理侧栏和 review 预览；拖动后的自定义横向 `rx` 仍只存一份，主/侧 composer 宽度差异很大时会被夹到可用范围，叠塔关系保留。
- 鼠标彗星画在 UI 上层但不拦截任何输入；命中文字/输入框/按钮/可编辑区会整层淡出，但命中判定依赖 DOM 可读的文本/角色属性，极端自定义 Canvas 编辑器若不用标准属性可能只在进入 `[data-composer-card]` 或 cursor:text 时隐藏。光标从空白快速扫过文字时淡出需要约 120ms，极短瞬间可能有一两帧尾部残影。`prefers-reduced-motion` 下不画挂件；白天浅色主题、触屏、小屏、长时功耗未全面实测。
- 粒子/CSS 动画与纯 DOM 每帧矩形读取有少量开销；未测长时间功耗。
