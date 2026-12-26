import { expect, test } from "@playwright/test";
import { boot, mockCanvas, openStyleEditor } from "./fixtures/publicCanvas";

test.use({ viewport: { width: 1440, height: 920 } });

test("public toolbar, branding, Settings navigation, metadata and Debug Log", async ({ page }, info) => {
  const api = await mockCanvas(page);
  await boot(page);
  const logo = page.getByRole("button", { name: "Swap CTRoadmap logo colors" });
  const ct = logo.locator(".brand-text-logo__ctr");
  const roadmap = logo.locator(".brand-text-logo__roadmap");
  await expect(ct).toHaveCSS("color", "rgb(255, 255, 255)");
  await logo.click();
  await expect(ct).toHaveCSS("color", "rgb(0, 82, 255)");
  await expect(roadmap).toHaveCSS("color", "rgb(255, 255, 255)");
  await logo.press("Space");
  await expect(logo).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".topbar").getByRole("button")).toHaveCount(9);
  await expect(page.locator(".topbar").getByRole("button", { name: /Undo|Redo|Update|Snapshot|Handbook/i })).toHaveCount(0);
  await page.screenshot({ path: info.outputPath("classic.png") });
  await openStyleEditor(page);
  const dialog = page.getByRole("dialog", { name: "Settings" });
  await expect(dialog.getByRole("tab")).toHaveText(["APPEARANCE/THEMES", "PREFERENCES", "DEBUG LOG"]);
  await expect(dialog.getByRole("tab").first()).toBeFocused();
  const links = dialog.getByRole("link");
  await expect(links).toHaveCount(3);
  await expect(links.nth(0)).toHaveAttribute("href", "https://www.buymeacoffee.com/noobcity99");
  await expect(links.nth(1)).toHaveAttribute("href", "https://www.youtube.com/playlist?list=PLe-b01WqxYXE");
  await expect(links.nth(2)).toHaveAttribute("href", "https://discord.gg/p2HQH6jUbf");
  await page.keyboard.press("End");
  const log = dialog.getByRole("tabpanel");
  await expect(log.locator(".settings-section__title")).toHaveText(["App Metadata", "Debug Log"]);
  await expect(log.locator(".metadata-grid span")).toHaveText([
    "Version", "Channel", "Deployment", "Build SHA", "Build date", "Tiles", "Links", "Layers", "Active layer", "Backend"
  ]);
  await expect(log.locator(".metadata-grid strong")).toHaveText([
    "v0.10.0", "beta", "docker", "test", "test", "7", "1", "1", "Everything", "CTRoadmap: ok"
  ]);
  await page.screenshot({ path: info.outputPath("debug.png") });
  const downloaded = page.waitForEvent("download");
  await log.getByRole("button", { name: "Export Debug Log" }).click();
  expect((await downloaded).suggestedFilename()).toMatch(/\.json$/);
  await log.getByRole("button", { name: "Clear Local Log" }).click();
  await expect(log.getByText("No debug events yet")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Settings" })).toBeFocused();
  await openStyleEditor(page);
  await dialog.getByRole("button", { name: "ZIMA Mode" }).click();
  await page.keyboard.press("Escape");
  await expect(logo).toHaveCount(0);
  await expect(page.locator(".brand")).toHaveAttribute("role", "img");
  await page.screenshot({ path: info.outputPath("zima.png") });
  expect(api.saves).toHaveLength(0);
});

test("five Canvas preferences persist locally, including bounded palette and Planning guard", async ({ page }, info) => {
  const api = await mockCanvas(page);
  await boot(page);
  const planning = page.getByRole("button", { name: "Planning Mode", exact: true });
  await planning.click();
  await openStyleEditor(page);
  const preferences = page.getByRole("tab", { name: "Preferences" });
  await preferences.click();
  const options = page.getByRole("dialog").getByRole("checkbox");
  await expect(options).toHaveCount(5);
  await expect(options.last()).toBeDisabled();
  await page.keyboard.press("Escape");
  await planning.click();
  await openStyleEditor(page);
  await preferences.click();
  for (const option of await options.all()) await option.check();
  await page.screenshot({ path: info.outputPath("preferences.png") });
  await page.keyboard.press("Escape");
  await page.reload();
  await expect(page.locator(".react-flow__edge-path").first()).toBeVisible();
  await expect(page.locator(".react-flow__minimap, .react-flow__edge-text, .status-strip")).toHaveCount(0);
  await expect(planning).toHaveCount(0);
  const previous = page.getByRole("button", { name: "Previous tile type" });
  await expect(previous).toBeDisabled();
  await page.getByRole("button", { name: "Next tile type" }).click();
  await expect(previous).toBeEnabled();
  await previous.click();
  await openStyleEditor(page);
  await preferences.click();
  for (const option of await options.all()) {
    await expect(option).toBeChecked();
    await option.uncheck();
  }
  await page.keyboard.press("Escape");
  await expect(previous).toBeEnabled();
  await expect(planning).toBeVisible();
  await expect(page.locator(".react-flow__minimap")).toBeVisible();
  await expect(page.locator(".status-strip")).toBeVisible();
  await expect(page.locator(".react-flow__edge-text").first()).toContainText("calls");
  expect(api.saves).toHaveLength(0);
});

test("only the two left menus open, navigate and close independently", async ({ page }, info) => {
  const api = await mockCanvas(page);
  const views = api.atlas().views;
  for (let i = 1; i <= 7; i++) views.push({ ...views[0], id: "layer" + i, title: "Layer " + i });
  await boot(page);
  await expect(page.locator(".wedge-trigger")).toHaveCount(2);
  const layers = page.getByRole("button", { name: "Layers menu" });
  const controls = page.getByRole("button", { name: "Canvas controls" });
  await layers.press("ArrowDown");
  await page.keyboard.press("End");
  await expect(page.getByRole("button", { name: "Layer 7", exact: true })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(layers).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".status-strip")).toContainText("Layer: Layer 7");
  await layers.click();
  await expect(page.getByRole("button", { name: "Layer 7", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.screenshot({ path: info.outputPath("layers.png"), animations: "disabled" });
  await controls.click();
  await expect(layers).toHaveAttribute("aria-expanded", "false");
  const fan = page.getByRole("group", { name: "Canvas controls" });
  await expect(fan.getByRole("button")).toHaveCount(5);
  await page.screenshot({ path: info.outputPath("controls.png"), animations: "disabled" });
  await fan.getByRole("button", { name: "Lock", exact: true }).locator(".wedge-face").click();
  await expect(page.locator(".react-flow__node.draggable")).toHaveCount(0);
  await fan.getByRole("button", { name: "Unlock" }).press("Enter");
  await expect(page.locator(".react-flow__node.draggable").first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(controls).toBeFocused();
  await layers.click();
  await page.locator(".search-box input").click();
  await expect(layers).toHaveAttribute("aria-expanded", "false");
  await openStyleEditor(page);
  await page.getByRole("tab", { name: "Debug Log" }).click();
  await expect(page.locator(".metadata-grid strong").nth(8)).toHaveText("Layer 7");
  expect(api.saves).toHaveLength(0);
});

test("compact layout retains accessible controls and navigation", async ({ page }, info) => {
  await page.setViewportSize({ width: 480, height: 900 });
  await page.route("https://cdn.buymeacoffee.com/**", route => route.abort());
  await mockCanvas(page);
  await boot(page);
  await expect(page.locator(".topbar")).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(480);
  await openStyleEditor(page);
  await expect(page.getByRole("tablist")).toHaveAttribute("aria-orientation", "horizontal");
  await expect(page.getByRole("link", { name: "Buy Me a Coffee" })).toBeVisible();
  await expect(page.locator(".canvas-style-preview")).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: info.outputPath("narrow.png") });
  await page.getByRole("tab", { name: "Debug Log" }).click();
  await expect(page.getByText("v0.10.0")).toBeVisible();
  await page.getByRole("dialog").getByRole("button", { name: "Close settings" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
