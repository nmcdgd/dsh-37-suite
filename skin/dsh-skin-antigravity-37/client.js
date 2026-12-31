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
    var TOKENS = {
  "--dsw-alias-appearance-selected-border": {
    "light": "rgba(47, 111, 168, 0.62)",
    "dark": "rgba(47, 111, 168, 0.62)"
  },
  "--dsw-alias-appearance-selected-fill": {
    "light": "rgba(47, 111, 168, 0.16)",
    "dark": "rgba(47, 111, 168, 0.16)"
  },
  "--dsw-alias-bg-base": {
    "light": "rgba(246, 250, 255, 0.05)",
    "dark": "rgba(246, 250, 255, 0.05)"
  },
  "--dsw-alias-bg-document-preview": {
    "light": "rgba(244, 249, 255, 0.78)",
    "dark": "rgba(244, 249, 255, 0.78)"
  },
  "--dsw-alias-bg-document-selection": {
    "light": "color-mix(in srgb, var(--dsw-static-blue-500) 40%, transparent)",
    "dark": "color-mix(in srgb, var(--dsw-static-blue-500) 40%, transparent)"
  },
  "--dsw-alias-bg-layer-1": {
    "light": "rgba(255, 255, 255, 0.62)",
    "dark": "rgba(255, 255, 255, 0.62)"
  },
  "--dsw-alias-bg-layer-2": {
    "light": "rgba(255, 255, 255, 0.78)",
    "dark": "rgba(255, 255, 255, 0.78)"
  },
  "--dsw-alias-bg-layer-3": {
    "light": "rgba(255, 255, 255, 0.90)",
    "dark": "rgba(255, 255, 255, 0.90)"
  },
  "--dsw-alias-bg-mask-1": {
    "light": "rgba(0, 0, 0, 0.24)",
    "dark": "rgba(0, 0, 0, 0.24)"
  },
  "--dsw-alias-bg-mask-2": {
    "light": "rgba(0, 0, 0, 0.12)",
    "dark": "rgba(0, 0, 0, 0.12)"
  },
  "--dsw-alias-bg-mask-3": {
    "light": "rgba(0, 0, 0, 0.48)",
    "dark": "rgba(0, 0, 0, 0.48)"
  },
  "--dsw-alias-bg-mask-drop": {
    "light": "rgba(246, 250, 255, 0.82)",
    "dark": "rgba(246, 250, 255, 0.82)"
  },
  "--dsw-alias-bg-mask-photo": {
    "light": "rgba(0, 0, 0, 0.88)",
    "dark": "rgba(0, 0, 0, 0.88)"
  },
  "--dsw-alias-bg-module-platform": {
    "light": "rgba(243, 248, 254, 0.62)",
    "dark": "rgba(243, 248, 254, 0.62)"
  },
  "--dsw-alias-bg-multi-select": {
    "light": "rgba(236, 244, 252, 0.68)",
    "dark": "rgba(236, 244, 252, 0.68)"
  },
  "--dsw-alias-bg-overlay": {
    "light": "rgba(249, 252, 255, 0.965)",
    "dark": "rgba(249, 252, 255, 0.965)"
  },
  "--dsw-alias-bg-presentation-stage": {
    "light": "var(--dsw-static-neutral-1000)",
    "dark": "var(--dsw-static-neutral-1000)"
  },
  "--dsw-alias-bg-skeleton": {
    "light": "rgba(47, 111, 168, 0.10)",
    "dark": "rgba(47, 111, 168, 0.10)"
  },
  "--dsw-alias-border-inverted": {
    "light": "rgba(0, 0, 0, 0)",
    "dark": "rgba(0, 0, 0, 0)"
  },
  "--dsw-alias-border-inverted2": {
    "light": "rgba(0, 0, 0, 0)",
    "dark": "rgba(0, 0, 0, 0)"
  },
  "--dsw-alias-border-l1": {
    "light": "rgba(37, 86, 132, 0.10)",
    "dark": "rgba(37, 86, 132, 0.10)"
  },
  "--dsw-alias-border-l2": {
    "light": "rgba(37, 86, 132, 0.17)",
    "dark": "rgba(37, 86, 132, 0.17)"
  },
  "--dsw-alias-border-l2-darkmode-thin": {
    "light": "rgba(37, 86, 132, 0.17)",
    "dark": "rgba(37, 86, 132, 0.17)"
  },
  "--dsw-alias-border-l3": {
    "light": "rgba(37, 86, 132, 0.24)",
    "dark": "rgba(37, 86, 132, 0.24)"
  },
  "--dsw-alias-border-l4": {
    "light": "rgba(37, 86, 132, 0.32)",
    "dark": "rgba(37, 86, 132, 0.32)"
  },
  "--dsw-alias-border-selected": {
    "light": "rgba(47, 111, 168, 0.7)",
    "dark": "rgba(47, 111, 168, 0.7)"
  },
  "--dsw-alias-brand-primary": {
    "light": "#2f6fa8",
    "dark": "#2f6fa8"
  },
  "--dsw-alias-brand-primary-invert": {
    "light": "var(--dsw-static-neutral-bluish-1000)",
    "dark": "var(--dsw-static-neutral-bluish-1000)"
  },
  "--dsw-alias-brand-primary-new-colorprimary-new-color": {
    "light": "#3d85c6",
    "dark": "#3d85c6"
  },
  "--dsw-alias-brand-text": {
    "light": "#16304d",
    "dark": "#16304d"
  },
  "--dsw-alias-button-contrast-fill": {
    "light": "#234d77",
    "dark": "#234d77"
  },
  "--dsw-alias-button-elevated-fill": {
    "light": "rgba(255, 255, 255, 0.86)",
    "dark": "rgba(255, 255, 255, 0.86)"
  },
  "--dsw-alias-button-floating-fill": {
    "light": "rgba(255, 255, 255, 0.9)",
    "dark": "rgba(255, 255, 255, 0.9)"
  },
  "--dsw-alias-button-floating-hover": {
    "light": "rgba(232, 242, 252, 0.96)",
    "dark": "rgba(232, 242, 252, 0.96)"
  },
  "--dsw-alias-button-ghost-active-border": {
    "light": "rgba(47, 111, 168, 0.5)",
    "dark": "rgba(47, 111, 168, 0.5)"
  },
  "--dsw-alias-button-ghost-active-fill": {
    "light": "rgba(47, 111, 168, 0.14)",
    "dark": "rgba(47, 111, 168, 0.14)"
  },
  "--dsw-alias-button-ghost-active-hover": {
    "light": "rgba(47, 111, 168, 0.22)",
    "dark": "rgba(47, 111, 168, 0.22)"
  },
  "--dsw-alias-button-info-fill": {
    "light": "#2f6fa8",
    "dark": "#2f6fa8"
  },
  "--dsw-alias-button-info-hover": {
    "light": "#245b8c",
    "dark": "#245b8c"
  },
  "--dsw-alias-button-primary-dimmed": {
    "light": "rgba(47, 111, 168, 0.16)",
    "dark": "rgba(47, 111, 168, 0.16)"
  },
  "--dsw-alias-button-primary-fill": {
    "light": "#2f6fa8",
    "dark": "#2f6fa8"
  },
  "--dsw-alias-button-primary-hover": {
    "light": "#245b8c",
    "dark": "#245b8c"
  },
  "--dsw-alias-button-tool-bar-fill": {
    "light": "rgba(84, 85, 87, 0.5)",
    "dark": "rgba(84, 85, 87, 0.5)"
  },
  "--dsw-alias-button-tool-bar-fill-invisible": {
    "light": "rgba(31, 31, 31, 0.36)",
    "dark": "rgba(31, 31, 31, 0.36)"
  },
  "--dsw-alias-button-tool-bar-hover": {
    "light": "rgba(84, 85, 87, 0.6)",
    "dark": "rgba(84, 85, 87, 0.6)"
  },
  "--dsw-alias-card-fill": {
    "light": "rgba(255, 255, 255, 0.48)",
    "dark": "rgba(255, 255, 255, 0.48)"
  },
  "--dsw-alias-card-fill-hover": {
    "light": "rgba(255, 255, 255, 0.66)",
    "dark": "rgba(255, 255, 255, 0.66)"
  },
  "--dsw-alias-card-tile-fill": {
    "light": "rgba(255, 255, 255, 0.42)",
    "dark": "rgba(255, 255, 255, 0.42)"
  },
  "--dsw-alias-chart-messages": {
    "light": "var(--dsw-static-blue-450)",
    "dark": "var(--dsw-static-blue-450)"
  },
  "--dsw-alias-chart-system": {
    "light": "var(--dsw-static-neutral-bluish-400)",
    "dark": "var(--dsw-static-neutral-bluish-400)"
  },
  "--dsw-alias-chart-tools": {
    "light": "var(--dsw-static-violet-400)",
    "dark": "var(--dsw-static-violet-400)"
  },
  "--dsw-alias-code-diff-added": {
    "light": "var(--dsw-static-green-500-a08)",
    "dark": "var(--dsw-static-green-500-a08)"
  },
  "--dsw-alias-code-diff-deleted": {
    "light": "var(--dsw-static-red-600-a08)",
    "dark": "var(--dsw-static-red-600-a08)"
  },
  "--dsw-alias-file-diff-added-bg": {
    "light": "rgb(230, 244, 231)",
    "dark": "rgb(230, 244, 231)"
  },
  "--dsw-alias-file-diff-added-gutter": {
    "light": "rgb(237, 247, 237)",
    "dark": "rgb(237, 247, 237)"
  },
  "--dsw-alias-file-diff-added-marker": {
    "light": "rgb(1, 162, 65)",
    "dark": "rgb(1, 162, 65)"
  },
  "--dsw-alias-file-diff-deleted-bg": {
    "light": "rgb(252, 230, 226)",
    "dark": "rgb(252, 230, 226)"
  },
  "--dsw-alias-file-diff-deleted-gutter": {
    "light": "rgb(253, 236, 233)",
    "dark": "rgb(253, 236, 233)"
  },
  "--dsw-alias-file-diff-deleted-marker": {
    "light": "rgb(186, 39, 35)",
    "dark": "rgb(186, 39, 35)"
  },
  "--dsw-alias-hovercard-bg": {
    "light": "#1b3450",
    "dark": "#1b3450"
  },
  "--dsw-alias-hovercard-label-primary": {
    "light": "#ffffff",
    "dark": "#ffffff"
  },
  "--dsw-alias-hovercard-label-secondary": {
    "light": "var(--dsw-static-neutral-bluish-300)",
    "dark": "var(--dsw-static-neutral-bluish-300)"
  },
  "--dsw-alias-hovercard-label-tertiary": {
    "light": "var(--dsw-static-neutral-bluish-400)",
    "dark": "var(--dsw-static-neutral-bluish-400)"
  },
  "--dsw-alias-hovercard-state-done": {
    "light": "var(--dsw-static-violet-400)",
    "dark": "var(--dsw-static-violet-400)"
  },
  "--dsw-alias-hovercard-state-error": {
    "light": "var(--dsw-static-red-400)",
    "dark": "var(--dsw-static-red-400)"
  },
  "--dsw-alias-illustration-background": {
    "light": "rgba(234, 243, 252, 0.88)",
    "dark": "rgba(234, 243, 252, 0.88)"
  },
  "--dsw-alias-illustration-backing": {
    "light": "var(--dsw-static-neutral-bluish-310)",
    "dark": "var(--dsw-static-neutral-bluish-310)"
  },
  "--dsw-alias-illustration-detail": {
    "light": "var(--dsw-static-neutral-bluish-310)",
    "dark": "var(--dsw-static-neutral-bluish-310)"
  },
  "--dsw-alias-illustration-inset": {
    "light": "var(--dsw-alias-illustration-surface)",
    "dark": "var(--dsw-alias-illustration-surface)"
  },
  "--dsw-alias-illustration-shadow": {
    "light": "var(--dsw-alias-illustration-surface)",
    "dark": "var(--dsw-alias-illustration-surface)"
  },
  "--dsw-alias-illustration-surface": {
    "light": "var(--dsw-static-neutral-bluish-90)",
    "dark": "var(--dsw-static-neutral-bluish-90)"
  },
  "--dsw-alias-interactive-bg-active": {
    "light": "rgba(37, 99, 152, 0.13)",
    "dark": "rgba(37, 99, 152, 0.13)"
  },
  "--dsw-alias-interactive-bg-hover": {
    "light": "rgba(37, 99, 152, 0.075)",
    "dark": "rgba(37, 99, 152, 0.075)"
  },
  "--dsw-alias-interactive-bg-hover-accent": {
    "light": "rgba(201, 162, 75, 0.16)",
    "dark": "rgba(201, 162, 75, 0.16)"
  },
  "--dsw-alias-interactive-bg-hover-danger": {
    "light": "rgba(236, 19, 19, 0.06)",
    "dark": "rgba(236, 19, 19, 0.06)"
  },
  "--dsw-alias-interactive-bg-hover-solid": {
    "light": "rgba(226, 238, 250, 0.9)",
    "dark": "rgba(226, 238, 250, 0.9)"
  },
  "--dsw-alias-json-tree-hover": {
    "light": "rgb(60 64 67 / 4%)",
    "dark": "rgb(60 64 67 / 4%)"
  },
  "--dsw-alias-json-tree-icon": {
    "light": "#5f6368",
    "dark": "#5f6368"
  },
  "--dsw-alias-json-tree-keyword": {
    "light": "#1c00cf",
    "dark": "#1c00cf"
  },
  "--dsw-alias-json-tree-number": {
    "light": "#1c00cf",
    "dark": "#1c00cf"
  },
  "--dsw-alias-json-tree-property": {
    "light": "#881391",
    "dark": "#881391"
  },
  "--dsw-alias-json-tree-punctuation": {
    "light": "#202124",
    "dark": "#202124"
  },
  "--dsw-alias-json-tree-string": {
    "light": "#c41a16",
    "dark": "#c41a16"
  },
  "--dsw-alias-label-caption": {
    "light": "#738ba5",
    "dark": "#738ba5"
  },
  "--dsw-alias-label-deep-diving": {
    "light": "color-mix(in srgb, var(--dsw-static-deepseek-500) 70%, var(--dsw-static-blue-950))",
    "dark": "color-mix(in srgb, var(--dsw-static-deepseek-500) 70%, var(--dsw-static-blue-950))"
  },
  "--dsw-alias-label-deep-diving-shimmer": {
    "light": "color-mix(in srgb, var(--dsw-static-deepseek-500) 30%, var(--dsw-static-blue-950))",
    "dark": "color-mix(in srgb, var(--dsw-static-deepseek-500) 30%, var(--dsw-static-blue-950))"
  },
  "--dsw-alias-label-dimmed": {
    "light": "#93a7bd",
    "dark": "#93a7bd"
  },
  "--dsw-alias-label-document-preview": {
    "light": "#2c4a6a",
    "dark": "#2c4a6a"
  },
  "--dsw-alias-label-on-color": {
    "light": "#ffffff",
    "dark": "#ffffff"
  },
  "--dsw-alias-label-primary": {
    "light": "#16283f",
    "dark": "#16283f"
  },
  "--dsw-alias-label-primary-bluish": {
    "light": "#1d3d60",
    "dark": "#1d3d60"
  },
  "--dsw-alias-label-primary-dimmed": {
    "light": "#1b3350",
    "dark": "#1b3350"
  },
  "--dsw-alias-label-primary-foreground": {
    "light": "var(--dsw-static-neutral-bluish-00)",
    "dark": "var(--dsw-static-neutral-bluish-00)"
  },
  "--dsw-alias-label-primary-inverted": {
    "light": "var(--dsw-static-neutral-bluish-00)",
    "dark": "var(--dsw-static-neutral-bluish-00)"
  },
  "--dsw-alias-label-secondary": {
    "light": "#36506e",
    "dark": "#36506e"
  },
  "--dsw-alias-label-shimmer": {
    "light": "color-mix(in srgb, var(--dsw-static-neutral-1000) 30%, transparent)",
    "dark": "color-mix(in srgb, var(--dsw-static-neutral-1000) 30%, transparent)"
  },
  "--dsw-alias-label-tertiary": {
    "light": "#587391",
    "dark": "#587391"
  },
  "--dsw-alias-link": {
    "light": "#2b6cb0",
    "dark": "#2b6cb0"
  },
  "--dsw-alias-markdown-citation": {
    "light": "rgba(219, 232, 247, 0.72)",
    "dark": "rgba(219, 232, 247, 0.72)"
  },
  "--dsw-alias-markdown-code-block": {
    "light": "rgba(238, 245, 253, 0.72)",
    "dark": "rgba(238, 245, 253, 0.72)"
  },
  "--dsw-alias-markdown-code-block-banner": {
    "light": "rgba(226, 238, 250, 0.80)",
    "dark": "rgba(226, 238, 250, 0.80)"
  },
  "--dsw-alias-markdown-code-segment-selected": {
    "light": "rgba(255, 255, 255, 0.84)",
    "dark": "rgba(255, 255, 255, 0.84)"
  },
  "--dsw-alias-markdown-code-segment-unselected": {
    "light": "rgba(232, 241, 250, 0.68)",
    "dark": "rgba(232, 241, 250, 0.68)"
  },
  "--dsw-alias-markdown-inline-code": {
    "light": "rgba(223, 236, 250, 0.68)",
    "dark": "rgba(223, 236, 250, 0.68)"
  },
  "--dsw-alias-markdown-placeholder": {
    "light": "rgba(233, 242, 251, 0.68)",
    "dark": "rgba(233, 242, 251, 0.68)"
  },
  "--dsw-alias-markdown-tag": {
    "light": "rgba(222, 234, 247, 0.66)",
    "dark": "rgba(222, 234, 247, 0.66)"
  },
  "--dsw-alias-menu-group-header-fill": {
    "light": "rgba(247, 251, 255, 0.96)",
    "dark": "rgba(247, 251, 255, 0.96)"
  },
  "--dsw-alias-menu-icon": {
    "light": "#2c4a6a",
    "dark": "#2c4a6a"
  },
  "--dsw-alias-scrollbar-bg-l1": {
    "light": "rgba(47, 111, 168, 0.22)",
    "dark": "rgba(47, 111, 168, 0.22)"
  },
  "--dsw-alias-scrollbar-bg-l2": {
    "light": "rgba(47, 111, 168, 0.22)",
    "dark": "rgba(47, 111, 168, 0.22)"
  },
  "--dsw-alias-scrollbar-hover-l1": {
    "light": "rgba(47, 111, 168, 0.38)",
    "dark": "rgba(47, 111, 168, 0.38)"
  },
  "--dsw-alias-scrollbar-hover-l2": {
    "light": "rgba(47, 111, 168, 0.38)",
    "dark": "rgba(47, 111, 168, 0.38)"
  },
  "--dsw-alias-state-business-primary": {
    "light": "#2f6fa8",
    "dark": "#2f6fa8"
  },
  "--dsw-alias-state-business-tertiary": {
    "light": "rgba(47, 111, 168, 0.14)",
    "dark": "rgba(47, 111, 168, 0.14)"
  },
  "--dsw-alias-state-done-primary": {
    "light": "var(--dsw-static-violet-600)",
    "dark": "var(--dsw-static-violet-600)"
  },
  "--dsw-alias-state-error-primary": {
    "light": "var(--dsw-static-red-600)",
    "dark": "var(--dsw-static-red-600)"
  },
  "--dsw-alias-state-error-secondary": {
    "light": "var(--dsw-static-red-400)",
    "dark": "var(--dsw-static-red-400)"
  },
  "--dsw-alias-state-idle-primary": {
    "light": "var(--dsw-static-neutral-300)",
    "dark": "var(--dsw-static-neutral-300)"
  },
  "--dsw-alias-state-success-primary": {
    "light": "var(--dsw-static-green-500)",
    "dark": "var(--dsw-static-green-500)"
  },
  "--dsw-alias-state-success-secondary": {
    "light": "var(--dsw-static-green-400)",
    "dark": "var(--dsw-static-green-400)"
  },
  "--dsw-alias-state-success-tertiary": {
    "light": "var(--dsw-static-green-100)",
    "dark": "var(--dsw-static-green-100)"
  },
  "--dsw-alias-state-warn-label": {
    "light": "var(--dsw-static-amber-600)",
    "dark": "var(--dsw-static-amber-600)"
  },
  "--dsw-alias-state-warn-primary": {
    "light": "var(--dsw-static-amber-500)",
    "dark": "var(--dsw-static-amber-500)"
  },
  "--dsw-alias-state-warn-secondary": {
    "light": "var(--dsw-static-amber-400)",
    "dark": "var(--dsw-static-amber-400)"
  },
  "--dsw-alias-state-warn-tertiary": {
    "light": "var(--dsw-static-amber-100)",
    "dark": "var(--dsw-static-amber-100)"
  },
  "--dsw-alias-switch-thumb": {
    "light": "var(--dsw-static-neutral-bluish-00)",
    "dark": "var(--dsw-static-neutral-bluish-00)"
  },
  "--dsw-alias-toast-action": {
    "light": "#f0d28c",
    "dark": "#f0d28c"
  },
  "--dsw-alias-toast-bg": {
    "light": "#1b3450",
    "dark": "#1b3450"
  },
  "--dsw-alias-toast-label": {
    "light": "#ffffff",
    "dark": "#ffffff"
  },
  "--dsw-alias-tooltip-bg": {
    "light": "#1b3450",
    "dark": "#1b3450"
  },
  "--dsw-alias-tooltip-key-bg": {
    "light": "color-mix(in srgb, var(--dsw-alias-tooltip-bg), white 18%)",
    "dark": "color-mix(in srgb, var(--dsw-alias-tooltip-bg), white 18%)"
  },
  "--dsw-alias-tooltip-label": {
    "light": "#ffffff",
    "dark": "#ffffff"
  },
  "--dsw-alias-trajectory-accent": {
    "light": "#c9a24b",
    "dark": "#c9a24b"
  },
  "--dsw-alias-turn-trigger-bg": {
    "light": "rgba(238, 245, 253, 0.55)",
    "dark": "rgba(238, 245, 253, 0.55)"
  },
  "--dsw-alias-turn-trigger-bg-hover": {
    "light": "rgba(224, 237, 250, 0.66)",
    "dark": "rgba(224, 237, 250, 0.66)"
  },
  "--dsw-menu-surface-fill": {
    "light": "rgba(250, 252, 255, 0.86)",
    "dark": "rgba(250, 252, 255, 0.86)"
  },
  "--dsw-specific-bubble": {
    "light": "rgba(214, 231, 250, 0.70)",
    "dark": "rgba(214, 231, 250, 0.70)"
  },
  "--dsw-specific-bubble-highlight": {
    "light": "rgba(186, 212, 240, 0.82)",
    "dark": "rgba(186, 212, 240, 0.82)"
  },
  "--dsw-specific-file-upload-track": {
    "light": "rgba(47, 111, 168, 0.12)",
    "dark": "rgba(47, 111, 168, 0.12)"
  },
  "--dsw-specific-guide-hero": {
    "light": "rgba(214, 231, 248, 0.62)",
    "dark": "rgba(214, 231, 248, 0.62)"
  },
  "--dsw-specific-input-major": {
    "light": "rgba(255, 255, 255, 0.88)",
    "dark": "rgba(255, 255, 255, 0.88)"
  },
  "--dsw-specific-login-input": {
    "light": "rgba(244, 249, 255, 0.78)",
    "dark": "rgba(244, 249, 255, 0.78)"
  },
  "--dsw-specific-menu": {
    "light": "rgba(250, 252, 255, 0.86)",
    "dark": "rgba(250, 252, 255, 0.86)"
  },
  "--dsw-specific-selector": {
    "light": "rgba(255, 255, 255, 0.40)",
    "dark": "rgba(255, 255, 255, 0.40)"
  },
  "--dsw-specific-sidebar-fill": {
    "light": "rgba(242, 248, 254, 0.22)",
    "dark": "rgba(242, 248, 254, 0.22)"
  },
  "--dsw-specific-sidebar-nav-item-active": {
    "light": "rgba(196, 220, 244, 0.42)",
    "dark": "rgba(196, 220, 244, 0.42)"
  },
  "--dsw-specific-sidebar-nav-item-active-accent": {
    "light": "rgba(201, 162, 75, 0.28)",
    "dark": "rgba(201, 162, 75, 0.28)"
  },
  "--dsw-specific-sidebar-right-flash": {
    "light": "#c9a24b",
    "dark": "#c9a24b"
  },
  "--dsw-specific-tip": {
    "light": "rgba(235, 244, 252, 0.85)",
    "dark": "rgba(235, 244, 252, 0.85)"
  },
  "--dsw-static-amber-100": {
    "light": "rgb(254, 245, 231)",
    "dark": "rgb(254, 245, 231)"
  },
  "--dsw-static-amber-400": {
    "light": "rgb(247, 173, 49)",
    "dark": "rgb(247, 173, 49)"
  },
  "--dsw-static-amber-500": {
    "light": "rgb(245, 158, 11)",
    "dark": "rgb(245, 158, 11)"
  },
  "--dsw-static-amber-600": {
    "light": "rgb(221, 134, 41)",
    "dark": "rgb(221, 134, 41)"
  },
  "--dsw-static-amber-900": {
    "light": "rgb(39, 36, 31)",
    "dark": "rgb(39, 36, 31)"
  },
  "--dsw-static-blue-100": {
    "light": "rgb(219, 234, 254)",
    "dark": "rgb(219, 234, 254)"
  },
  "--dsw-static-blue-300": {
    "light": "rgb(147, 197, 253)",
    "dark": "rgb(147, 197, 253)"
  },
  "--dsw-static-blue-400": {
    "light": "rgb(96, 165, 250)",
    "dark": "rgb(96, 165, 250)"
  },
  "--dsw-static-blue-450": {
    "light": "rgb(77, 147, 248)",
    "dark": "rgb(77, 147, 248)"
  },
  "--dsw-static-blue-50": {
    "light": "rgb(239, 246, 255)",
    "dark": "rgb(239, 246, 255)"
  },
  "--dsw-static-blue-500": {
    "light": "rgb(59, 130, 246)",
    "dark": "rgb(59, 130, 246)"
  },
  "--dsw-static-blue-50p": {
    "light": "rgb(234, 243, 255)",
    "dark": "rgb(234, 243, 255)"
  },
  "--dsw-static-blue-600": {
    "light": "rgb(37, 99, 235)",
    "dark": "rgb(37, 99, 235)"
  },
  "--dsw-static-blue-75": {
    "light": "rgb(229, 240, 255)",
    "dark": "rgb(229, 240, 255)"
  },
  "--dsw-static-blue-800": {
    "light": "rgb(30, 64, 175)",
    "dark": "rgb(30, 64, 175)"
  },
  "--dsw-static-blue-900": {
    "light": "rgb(14, 48, 116)",
    "dark": "rgb(14, 48, 116)"
  },
  "--dsw-static-blue-950": {
    "light": "rgb(23, 37, 84)",
    "dark": "rgb(23, 37, 84)"
  },
  "--dsw-static-deepseek-100": {
    "light": "rgb(228, 237, 253)",
    "dark": "rgb(228, 237, 253)"
  },
  "--dsw-static-deepseek-200": {
    "light": "rgb(211, 226, 255)",
    "dark": "rgb(211, 226, 255)"
  },
  "--dsw-static-deepseek-300": {
    "light": "rgb(183, 200, 254)",
    "dark": "rgb(183, 200, 254)"
  },
  "--dsw-static-deepseek-400": {
    "light": "rgb(122, 170, 255)",
    "dark": "rgb(122, 170, 255)"
  },
  "--dsw-static-deepseek-450": {
    "light": "rgb(86, 134, 254)",
    "dark": "rgb(86, 134, 254)"
  },
  "--dsw-static-deepseek-50": {
    "light": "rgb(237, 243, 254)",
    "dark": "rgb(237, 243, 254)"
  },
  "--dsw-static-deepseek-500": {
    "light": "rgb(65, 118, 230)",
    "dark": "rgb(65, 118, 230)"
  },
  "--dsw-static-deepseek-600": {
    "light": "rgb(72, 104, 178)",
    "dark": "rgb(72, 104, 178)"
  },
  "--dsw-static-deepseek-700-delete": {
    "light": "rgb(47, 76, 143)",
    "dark": "rgb(47, 76, 143)"
  },
  "--dsw-static-deepseek-800": {
    "light": "rgb(52, 65, 91)",
    "dark": "rgb(52, 65, 91)"
  },
  "--dsw-static-deepseek-900": {
    "light": "rgb(40, 49, 66)",
    "dark": "rgb(40, 49, 66)"
  },
  "--dsw-static-green-100": {
    "light": "rgb(230, 250, 237)",
    "dark": "rgb(230, 250, 237)"
  },
  "--dsw-static-green-400": {
    "light": "rgb(78, 209, 126)",
    "dark": "rgb(78, 209, 126)"
  },
  "--dsw-static-green-500": {
    "light": "rgb(34, 197, 94)",
    "dark": "rgb(34, 197, 94)"
  },
  "--dsw-static-green-500-a08": {
    "light": "rgb(34 197 94 / 8%)",
    "dark": "rgb(34 197 94 / 8%)"
  },
  "--dsw-static-green-500-a12": {
    "light": "rgb(34 197 94 / 12%)",
    "dark": "rgb(34 197 94 / 12%)"
  },
  "--dsw-static-green-900": {
    "light": "rgb(35, 60, 44)",
    "dark": "rgb(35, 60, 44)"
  },
  "--dsw-static-neutral-00": {
    "light": "rgb(255, 255, 255)",
    "dark": "rgb(255, 255, 255)"
  },
  "--dsw-static-neutral-100": {
    "light": "rgb(245, 245, 245)",
    "dark": "rgb(245, 245, 245)"
  },
  "--dsw-static-neutral-1000": {
    "light": "rgb(0, 0, 0)",
    "dark": "rgb(0, 0, 0)"
  },
  "--dsw-static-neutral-150": {
    "light": "rgb(237, 237, 237)",
    "dark": "rgb(237, 237, 237)"
  },
  "--dsw-static-neutral-200": {
    "light": "rgb(229, 229, 229)",
    "dark": "rgb(229, 229, 229)"
  },
  "--dsw-static-neutral-250": {
    "light": "rgb(220, 220, 220)",
    "dark": "rgb(220, 220, 220)"
  },
  "--dsw-static-neutral-300": {
    "light": "rgb(212, 212, 212)",
    "dark": "rgb(212, 212, 212)"
  },
  "--dsw-static-neutral-400": {
    "light": "rgb(162, 164, 166)",
    "dark": "rgb(162, 164, 166)"
  },
  "--dsw-static-neutral-50": {
    "light": "rgb(250, 250, 250)",
    "dark": "rgb(250, 250, 250)"
  },
  "--dsw-static-neutral-500": {
    "light": "rgb(127, 130, 135)",
    "dark": "rgb(127, 130, 135)"
  },
  "--dsw-static-neutral-550": {
    "light": "rgb(101, 103, 107)",
    "dark": "rgb(101, 103, 107)"
  },
  "--dsw-static-neutral-600": {
    "light": "rgb(84, 85, 87)",
    "dark": "rgb(84, 85, 87)"
  },
  "--dsw-static-neutral-700": {
    "light": "rgb(60, 60, 61)",
    "dark": "rgb(60, 60, 61)"
  },
  "--dsw-static-neutral-800": {
    "light": "rgb(41, 41, 41)",
    "dark": "rgb(41, 41, 41)"
  },
  "--dsw-static-neutral-850": {
    "light": "rgb(33, 33, 35)",
    "dark": "rgb(33, 33, 35)"
  },
  "--dsw-static-neutral-900": {
    "light": "rgb(15, 15, 15)",
    "dark": "rgb(15, 15, 15)"
  },
  "--dsw-static-neutral-bluish-00": {
    "light": "rgb(255, 255, 255)",
    "dark": "rgb(255, 255, 255)"
  },
  "--dsw-static-neutral-bluish-100": {
    "light": "rgb(235, 238, 242)",
    "dark": "rgb(235, 238, 242)"
  },
  "--dsw-static-neutral-bluish-1000": {
    "light": "rgb(15, 17, 21)",
    "dark": "rgb(15, 17, 21)"
  },
  "--dsw-static-neutral-bluish-150": {
    "light": "rgb(233, 236, 242)",
    "dark": "rgb(233, 236, 242)"
  },
  "--dsw-static-neutral-bluish-200": {
    "light": "rgb(225, 229, 238)",
    "dark": "rgb(225, 229, 238)"
  },
  "--dsw-static-neutral-bluish-300": {
    "light": "rgb(207, 211, 214)",
    "dark": "rgb(207, 211, 214)"
  },
  "--dsw-static-neutral-bluish-310": {
    "light": "rgb(202, 210, 219)",
    "dark": "rgb(202, 210, 219)"
  },
  "--dsw-static-neutral-bluish-400": {
    "light": "rgb(173, 178, 184)",
    "dark": "rgb(173, 178, 184)"
  },
  "--dsw-static-neutral-bluish-50": {
    "light": "rgb(249, 250, 251)",
    "dark": "rgb(249, 250, 251)"
  },
  "--dsw-static-neutral-bluish-500": {
    "light": "rgb(151, 157, 166)",
    "dark": "rgb(151, 157, 166)"
  },
  "--dsw-static-neutral-bluish-55": {
    "light": "rgb(245, 247, 250)",
    "dark": "rgb(245, 247, 250)"
  },
  "--dsw-static-neutral-bluish-60": {
    "light": "rgb(245, 246, 247)",
    "dark": "rgb(245, 246, 247)"
  },
  "--dsw-static-neutral-bluish-600": {
    "light": "rgb(129, 133, 140)",
    "dark": "rgb(129, 133, 140)"
  },
  "--dsw-static-neutral-bluish-700": {
    "light": "rgb(97, 102, 107)",
    "dark": "rgb(97, 102, 107)"
  },
  "--dsw-static-neutral-bluish-75": {
    "light": "rgb(241, 243, 245)",
    "dark": "rgb(241, 243, 245)"
  },
  "--dsw-static-neutral-bluish-750": {
    "light": "rgb(67, 69, 74)",
    "dark": "rgb(67, 69, 74)"
  },
  "--dsw-static-neutral-bluish-800": {
    "light": "rgb(53, 54, 56)",
    "dark": "rgb(53, 54, 56)"
  },
  "--dsw-static-neutral-bluish-850": {
    "light": "rgb(44, 44, 46)",
    "dark": "rgb(44, 44, 46)"
  },
  "--dsw-static-neutral-bluish-875": {
    "light": "rgb(35, 35, 36)",
    "dark": "rgb(35, 35, 36)"
  },
  "--dsw-static-neutral-bluish-90": {
    "light": "rgb(237, 240, 244)",
    "dark": "rgb(237, 240, 244)"
  },
  "--dsw-static-neutral-bluish-900": {
    "light": "rgb(27, 27, 28)",
    "dark": "rgb(27, 27, 28)"
  },
  "--dsw-static-neutral-bluish-950": {
    "light": "rgb(21, 21, 23)",
    "dark": "rgb(21, 21, 23)"
  },
  "--dsw-static-red-100": {
    "light": "rgb(254, 226, 226)",
    "dark": "rgb(254, 226, 226)"
  },
  "--dsw-static-red-400": {
    "light": "rgb(242, 90, 90)",
    "dark": "rgb(242, 90, 90)"
  },
  "--dsw-static-red-400-a12": {
    "light": "rgb(242 90 90 / 12%)",
    "dark": "rgb(242 90 90 / 12%)"
  },
  "--dsw-static-red-50": {
    "light": "rgb(254, 242, 242)",
    "dark": "rgb(254, 242, 242)"
  },
  "--dsw-static-red-500": {
    "light": "rgb(239, 68, 68)",
    "dark": "rgb(239, 68, 68)"
  },
  "--dsw-static-red-600": {
    "light": "rgb(236, 19, 19)",
    "dark": "rgb(236, 19, 19)"
  },
  "--dsw-static-red-600-a08": {
    "light": "rgb(236 19 19 / 8%)",
    "dark": "rgb(236 19 19 / 8%)"
  },
  "--dsw-static-red-900": {
    "light": "rgb(87, 12, 12)",
    "dark": "rgb(87, 12, 12)"
  },
  "--dsw-static-violet-400": {
    "light": "rgb(167, 139, 250)",
    "dark": "rgb(167, 139, 250)"
  },
  "--dsw-static-violet-600": {
    "light": "rgb(124, 58, 237)",
    "dark": "rgb(124, 58, 237)"
  },
  "--dsw-specific-sidebar-tint": {
    "light": "rgba(242, 248, 254, 0.30)",
    "dark": "rgba(242, 248, 254, 0.30)"
  },
  "--dsw-specific-sidebar-wash-top": {
    "light": "rgba(122, 155, 240, 0.06)",
    "dark": "rgba(122, 155, 240, 0.06)"
  },
  "--dsw-specific-sidebar-wash-bottom": {
    "light": "rgba(143, 137, 184, 0.05)",
    "dark": "rgba(143, 137, 184, 0.05)"
  },
  "--dsw-linear-gradient-think": {
    "light": "linear-gradient(180deg, rgba(255, 255, 255, 0.82) 20.19%, rgba(255, 255, 255, 0) 100%)",
    "dark": "linear-gradient(180deg, rgba(255, 255, 255, 0.82) 20.19%, rgba(255, 255, 255, 0) 100%)"
  },
  "--dsw-linear-think-select": {
    "light": "linear-gradient(180deg, rgba(245, 248, 252, 0.86) 20.19%, rgba(245, 248, 252, 0) 100%)",
    "dark": "linear-gradient(180deg, rgba(245, 248, 252, 0.86) 20.19%, rgba(245, 248, 252, 0) 100%)"
  },
  "--dsw-mask-blur": {
    "light": "none",
    "dark": "none"
  },
  "--shiki-token-constant": {
    "light": "#1c7ed6",
    "dark": "#1c7ed6"
  },
  "--shiki-token-string": {
    "light": "#2f9e44",
    "dark": "#2f9e44"
  },
  "--shiki-token-comment": {
    "light": "#868e96",
    "dark": "#868e96"
  },
  "--shiki-token-keyword": {
    "light": "#d6336c",
    "dark": "#d6336c"
  },
  "--shiki-token-parameter": {
    "light": "#e8590c",
    "dark": "#e8590c"
  },
  "--shiki-token-function": {
    "light": "#6741d9",
    "dark": "#6741d9"
  },
  "--shiki-token-string-expression": {
    "light": "#2b8a3e",
    "dark": "#2b8a3e"
  },
  "--shiki-token-punctuation": {
    "light": "#495057",
    "dark": "#495057"
  },
  "--shiki-token-link": {
    "light": "#1971c2",
    "dark": "#1971c2"
  },
  "--dsw-alias-onboarding-accent": {
    "light": "rgb(57, 100, 254)",
    "dark": "rgb(57, 100, 254)"
  },
  "--dsw-alias-onboarding-card-fill": {
    "light": "color-mix(in srgb, #ffffff 80%, transparent)",
    "dark": "color-mix(in srgb, #ffffff 80%, transparent)"
  },
  "--dsw-alias-onboarding-secondary-fill": {
    "light": "#ffffff",
    "dark": "#ffffff"
  },
  "--dsw-alias-onboarding-checkbox-border": {
    "light": "color-mix(in srgb, #0f1115 20%, transparent)",
    "dark": "color-mix(in srgb, #0f1115 20%, transparent)"
  }
};
    var NIGHT_TOKENS = {
  "--dsw-alias-appearance-selected-border": {
    "light": "rgba(170, 185, 255, 0.80)",
    "dark": "rgba(170, 185, 255, 0.80)"
  },
  "--dsw-alias-appearance-selected-fill": {
    "light": "rgba(124, 140, 255, 0.28)",
    "dark": "rgba(124, 140, 255, 0.28)"
  },
  "--dsw-alias-bg-base": {
    "light": "rgba(11, 14, 46, 0.10)",
    "dark": "rgba(11, 14, 46, 0.10)"
  },
  "--dsw-alias-bg-document-preview": {
    "light": "rgba(22, 26, 68, 0.82)",
    "dark": "rgba(22, 26, 68, 0.82)"
  },
  "--dsw-alias-bg-document-selection": {
    "light": "color-mix(in srgb, var(--dsw-static-blue-500) 40%, transparent)",
    "dark": "color-mix(in srgb, var(--dsw-static-blue-500) 40%, transparent)"
  },
  "--dsw-alias-bg-layer-1": {
    "light": "rgba(28, 32, 82, 0.58)",
    "dark": "rgba(28, 32, 82, 0.58)"
  },
  "--dsw-alias-bg-layer-2": {
    "light": "rgba(34, 38, 94, 0.74)",
    "dark": "rgba(34, 38, 94, 0.74)"
  },
  "--dsw-alias-bg-layer-3": {
    "light": "rgba(38, 42, 104, 0.88)",
    "dark": "rgba(38, 42, 104, 0.88)"
  },
  "--dsw-alias-bg-mask-1": {
    "light": "rgba(5, 6, 24, 0.42)",
    "dark": "rgba(5, 6, 24, 0.42)"
  },
  "--dsw-alias-bg-mask-2": {
    "light": "rgba(5, 6, 24, 0.22)",
    "dark": "rgba(5, 6, 24, 0.22)"
  },
  "--dsw-alias-bg-mask-3": {
    "light": "rgba(5, 6, 24, 0.60)",
    "dark": "rgba(5, 6, 24, 0.60)"
  },
  "--dsw-alias-bg-mask-drop": {
    "light": "rgba(16, 18, 56, 0.80)",
    "dark": "rgba(16, 18, 56, 0.80)"
  },
  "--dsw-alias-bg-mask-photo": {
    "light": "rgba(0, 0, 0, 0.88)",
    "dark": "rgba(0, 0, 0, 0.88)"
  },
  "--dsw-alias-bg-module-platform": {
    "light": "rgba(26, 30, 78, 0.62)",
    "dark": "rgba(26, 30, 78, 0.62)"
  },
  "--dsw-alias-bg-multi-select": {
    "light": "rgba(40, 44, 104, 0.68)",
    "dark": "rgba(40, 44, 104, 0.68)"
  },
  "--dsw-alias-bg-overlay": {
    "light": "rgba(26, 28, 78, 0.965)",
    "dark": "rgba(26, 28, 78, 0.965)"
  },
  "--dsw-alias-bg-presentation-stage": {
    "light": "var(--dsw-static-neutral-1000)",
    "dark": "var(--dsw-static-neutral-1000)"
  },
  "--dsw-alias-bg-skeleton": {
    "light": "rgba(170, 185, 255, 0.10)",
    "dark": "rgba(170, 185, 255, 0.10)"
  },
  "--dsw-alias-border-inverted": {
    "light": "rgba(255, 255, 255, 0.06)",
    "dark": "rgba(255, 255, 255, 0.06)"
  },
  "--dsw-alias-border-inverted2": {
    "light": "rgba(255, 255, 255, 0.08)",
    "dark": "rgba(255, 255, 255, 0.08)"
  },
  "--dsw-alias-border-l1": {
    "light": "rgba(190, 200, 255, 0.10)",
    "dark": "rgba(190, 200, 255, 0.10)"
  },
  "--dsw-alias-border-l2": {
    "light": "rgba(190, 200, 255, 0.17)",
    "dark": "rgba(190, 200, 255, 0.17)"
  },
  "--dsw-alias-border-l2-darkmode-thin": {
    "light": "rgba(190, 200, 255, 0.17)",
    "dark": "rgba(190, 200, 255, 0.17)"
  },
  "--dsw-alias-border-l3": {
    "light": "rgba(190, 200, 255, 0.24)",
    "dark": "rgba(190, 200, 255, 0.24)"
  },
  "--dsw-alias-border-l4": {
    "light": "rgba(190, 200, 255, 0.32)",
    "dark": "rgba(190, 200, 255, 0.32)"
  },
  "--dsw-alias-border-selected": {
    "light": "rgba(140, 160, 255, 0.80)",
    "dark": "rgba(140, 160, 255, 0.80)"
  },
  "--dsw-alias-brand-primary": {
    "light": "#8c9cff",
    "dark": "#8c9cff"
  },
  "--dsw-alias-brand-primary-invert": {
    "light": "var(--dsw-static-neutral-bluish-50)",
    "dark": "var(--dsw-static-neutral-bluish-50)"
  },
  "--dsw-alias-brand-primary-new-colorprimary-new-color": {
    "light": "#8c9cff",
    "dark": "#8c9cff"
  },
  "--dsw-alias-brand-text": {
    "light": "#eef2ff",
    "dark": "#eef2ff"
  },
  "--dsw-alias-button-contrast-fill": {
    "light": "var(--dsw-static-neutral-bluish-50)",
    "dark": "var(--dsw-static-neutral-bluish-50)"
  },
  "--dsw-alias-button-elevated-fill": {
    "light": "rgba(42, 48, 112, 0.82)",
    "dark": "rgba(42, 48, 112, 0.82)"
  },
  "--dsw-alias-button-floating-fill": {
    "light": "rgba(44, 50, 118, 0.88)",
    "dark": "rgba(44, 50, 118, 0.88)"
  },
  "--dsw-alias-button-floating-hover": {
    "light": "rgba(64, 72, 154, 0.95)",
    "dark": "rgba(64, 72, 154, 0.95)"
  },
  "--dsw-alias-button-ghost-active-border": {
    "light": "rgba(150, 165, 255, 0.55)",
    "dark": "rgba(150, 165, 255, 0.55)"
  },
  "--dsw-alias-button-ghost-active-fill": {
    "light": "rgba(124, 140, 255, 0.24)",
    "dark": "rgba(124, 140, 255, 0.24)"
  },
  "--dsw-alias-button-ghost-active-hover": {
    "light": "rgba(124, 140, 255, 0.34)",
    "dark": "rgba(124, 140, 255, 0.34)"
  },
  "--dsw-alias-button-info-fill": {
    "light": "#5866e8",
    "dark": "#5866e8"
  },
  "--dsw-alias-button-info-hover": {
    "light": "#7280f5",
    "dark": "#7280f5"
  },
  "--dsw-alias-button-primary-dimmed": {
    "light": "rgba(88, 102, 232, 0.22)",
    "dark": "rgba(88, 102, 232, 0.22)"
  },
  "--dsw-alias-button-primary-fill": {
    "light": "#5866e8",
    "dark": "#5866e8"
  },
  "--dsw-alias-button-primary-hover": {
    "light": "#7280f5",
    "dark": "#7280f5"
  },
  "--dsw-alias-button-tool-bar-fill": {
    "light": "rgba(84, 85, 87, 0.5)",
    "dark": "rgba(84, 85, 87, 0.5)"
  },
  "--dsw-alias-button-tool-bar-fill-invisible": {
    "light": "rgba(31, 31, 31, 0.36)",
    "dark": "rgba(31, 31, 31, 0.36)"
  },
  "--dsw-alias-button-tool-bar-hover": {
    "light": "rgba(84, 85, 87, 0.6)",
    "dark": "rgba(84, 85, 87, 0.6)"
  },
  "--dsw-alias-card-fill": {
    "light": "rgba(30, 34, 88, 0.48)",
    "dark": "rgba(30, 34, 88, 0.48)"
  },
  "--dsw-alias-card-fill-hover": {
    "light": "rgba(40, 46, 108, 0.66)",
    "dark": "rgba(40, 46, 108, 0.66)"
  },
  "--dsw-alias-card-tile-fill": {
    "light": "rgba(40, 46, 110, 0.42)",
    "dark": "rgba(40, 46, 110, 0.42)"
  },
  "--dsw-alias-chart-messages": {
    "light": "var(--dsw-static-blue-450)",
    "dark": "var(--dsw-static-blue-450)"
  },
  "--dsw-alias-chart-system": {
    "light": "var(--dsw-static-neutral-bluish-400)",
    "dark": "var(--dsw-static-neutral-bluish-400)"
  },
  "--dsw-alias-chart-tools": {
    "light": "var(--dsw-static-violet-400)",
    "dark": "var(--dsw-static-violet-400)"
  },
  "--dsw-alias-code-diff-added": {
    "light": "var(--dsw-static-green-500-a12)",
    "dark": "var(--dsw-static-green-500-a12)"
  },
  "--dsw-alias-code-diff-deleted": {
    "light": "var(--dsw-static-red-400-a12)",
    "dark": "var(--dsw-static-red-400-a12)"
  },
  "--dsw-alias-file-diff-added-bg": {
    "light": "rgb(31, 49, 36)",
    "dark": "rgb(31, 49, 36)"
  },
  "--dsw-alias-file-diff-added-gutter": {
    "light": "rgb(19, 32, 22)",
    "dark": "rgb(19, 32, 22)"
  },
  "--dsw-alias-file-diff-added-marker": {
    "light": "rgb(65, 201, 119)",
    "dark": "rgb(65, 201, 119)"
  },
  "--dsw-alias-file-diff-deleted-bg": {
    "light": "rgb(60, 31, 27)",
    "dark": "rgb(60, 31, 27)"
  },
  "--dsw-alias-file-diff-deleted-gutter": {
    "light": "rgb(40, 19, 14)",
    "dark": "rgb(40, 19, 14)"
  },
  "--dsw-alias-file-diff-deleted-marker": {
    "light": "rgb(250, 66, 62)",
    "dark": "rgb(250, 66, 62)"
  },
  "--dsw-alias-hovercard-bg": {
    "light": "#171a4a",
    "dark": "#171a4a"
  },
  "--dsw-alias-hovercard-label-primary": {
    "light": "#ffffff",
    "dark": "#ffffff"
  },
  "--dsw-alias-hovercard-label-secondary": {
    "light": "var(--dsw-static-neutral-bluish-300)",
    "dark": "var(--dsw-static-neutral-bluish-300)"
  },
  "--dsw-alias-hovercard-label-tertiary": {
    "light": "var(--dsw-static-neutral-bluish-400)",
    "dark": "var(--dsw-static-neutral-bluish-400)"
  },
  "--dsw-alias-hovercard-state-done": {
    "light": "var(--dsw-static-violet-400)",
    "dark": "var(--dsw-static-violet-400)"
  },
  "--dsw-alias-hovercard-state-error": {
    "light": "var(--dsw-static-red-400)",
    "dark": "var(--dsw-static-red-400)"
  },
  "--dsw-alias-illustration-background": {
    "light": "rgba(40, 46, 104, 0.65)",
    "dark": "rgba(40, 46, 104, 0.65)"
  },
  "--dsw-alias-illustration-backing": {
    "light": "var(--dsw-static-neutral-bluish-750)",
    "dark": "var(--dsw-static-neutral-bluish-750)"
  },
  "--dsw-alias-illustration-detail": {
    "light": "var(--dsw-static-neutral-bluish-600)",
    "dark": "var(--dsw-static-neutral-bluish-600)"
  },
  "--dsw-alias-illustration-inset": {
    "light": "var(--dsw-alias-illustration-backing)",
    "dark": "var(--dsw-alias-illustration-backing)"
  },
  "--dsw-alias-illustration-shadow": {
    "light": "var(--dsw-alias-illustration-backing)",
    "dark": "var(--dsw-alias-illustration-backing)"
  },
  "--dsw-alias-illustration-surface": {
    "light": "var(--dsw-static-neutral-bluish-700)",
    "dark": "var(--dsw-static-neutral-bluish-700)"
  },
  "--dsw-alias-interactive-bg-active": {
    "light": "rgba(190, 200, 255, 0.14)",
    "dark": "rgba(190, 200, 255, 0.14)"
  },
  "--dsw-alias-interactive-bg-hover": {
    "light": "rgba(190, 200, 255, 0.08)",
    "dark": "rgba(190, 200, 255, 0.08)"
  },
  "--dsw-alias-interactive-bg-hover-accent": {
    "light": "rgba(255, 209, 102, 0.14)",
    "dark": "rgba(255, 209, 102, 0.14)"
  },
  "--dsw-alias-interactive-bg-hover-danger": {
    "light": "rgba(255, 107, 107, 0.10)",
    "dark": "rgba(255, 107, 107, 0.10)"
  },
  "--dsw-alias-interactive-bg-hover-solid": {
    "light": "rgba(48, 54, 120, 0.82)",
    "dark": "rgba(48, 54, 120, 0.82)"
  },
  "--dsw-alias-json-tree-hover": {
    "light": "rgb(232 234 237 / 5%)",
    "dark": "rgb(232 234 237 / 5%)"
  },
  "--dsw-alias-json-tree-icon": {
    "light": "#9aa0a6",
    "dark": "#9aa0a6"
  },
  "--dsw-alias-json-tree-keyword": {
    "light": "#99c8ff",
    "dark": "#99c8ff"
  },
  "--dsw-alias-json-tree-number": {
    "light": "#99c8ff",
    "dark": "#99c8ff"
  },
  "--dsw-alias-json-tree-property": {
    "light": "#5db0d7",
    "dark": "#5db0d7"
  },
  "--dsw-alias-json-tree-punctuation": {
    "light": "#e8eaed",
    "dark": "#e8eaed"
  },
  "--dsw-alias-json-tree-string": {
    "light": "#f28b82",
    "dark": "#f28b82"
  },
  "--dsw-alias-label-caption": {
    "light": "#97a6d2",
    "dark": "#97a6d2"
  },
  "--dsw-alias-label-deep-diving": {
    "light": "color-mix(in srgb, var(--dsw-static-deepseek-450) 55%, var(--dsw-static-neutral-bluish-400))",
    "dark": "color-mix(in srgb, var(--dsw-static-deepseek-450) 55%, var(--dsw-static-neutral-bluish-400))"
  },
  "--dsw-alias-label-deep-diving-shimmer": {
    "light": "color-mix(in srgb, var(--dsw-static-blue-300) 65%, var(--dsw-static-deepseek-400))",
    "dark": "color-mix(in srgb, var(--dsw-static-blue-300) 65%, var(--dsw-static-deepseek-400))"
  },
  "--dsw-alias-label-dimmed": {
    "light": "#7482ad",
    "dark": "#7482ad"
  },
  "--dsw-alias-label-document-preview": {
    "light": "#cfd9ff",
    "dark": "#cfd9ff"
  },
  "--dsw-alias-label-on-color": {
    "light": "#ffffff",
    "dark": "#ffffff"
  },
  "--dsw-alias-label-primary": {
    "light": "#eef2ff",
    "dark": "#eef2ff"
  },
  "--dsw-alias-label-primary-bluish": {
    "light": "#b8c7ff",
    "dark": "#b8c7ff"
  },
  "--dsw-alias-label-primary-dimmed": {
    "light": "#dfe6ff",
    "dark": "#dfe6ff"
  },
  "--dsw-alias-label-primary-foreground": {
    "light": "#ffffff",
    "dark": "#ffffff"
  },
  "--dsw-alias-label-primary-inverted": {
    "light": "var(--dsw-static-neutral-bluish-800)",
    "dark": "var(--dsw-static-neutral-bluish-800)"
  },
  "--dsw-alias-label-secondary": {
    "light": "#c7d1ef",
    "dark": "#c7d1ef"
  },
  "--dsw-alias-label-shimmer": {
    "light": "color-mix(in srgb, var(--dsw-static-neutral-00) 45%, transparent)",
    "dark": "color-mix(in srgb, var(--dsw-static-neutral-00) 45%, transparent)"
  },
  "--dsw-alias-label-tertiary": {
    "light": "#a7b4dc",
    "dark": "#a7b4dc"
  },
  "--dsw-alias-link": {
    "light": "#8fd0ff",
    "dark": "#8fd0ff"
  },
  "--dsw-alias-markdown-citation": {
    "light": "rgba(34, 38, 92, 0.66)",
    "dark": "rgba(34, 38, 92, 0.66)"
  },
  "--dsw-alias-markdown-code-block": {
    "light": "rgba(14, 18, 54, 0.70)",
    "dark": "rgba(14, 18, 54, 0.70)"
  },
  "--dsw-alias-markdown-code-block-banner": {
    "light": "rgba(24, 28, 74, 0.82)",
    "dark": "rgba(24, 28, 74, 0.82)"
  },
  "--dsw-alias-markdown-code-segment-selected": {
    "light": "rgba(64, 70, 142, 0.80)",
    "dark": "rgba(64, 70, 142, 0.80)"
  },
  "--dsw-alias-markdown-code-segment-unselected": {
    "light": "rgba(34, 38, 94, 0.64)",
    "dark": "rgba(34, 38, 94, 0.64)"
  },
  "--dsw-alias-markdown-inline-code": {
    "light": "rgba(40, 44, 98, 0.62)",
    "dark": "rgba(40, 44, 98, 0.62)"
  },
  "--dsw-alias-markdown-placeholder": {
    "light": "rgba(28, 32, 82, 0.62)",
    "dark": "rgba(28, 32, 82, 0.62)"
  },
  "--dsw-alias-markdown-tag": {
    "light": "rgba(46, 50, 112, 0.62)",
    "dark": "rgba(46, 50, 112, 0.62)"
  },
  "--dsw-alias-menu-group-header-fill": {
    "light": "rgba(26, 28, 78, 0.96)",
    "dark": "rgba(26, 28, 78, 0.96)"
  },
  "--dsw-alias-menu-icon": {
    "light": "#c7d1ef",
    "dark": "#c7d1ef"
  },
  "--dsw-alias-scrollbar-bg-l1": {
    "light": "rgba(200, 210, 255, 0.22)",
    "dark": "rgba(200, 210, 255, 0.22)"
  },
  "--dsw-alias-scrollbar-bg-l2": {
    "light": "rgba(200, 210, 255, 0.22)",
    "dark": "rgba(200, 210, 255, 0.22)"
  },
  "--dsw-alias-scrollbar-hover-l1": {
    "light": "rgba(200, 210, 255, 0.38)",
    "dark": "rgba(200, 210, 255, 0.38)"
  },
  "--dsw-alias-scrollbar-hover-l2": {
    "light": "rgba(200, 210, 255, 0.38)",
    "dark": "rgba(200, 210, 255, 0.38)"
  },
  "--dsw-alias-state-business-primary": {
    "light": "#9baaff",
    "dark": "#9baaff"
  },
  "--dsw-alias-state-business-tertiary": {
    "light": "rgba(124, 140, 255, 0.22)",
    "dark": "rgba(124, 140, 255, 0.22)"
  },
  "--dsw-alias-state-done-primary": {
    "light": "var(--dsw-static-violet-400)",
    "dark": "var(--dsw-static-violet-400)"
  },
  "--dsw-alias-state-error-primary": {
    "light": "var(--dsw-static-red-400)",
    "dark": "var(--dsw-static-red-400)"
  },
  "--dsw-alias-state-error-secondary": {
    "light": "var(--dsw-static-red-400)",
    "dark": "var(--dsw-static-red-400)"
  },
  "--dsw-alias-state-idle-primary": {
    "light": "var(--dsw-static-neutral-600)",
    "dark": "var(--dsw-static-neutral-600)"
  },
  "--dsw-alias-state-success-primary": {
    "light": "var(--dsw-static-green-500)",
    "dark": "var(--dsw-static-green-500)"
  },
  "--dsw-alias-state-success-secondary": {
    "light": "var(--dsw-static-green-400)",
    "dark": "var(--dsw-static-green-400)"
  },
  "--dsw-alias-state-success-tertiary": {
    "light": "var(--dsw-static-green-900)",
    "dark": "var(--dsw-static-green-900)"
  },
  "--dsw-alias-state-warn-label": {
    "light": "var(--dsw-static-amber-600)",
    "dark": "var(--dsw-static-amber-600)"
  },
  "--dsw-alias-state-warn-primary": {
    "light": "var(--dsw-static-amber-500)",
    "dark": "var(--dsw-static-amber-500)"
  },
  "--dsw-alias-state-warn-secondary": {
    "light": "var(--dsw-static-amber-400)",
    "dark": "var(--dsw-static-amber-400)"
  },
  "--dsw-alias-state-warn-tertiary": {
    "light": "var(--dsw-static-amber-900)",
    "dark": "var(--dsw-static-amber-900)"
  },
  "--dsw-alias-switch-thumb": {
    "light": "var(--dsw-static-neutral-bluish-400)",
    "dark": "var(--dsw-static-neutral-bluish-400)"
  },
  "--dsw-alias-toast-action": {
    "light": "#ffd166",
    "dark": "#ffd166"
  },
  "--dsw-alias-toast-bg": {
    "light": "#171a4a",
    "dark": "#171a4a"
  },
  "--dsw-alias-toast-label": {
    "light": "#ffffff",
    "dark": "#ffffff"
  },
  "--dsw-alias-tooltip-bg": {
    "light": "#171a4a",
    "dark": "#171a4a"
  },
  "--dsw-alias-tooltip-key-bg": {
    "light": "color-mix(in srgb, var(--dsw-alias-tooltip-bg), white 18%)",
    "dark": "color-mix(in srgb, var(--dsw-alias-tooltip-bg), white 18%)"
  },
  "--dsw-alias-tooltip-label": {
    "light": "#ffffff",
    "dark": "#ffffff"
  },
  "--dsw-alias-trajectory-accent": {
    "light": "#ffd166",
    "dark": "#ffd166"
  },
  "--dsw-alias-turn-trigger-bg": {
    "light": "rgba(26, 30, 82, 0.55)",
    "dark": "rgba(26, 30, 82, 0.55)"
  },
  "--dsw-alias-turn-trigger-bg-hover": {
    "light": "rgba(38, 44, 108, 0.66)",
    "dark": "rgba(38, 44, 108, 0.66)"
  },
  "--dsw-menu-surface-fill": {
    "light": "rgba(28, 30, 82, 0.86)",
    "dark": "rgba(28, 30, 82, 0.86)"
  },
  "--dsw-specific-bubble": {
    "light": "rgba(104, 112, 240, 0.38)",
    "dark": "rgba(104, 112, 240, 0.38)"
  },
  "--dsw-specific-bubble-highlight": {
    "light": "rgba(140, 130, 255, 0.52)",
    "dark": "rgba(140, 130, 255, 0.52)"
  },
  "--dsw-specific-file-upload-track": {
    "light": "rgba(190, 200, 255, 0.16)",
    "dark": "rgba(190, 200, 255, 0.16)"
  },
  "--dsw-specific-guide-hero": {
    "light": "rgba(110, 100, 220, 0.40)",
    "dark": "rgba(110, 100, 220, 0.40)"
  },
  "--dsw-specific-input-major": {
    "light": "rgba(34, 38, 96, 0.88)",
    "dark": "rgba(34, 38, 96, 0.88)"
  },
  "--dsw-specific-login-input": {
    "light": "rgba(24, 28, 80, 0.86)",
    "dark": "rgba(24, 28, 80, 0.86)"
  },
  "--dsw-specific-menu": {
    "light": "rgba(28, 30, 82, 0.86)",
    "dark": "rgba(28, 30, 82, 0.86)"
  },
  "--dsw-specific-selector": {
    "light": "rgba(255, 255, 255, 0.14)",
    "dark": "rgba(255, 255, 255, 0.14)"
  },
  "--dsw-specific-sidebar-fill": {
    "light": "rgba(14, 18, 54, 0.32)",
    "dark": "rgba(14, 18, 54, 0.32)"
  },
  "--dsw-specific-sidebar-glass-collapsed-fill": {
    "light": "var(--dsw-specific-sidebar-glass-fill)",
    "dark": "var(--dsw-specific-sidebar-glass-fill)"
  },
  "--dsw-specific-sidebar-glass-collapsed-hover": {
    "light": "var(--dsw-specific-sidebar-glass-hover)",
    "dark": "var(--dsw-specific-sidebar-glass-hover)"
  },
  "--dsw-specific-sidebar-glass-fill": {
    "light": "rgb(255 255 255 / 0.15)",
    "dark": "rgb(255 255 255 / 0.15)"
  },
  "--dsw-specific-sidebar-glass-hover": {
    "light": "rgb(255 255 255 / 0.2)",
    "dark": "rgb(255 255 255 / 0.2)"
  },
  "--dsw-specific-sidebar-nav-item-active": {
    "light": "rgba(124, 140, 255, 0.26)",
    "dark": "rgba(124, 140, 255, 0.26)"
  },
  "--dsw-specific-sidebar-nav-item-active-accent": {
    "light": "rgba(255, 209, 102, 0.30)",
    "dark": "rgba(255, 209, 102, 0.30)"
  },
  "--dsw-specific-sidebar-right-flash": {
    "light": "#ffd166",
    "dark": "#ffd166"
  },
  "--dsw-specific-sidebar-tint": {
    "light": "rgba(14, 18, 54, 0.30)",
    "dark": "rgba(14, 18, 54, 0.30)"
  },
  "--dsw-specific-sidebar-wash-bottom": {
    "light": "rgba(190, 120, 255, 0.08)",
    "dark": "rgba(190, 120, 255, 0.08)"
  },
  "--dsw-specific-sidebar-wash-top": {
    "light": "rgba(120, 150, 255, 0.10)",
    "dark": "rgba(120, 150, 255, 0.10)"
  },
  "--dsw-specific-tip": {
    "light": "rgba(30, 34, 90, 0.92)",
    "dark": "rgba(30, 34, 90, 0.92)"
  },
  "--dsw-static-amber-100": {
    "light": "rgb(254, 245, 231)",
    "dark": "rgb(254, 245, 231)"
  },
  "--dsw-static-amber-400": {
    "light": "rgb(247, 173, 49)",
    "dark": "rgb(247, 173, 49)"
  },
  "--dsw-static-amber-500": {
    "light": "rgb(245, 158, 11)",
    "dark": "rgb(245, 158, 11)"
  },
  "--dsw-static-amber-600": {
    "light": "rgb(221, 134, 41)",
    "dark": "rgb(221, 134, 41)"
  },
  "--dsw-static-amber-900": {
    "light": "rgb(39, 36, 31)",
    "dark": "rgb(39, 36, 31)"
  },
  "--dsw-static-blue-100": {
    "light": "rgb(219, 234, 254)",
    "dark": "rgb(219, 234, 254)"
  },
  "--dsw-static-blue-300": {
    "light": "rgb(147, 197, 253)",
    "dark": "rgb(147, 197, 253)"
  },
  "--dsw-static-blue-400": {
    "light": "rgb(96, 165, 250)",
    "dark": "rgb(96, 165, 250)"
  },
  "--dsw-static-blue-450": {
    "light": "rgb(77, 147, 248)",
    "dark": "rgb(77, 147, 248)"
  },
  "--dsw-static-blue-50": {
    "light": "rgb(239, 246, 255)",
    "dark": "rgb(239, 246, 255)"
  },
  "--dsw-static-blue-500": {
    "light": "rgb(59, 130, 246)",
    "dark": "rgb(59, 130, 246)"
  },
  "--dsw-static-blue-50p": {
    "light": "rgb(234, 243, 255)",
    "dark": "rgb(234, 243, 255)"
  },
  "--dsw-static-blue-600": {
    "light": "rgb(37, 99, 235)",
    "dark": "rgb(37, 99, 235)"
  },
  "--dsw-static-blue-75": {
    "light": "rgb(229, 240, 255)",
    "dark": "rgb(229, 240, 255)"
  },
  "--dsw-static-blue-800": {
    "light": "rgb(30, 64, 175)",
    "dark": "rgb(30, 64, 175)"
  },
  "--dsw-static-blue-900": {
    "light": "rgb(14, 48, 116)",
    "dark": "rgb(14, 48, 116)"
  },
  "--dsw-static-blue-950": {
    "light": "rgb(23, 37, 84)",
    "dark": "rgb(23, 37, 84)"
  },
  "--dsw-static-deepseek-100": {
    "light": "rgb(228, 237, 253)",
    "dark": "rgb(228, 237, 253)"
  },
  "--dsw-static-deepseek-200": {
    "light": "rgb(211, 226, 255)",
    "dark": "rgb(211, 226, 255)"
  },
  "--dsw-static-deepseek-300": {
    "light": "rgb(183, 200, 254)",
    "dark": "rgb(183, 200, 254)"
  },
  "--dsw-static-deepseek-400": {
    "light": "rgb(122, 170, 255)",
    "dark": "rgb(122, 170, 255)"
  },
  "--dsw-static-deepseek-450": {
    "light": "rgb(86, 134, 254)",
    "dark": "rgb(86, 134, 254)"
  },
  "--dsw-static-deepseek-50": {
    "light": "rgb(237, 243, 254)",
    "dark": "rgb(237, 243, 254)"
  },
  "--dsw-static-deepseek-500": {
    "light": "rgb(65, 118, 230)",
    "dark": "rgb(65, 118, 230)"
  },
  "--dsw-static-deepseek-600": {
    "light": "rgb(72, 104, 178)",
    "dark": "rgb(72, 104, 178)"
  },
  "--dsw-static-deepseek-700-delete": {
    "light": "rgb(47, 76, 143)",
    "dark": "rgb(47, 76, 143)"
  },
  "--dsw-static-deepseek-800": {
    "light": "rgb(52, 65, 91)",
    "dark": "rgb(52, 65, 91)"
  },
  "--dsw-static-deepseek-900": {
    "light": "rgb(40, 49, 66)",
    "dark": "rgb(40, 49, 66)"
  },
  "--dsw-static-green-100": {
    "light": "rgb(230, 250, 237)",
    "dark": "rgb(230, 250, 237)"
  },
  "--dsw-static-green-400": {
    "light": "rgb(78, 209, 126)",
    "dark": "rgb(78, 209, 126)"
  },
  "--dsw-static-green-500": {
    "light": "rgb(34, 197, 94)",
    "dark": "rgb(34, 197, 94)"
  },
  "--dsw-static-green-500-a08": {
    "light": "rgb(34 197 94 / 8%)",
    "dark": "rgb(34 197 94 / 8%)"
  },
  "--dsw-static-green-500-a12": {
    "light": "rgb(34 197 94 / 12%)",
    "dark": "rgb(34 197 94 / 12%)"
  },
  "--dsw-static-green-900": {
    "light": "rgb(35, 60, 44)",
    "dark": "rgb(35, 60, 44)"
  },
  "--dsw-static-neutral-00": {
    "light": "rgb(255, 255, 255)",
    "dark": "rgb(255, 255, 255)"
  },
  "--dsw-static-neutral-100": {
    "light": "rgb(245, 245, 245)",
    "dark": "rgb(245, 245, 245)"
  },
  "--dsw-static-neutral-1000": {
    "light": "rgb(0, 0, 0)",
    "dark": "rgb(0, 0, 0)"
  },
  "--dsw-static-neutral-150": {
    "light": "rgb(237, 237, 237)",
    "dark": "rgb(237, 237, 237)"
  },
  "--dsw-static-neutral-200": {
    "light": "rgb(229, 229, 229)",
    "dark": "rgb(229, 229, 229)"
  },
  "--dsw-static-neutral-250": {
    "light": "rgb(220, 220, 220)",
    "dark": "rgb(220, 220, 220)"
  },
  "--dsw-static-neutral-300": {
    "light": "rgb(212, 212, 212)",
    "dark": "rgb(212, 212, 212)"
  },
  "--dsw-static-neutral-400": {
    "light": "rgb(162, 164, 166)",
    "dark": "rgb(162, 164, 166)"
  },
  "--dsw-static-neutral-50": {
    "light": "rgb(250, 250, 250)",
    "dark": "rgb(250, 250, 250)"
  },
  "--dsw-static-neutral-500": {
    "light": "rgb(127, 130, 135)",
    "dark": "rgb(127, 130, 135)"
  },
  "--dsw-static-neutral-550": {
    "light": "rgb(101, 103, 107)",
    "dark": "rgb(101, 103, 107)"
  },
  "--dsw-static-neutral-600": {
    "light": "rgb(84, 85, 87)",
    "dark": "rgb(84, 85, 87)"
  },
  "--dsw-static-neutral-700": {
    "light": "rgb(60, 60, 61)",
    "dark": "rgb(60, 60, 61)"
  },
  "--dsw-static-neutral-800": {
    "light": "rgb(41, 41, 41)",
    "dark": "rgb(41, 41, 41)"
  },
  "--dsw-static-neutral-850": {
    "light": "rgb(33, 33, 35)",
    "dark": "rgb(33, 33, 35)"
  },
  "--dsw-static-neutral-900": {
    "light": "rgb(15, 15, 15)",
    "dark": "rgb(15, 15, 15)"
  },
  "--dsw-static-neutral-bluish-00": {
    "light": "rgb(255, 255, 255)",
    "dark": "rgb(255, 255, 255)"
  },
  "--dsw-static-neutral-bluish-100": {
    "light": "rgb(235, 238, 242)",
    "dark": "rgb(235, 238, 242)"
  },
  "--dsw-static-neutral-bluish-1000": {
    "light": "rgb(15, 17, 21)",
    "dark": "rgb(15, 17, 21)"
  },
  "--dsw-static-neutral-bluish-150": {
    "light": "rgb(233, 236, 242)",
    "dark": "rgb(233, 236, 242)"
  },
  "--dsw-static-neutral-bluish-200": {
    "light": "rgb(225, 229, 238)",
    "dark": "rgb(225, 229, 238)"
  },
  "--dsw-static-neutral-bluish-300": {
    "light": "rgb(207, 211, 214)",
    "dark": "rgb(207, 211, 214)"
  },
  "--dsw-static-neutral-bluish-310": {
    "light": "rgb(202, 210, 219)",
    "dark": "rgb(202, 210, 219)"
  },
  "--dsw-static-neutral-bluish-400": {
    "light": "rgb(173, 178, 184)",
    "dark": "rgb(173, 178, 184)"
  },
  "--dsw-static-neutral-bluish-50": {
    "light": "rgb(249, 250, 251)",
    "dark": "rgb(249, 250, 251)"
  },
  "--dsw-static-neutral-bluish-500": {
    "light": "rgb(151, 157, 166)",
    "dark": "rgb(151, 157, 166)"
  },
  "--dsw-static-neutral-bluish-55": {
    "light": "rgb(245, 247, 250)",
    "dark": "rgb(245, 247, 250)"
  },
  "--dsw-static-neutral-bluish-60": {
    "light": "rgb(249, 250, 251)",
    "dark": "rgb(249, 250, 251)"
  },
  "--dsw-static-neutral-bluish-600": {
    "light": "rgb(129, 133, 140)",
    "dark": "rgb(129, 133, 140)"
  },
  "--dsw-static-neutral-bluish-700": {
    "light": "rgb(97, 102, 107)",
    "dark": "rgb(97, 102, 107)"
  },
  "--dsw-static-neutral-bluish-75": {
    "light": "rgb(241, 243, 245)",
    "dark": "rgb(241, 243, 245)"
  },
  "--dsw-static-neutral-bluish-750": {
    "light": "rgb(67, 69, 74)",
    "dark": "rgb(67, 69, 74)"
  },
  "--dsw-static-neutral-bluish-800": {
    "light": "rgb(53, 54, 56)",
    "dark": "rgb(53, 54, 56)"
  },
  "--dsw-static-neutral-bluish-850": {
    "light": "rgb(44, 44, 46)",
    "dark": "rgb(44, 44, 46)"
  },
  "--dsw-static-neutral-bluish-875": {
    "light": "rgb(35, 35, 36)",
    "dark": "rgb(35, 35, 36)"
  },
  "--dsw-static-neutral-bluish-90": {
    "light": "rgb(237, 240, 244)",
    "dark": "rgb(237, 240, 244)"
  },
  "--dsw-static-neutral-bluish-900": {
    "light": "rgb(27, 27, 28)",
    "dark": "rgb(27, 27, 28)"
  },
  "--dsw-static-neutral-bluish-950": {
    "light": "rgb(21, 21, 23)",
    "dark": "rgb(21, 21, 23)"
  },
  "--dsw-static-red-100": {
    "light": "rgb(254, 226, 226)",
    "dark": "rgb(254, 226, 226)"
  },
  "--dsw-static-red-400": {
    "light": "rgb(242, 90, 90)",
    "dark": "rgb(242, 90, 90)"
  },
  "--dsw-static-red-400-a12": {
    "light": "rgb(242 90 90 / 12%)",
    "dark": "rgb(242 90 90 / 12%)"
  },
  "--dsw-static-red-50": {
    "light": "rgb(254, 242, 242)",
    "dark": "rgb(254, 242, 242)"
  },
  "--dsw-static-red-500": {
    "light": "rgb(239, 68, 68)",
    "dark": "rgb(239, 68, 68)"
  },
  "--dsw-static-red-600": {
    "light": "rgb(236, 19, 19)",
    "dark": "rgb(236, 19, 19)"
  },
  "--dsw-static-red-600-a08": {
    "light": "rgb(236 19 19 / 8%)",
    "dark": "rgb(236 19 19 / 8%)"
  },
  "--dsw-static-red-900": {
    "light": "rgb(87, 12, 12)",
    "dark": "rgb(87, 12, 12)"
  },
  "--dsw-static-violet-400": {
    "light": "rgb(167, 139, 250)",
    "dark": "rgb(167, 139, 250)"
  },
  "--dsw-static-violet-600": {
    "light": "rgb(124, 58, 237)",
    "dark": "rgb(124, 58, 237)"
  },
  "--dsw-linear-gradient-think": {
    "light": "linear-gradient(180deg, rgba(24, 28, 82, 0.80) 20.19%, rgba(24, 28, 82, 0) 100%)",
    "dark": "linear-gradient(180deg, rgba(24, 28, 82, 0.80) 20.19%, rgba(24, 28, 82, 0) 100%)"
  },
  "--dsw-linear-think-select": {
    "light": "linear-gradient(180deg, rgba(38, 44, 110, 0.86) 20.19%, rgba(38, 44, 110, 0) 100%)",
    "dark": "linear-gradient(180deg, rgba(38, 44, 110, 0.86) 20.19%, rgba(38, 44, 110, 0) 100%)"
  },
  "--dsw-mask-blur": {
    "light": "none",
    "dark": "none"
  },
  "--shiki-token-constant": {
    "light": "#4dabf7",
    "dark": "#4dabf7"
  },
  "--shiki-token-string": {
    "light": "#69db7c",
    "dark": "#69db7c"
  },
  "--shiki-token-comment": {
    "light": "#adb5bd",
    "dark": "#adb5bd"
  },
  "--shiki-token-keyword": {
    "light": "#faa2c1",
    "dark": "#faa2c1"
  },
  "--shiki-token-parameter": {
    "light": "#ffa94d",
    "dark": "#ffa94d"
  },
  "--shiki-token-function": {
    "light": "#b197fc",
    "dark": "#b197fc"
  },
  "--shiki-token-string-expression": {
    "light": "#8ce99a",
    "dark": "#8ce99a"
  },
  "--shiki-token-punctuation": {
    "light": "#ced4da",
    "dark": "#ced4da"
  },
  "--shiki-token-link": {
    "light": "#74c0fc",
    "dark": "#74c0fc"
  },
  "--dsw-alias-onboarding-accent": {
    "light": "rgb(124, 140, 255)",
    "dark": "rgb(124, 140, 255)"
  },
  "--dsw-alias-onboarding-card-fill": {
    "light": "color-mix(in srgb, #252a66 80%, transparent)",
    "dark": "color-mix(in srgb, #252a66 80%, transparent)"
  },
  "--dsw-alias-onboarding-secondary-fill": {
    "light": "rgba(40, 44, 104, 0.92)",
    "dark": "rgba(40, 44, 104, 0.92)"
  },
  "--dsw-alias-onboarding-checkbox-border": {
    "light": "rgba(190, 200, 255, 0.20)",
    "dark": "rgba(190, 200, 255, 0.20)"
  }
};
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
