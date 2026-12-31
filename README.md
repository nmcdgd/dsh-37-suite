# dsh-37-suite

为 **DeepSeek Harness 0.4.0-rc.2 Desktop** 制作的三件套外观插件：数字几何动态壁纸皮肤、官方会话视图「37 · 主题」工坊、像素双宠与弹簧拖尾鼠标彗星。

> 在 Windows 上的 DSH 0.4.0-rc.2 Desktop 实测。三件套彼此独立，可只装其中一件；皮肤 + 视图配合最完整。

![纯黑线稿壁纸](docs/screenshots/pure-black-wallpaper.png)

*纯黑模式不是空背景：纯黑底上，星图、尺规、同心圆、六边形、质数螺旋、三体线框平面、水波与山脊都改成白/月白线条继续动画。*

## 三件套

| 组件 | 版本 | 目录 | 发行包 | 许可 |
| --- | --- | --- | --- | --- |
| 37 · 数字几何背景皮肤 | `0.6.0` | [`skin/dsh-skin-antigravity-37`](skin/dsh-skin-antigravity-37) | [`release/dsh-skin-antigravity-37-0.6.0.zip`](release/dsh-skin-antigravity-37-0.6.0.zip) | 见 [LICENSE.md](LICENSE.md) |
| 37 · 主题工坊（官方会话视图） | `0.3.0` | [`view`](view) | [`release/dsh-view-37-theme-0.3.0.zip`](release/dsh-view-37-theme-0.3.0.zip) | MIT（插件自有 UI 代码） |
| 37 · 像素双宠与光标彗星 | `0.8.0` | [`companion`](companion) | [`release/dsh-companion-37-0.8.0.zip`](release/dsh-companion-37-0.8.0.zip) | GPL-3.0-only（含 Obsidian Prism 像素帧） |

## 亮点

### 壁纸皮肤

- 整窗 37 数字几何动态壁纸：水彩、点阵、尺规、六边形、同心圆、质数螺旋、分形水波岛屿、漂浮字形、按日期切换的星座星图。
- 白天是浅蓝白「晨光玻璃」界面，夜晚 21:00–06:30 自动切成深靛紫罗兰「星云紫夜」暗玻璃。
- 壁纸左侧的 3D 全息三体平面随鼠标倾斜，金/青/紫三枚三角自旋、互相追逐并带拖尾。
- 点击界面空白背景会展开证明图案、连点成金三角、逐一点亮质数 2→37；点击输入框和文字不会误触。
- **纯黑线稿模式**：`BLACK_PAL` 使用 `rgb(...)` 字符串配合画布 `rgba(color, a)` 辅助函数；跳过彩色水彩层，其余几何全部用白/月白线稿继续动画，水波/岛屿不铺灰填充，只留描边与盐晶点。
- 默认 24fps、隐藏时暂停、遵循 `prefers-reduced-motion`。

### 官方会话视图「37 · 主题」

通过官方 `conversation.view` 槽位注册，页签 **「37 · 主题」** 与 对话 / 轨迹 / 上下文 / 统计 一样由原生标签栏渲染。

- 五档主题：**自动 / 清晨 / 白天 / 夜晚 / 纯黑**（黄昏已移除）。
- **星座星图**：自动 + 十二星座手动锁定（♈ 白羊 … ♓ 双鱼）。切换后壁纸中央星点连线、星座符号、中英文名与日期一起变化；自动档按当天日期判断。
- 选择实时应用并持久化：主题 `dsh-skin-37:theme-pref:v1`，星座 `dsh-skin-37:sign-pref:v1`；iframe 每次加载由皮肤重放偏好。

### 像素双宠与光标彗星

![Prism 像素帧](companion/mockups/prism-frames-preview.png)

- 紫猫与小鲸鱼像素帧烘焙自 **Obsidian Prism · 黑曜棱镜** 原版 `clawd-mascot/rig`（GPL-3.0-only，署名与许可见 [`companion/NOTICE`](companion/NOTICE)）。
- **跟着当前会话跑（v0.8.0）**：默认待在主对话 composer（`[data-slot="main.conversation"] [data-conversation-content][data-conversation-variant="main"]` 内的 `[data-composer-card]`）；打开或切换到右侧 **Side conversation**，或点击侧边对话的输入框/区域时，两只宠物会自动跑到侧边对话的 `[data-sidechat]` composer 上沿；再点击主输入框或主对话区域就回到主对话。右栏全屏时主 composer 被盖住，宠物仍停靠在可见的侧边 composer；关闭侧边对话自动回主对话。打字、问号/感叹号、回车与发送按钮对当前活动的 composer 同样生效；子代理侧栏、review 预览和 dockkit 浮窗仍排除。
- **重力与双向叠头**：可把任一只拎高，松手自由落体，落回输入框上沿或另一只头顶；紫猫可以站鲸鱼头上，鲸鱼也可以站紫猫头上；叠塔稳定保持并跨重启记住；拖走底层上层掉落；双击归位。
- 8-bit 像素贴纸气泡：打字抖耳/喷水、问号歪头、感叹号惊跳、发送敬礼、AI 干活喷水值班、完成欢呼、点一下冒爱心和短台词。全部本地动画，零模型调用，默认静音。
- **弹簧拖尾光标**：移动越快越追不上（`K=220`、`ζ=0.95`、速度上限 2500px/s，1500px/s 时约滞后 100px），230ms 尾迹、每 6px 存一个点、最多 20 点；停手约 250–320ms 收拢，静止只剩柔和头部微光。夜版金/青/紫加 `lighter`，白天用较深琥珀/蓝/靛。
- **不挡字**：指针进入聊天文字、输入框、按钮、链接、可编辑区或主 composer 时整层约 120–170ms 淡出，离开后淡入；不再围绕指针画环或大三角遮挡白箭头。

![光标拖尾三帧](docs/screenshots/cursor-trail-closeup.png)

*光标从空白处移动后的三帧：柔光头部落后的尾迹逐渐收拢。*

## 安装

1. 从 [`release/`](release) 下载需要的压缩包并解压；或克隆仓库后直接使用对应插件目录。
2. 在 DeepSeek Harness 的插件管理中选择本地插件目录 / 本地 bundle 安装：
   - 皮肤：`skin/dsh-skin-antigravity-37`
   - 官方视图：`view/dsh-view-37-theme`
   - 像素双宠：`companion` 目录（即 `dsh-companion-37` 本身；仓库内的 `companion/` 就是该包根目录）
3. 启用三个插件。皮肤会铺满整个窗口；顶部标签栏出现「37 · 主题」页签；主对话输入框出现两只宠物；切到侧边对话时它们会跟过去。

> 需要 DSH `^0.4.0-rc.2`。三件套之间通过 `postMessage({__dsh37Control:1,type:'theme'|'sign',value})` 和 `window` 事件 `dsh37:theme-pref` 协作；未安装皮肤时视图工坊仍能保存选择，但不会改变壁纸。

## 从源码构建

仓库内同时保留生成后的插件包与源码：

```bash
# 1) 皮肤：把 src/client.template.js + 两套 palette overrides 合并成 client.js，并复制 wallpaper.html
cd skin
node tools/build.mjs

# 2) 像素双宠：companion.template.js + prism-frames.json -> client.js
cd ../companion
node tools/build.mjs

# 3) 官方视图：无构建步骤，client.js 直接由 window.__ModuleLoader__.load 提供，React 来自宿主
```

## 目录

```text
.
├─ skin/
│  ├─ src/                    # client.template.js、wallpaper.html、日夜玻璃 token
│  ├─ tools/                  # build.mjs、extract-tokens.mjs
│  ├─ _research/theme-vars.json
│  └─ dsh-skin-antigravity-37/ # 可直接安装的皮肤包
├─ view/                       # 官方 conversation.view 插件包（dsh-view-37-theme）
├─ companion/                  # 像素双宠包（dsh-companion-37），含 src/tools/mockups
├─ docs/screenshots/           # 干净的壁纸与光标预览
├─ release/                    # 三个版本化压缩包
└─ LICENSE.md                  # 组件许可说明
```

## 已知边界

- 针对 DSH 0.4.0-rc.2 的 `ctx.theme.overrideTokens`、`conversation.view`、标签栏 DOM 与 composer 的 `data-*` 属性；DSH 大版本升级后可能需要跟随调整。
- 像素宠物的物理是简化垂直重力 + 头部支撑，不含 Prism 原版那么复杂的抛掷旋转/多级反弹；只有两只，最多两层。
- 光标隐藏判定依赖 DOM 可读文本、角色属性与 `elementFromPoint`；极端自定义 Canvas 编辑器若不用标准属性，可能只在进入 `[data-composer-card]` 或计算 cursor 为 text 时隐藏。
- 长时功耗、触屏、多屏 DPI 缩放与所有浅色主题组合未做穷举测试。

## 许可与署名

- `dsh-view-37-theme`：MIT（插件自有 UI 代码）。
- `dsh-companion-37`：**GPL-3.0-only**；像素帧来自 Obsidian Prism（Copyright (C) 2026 RMvdesi），完整 GPL 文本、NOTICE、THIRD_PARTY_NOTICES 随包附带。
- `dsh-skin-antigravity-37`：嵌入并改造用户提供的「37 · 数字几何动态主题」壁纸；原始壁纸版权归原作者/提供方。详见 [LICENSE.md](LICENSE.md)。
