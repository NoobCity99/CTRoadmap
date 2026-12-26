import { describe, expect, it } from "vitest";
import {
  APPEARANCE_PREFERENCES_STORAGE_KEY as key,
  applyCanvasStyleSelection, getActiveCanvasStyle, readAppearancePreferences,
  transitionAppearanceMode, writeAppearancePreferences, type AppearanceStorage
} from "./preferences";

function memoryStorage(initial: Record<string, string> = {}) {
  const values = new Map(Object.entries(initial));
  const reads: string[] = [];
  const writes: Array<[string, string]> = [];
  const storage: AppearanceStorage = {
    getItem(key) { reads.push(key); return values.get(key) ?? null; },
    setItem(key, value) { writes.push([key, value]); values.set(key, value); }
  };
  return { reads, storage, values, writes };
}

const previous = "ctroadmap.public.canvasAppearance.v2";
const classic = { canvasThemeId: "cyber", canvasBackgroundId: "grid" };
const zima = { canvasThemeId: "blueprint", canvasBackgroundId: "zima_carbon" };
const defaults = { version: 3, appAppearanceMode: "classic", perMode: { classic } };

describe("public Canvas appearance", () => {
  it("uses the Classic default without consulting full application preferences", () => {
    const state = memoryStorage({ "ctroadmap.appearancePreferences.v2": '{"appAppearanceMode":"zima"}' });
    expect(readAppearancePreferences(state.storage)).toEqual(defaults);
    expect(state.reads).toEqual([key, previous]);
  });

  it("migrates public v2 without losing Classic and remembers both modes independently", () => {
    const original = { canvasThemeId: "stellar", canvasBackgroundId: "pcb_trace" } as const;
    const state = memoryStorage({ [previous]: JSON.stringify({ version: 2, ...original, extra: "discard" }) });
    const migrated = readAppearancePreferences(state.storage);
    expect(getActiveCanvasStyle(migrated)).toEqual(original);
    const light = transitionAppearanceMode(migrated, "zima");
    expect(getActiveCanvasStyle(light)).toEqual(zima);
    const selected = { canvasThemeId: "nes", canvasBackgroundId: "nes_grid" } as const;
    writeAppearancePreferences(applyCanvasStyleSelection(light, selected), state.storage);
    expect(state.writes.map(([name]) => name)).toEqual([key]);
    const restored = readAppearancePreferences(state.storage);
    expect(getActiveCanvasStyle(restored)).toEqual(selected);
    expect(getActiveCanvasStyle(transitionAppearanceMode(restored, "classic"))).toEqual(original);
  });

  it.each(["bad-json", "null", "[]", '{"version":2}', '{"version":2,"canvasThemeId":"custom","canvasBackgroundId":"grid"}',
    '{"version":2,"canvasThemeId":"nes","canvasBackgroundId":"missing"}',
    JSON.stringify({ ...defaults, appAppearanceMode: "zima" }),
    JSON.stringify({ ...defaults, perMode: { classic, zima: { ...zima, canvasThemeId: "custom" } } })
  ])("rejects malformed or unsupported selection %s", value => {
    expect(readAppearancePreferences(memoryStorage({ [key]: value, [previous]: value }).storage)).toEqual(defaults);
  });

  it("tolerates storage failure", () => {
    const broken = { getItem() { throw Error("blocked"); }, setItem() { throw Error("blocked"); } };
    expect(readAppearancePreferences(broken)).toEqual(defaults);
    expect(() => writeAppearancePreferences(readAppearancePreferences(null), broken)).not.toThrow();
  });
});
