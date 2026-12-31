const task = await createTaskSpace("comp37-frames");
const page = task.page("p1");
await page.goto("file:///E:/DEEPSEEK/2026-12-31_对话框互动与桌宠方案/dsh-companion-37/mockups/frames-preview.html");
await page.waitForSelector("#d svg", { timeout: 10000 });
await new Promise((r) => setTimeout(r, 500));
const shot = await page.screenshot({ path: "E:/DEEPSEEK/2026-12-31_对话框互动与桌宠方案/dsh-companion-37/mockups/_raw-frames.png" });
console.log("SHOT", shot);
await task.finish({ keep: [] });
