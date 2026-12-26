import { isCanvasBackgroundId, isCanvasThemeId } from "./registry";
import type { AppAppearanceMode, AppearancePreferences, CanvasStyleSelection } from "./types";

export const APPEARANCE_PREFERENCES_STORAGE_KEY = "ctroadmap.public.canvasAppearance.v3";
const PREVIOUS_APPEARANCE_KEY = "ctroadmap.public.canvasAppearance.v2";

export const DEFAULT_CLASSIC_CANVAS_STYLE: CanvasStyleSelection = {
  canvasThemeId: "cyber",
  canvasBackgroundId: "grid"
};

export const DEFAULT_ZIMA_CANVAS_STYLE: CanvasStyleSelection = {
  canvasThemeId: "blueprint",
  canvasBackgroundId: "zima_carbon"
};

export interface AppearanceStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function getActiveCanvasStyle(preferences: AppearancePreferences): CanvasStyleSelection {
  return preferences.appAppearanceMode === "zima" ? preferences.perMode.zima ?? DEFAULT_ZIMA_CANVAS_STYLE : preferences.perMode.classic;
}

export function readAppearancePreferences(storage: AppearanceStorage | null = getBrowserStorage()): AppearancePreferences {
  const current = readJson(storage, APPEARANCE_PREFERENCES_STORAGE_KEY);
  if (isValidPreferences(current)) return clonePreferences(current);

  // The public v2 format stored just one style. Keep it for Classic and
  // leave the original key intact for users returning to an older checkout.
  const previous = readJson(storage, PREVIOUS_APPEARANCE_KEY);
  const classic = isValidSelection(previous) && "version" in previous && previous.version === 2
    ? cloneSelection(previous) : { ...DEFAULT_CLASSIC_CANVAS_STYLE };
  return { version: 3, appAppearanceMode: "classic", perMode: { classic } };
}

export function writeAppearancePreferences(preferences: AppearancePreferences, storage: AppearanceStorage | null = getBrowserStorage()): void {
  try {
    storage?.setItem(APPEARANCE_PREFERENCES_STORAGE_KEY, JSON.stringify(preferences));
  } catch {
    // Browser-local appearance preferences are optional and must not block atlas editing.
  }
}

export function transitionAppearanceMode(preferences: AppearancePreferences, nextMode: AppAppearanceMode): AppearancePreferences {
  if (preferences.appAppearanceMode === nextMode) return preferences;
  return {
    ...preferences,
    appAppearanceMode: nextMode,
    perMode: {
      ...preferences.perMode,
      ...(nextMode === "zima" && !preferences.perMode.zima ? { zima: { ...DEFAULT_ZIMA_CANVAS_STYLE } } : {})
    }
  };
}

export function canvasStyleChanged(active: CanvasStyleSelection, draft: CanvasStyleSelection): boolean {
  return active.canvasThemeId !== draft.canvasThemeId || active.canvasBackgroundId !== draft.canvasBackgroundId;
}

function cloneSelection({ canvasThemeId, canvasBackgroundId }: CanvasStyleSelection): CanvasStyleSelection {
  return { canvasThemeId, canvasBackgroundId };
}

export function applyCanvasStyleSelection(preferences: AppearancePreferences, selection: CanvasStyleSelection): AppearancePreferences {
  if (!isValidSelection(selection)) return preferences;
  const mode = preferences.appAppearanceMode;
  return {
    ...preferences,
    perMode: {
      ...preferences.perMode,
      [mode]: cloneSelection(selection)
    }
  };
}

function isValidPreferences(value: unknown): value is AppearancePreferences {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<AppearancePreferences>;
  if (candidate.version !== 3 || (candidate.appAppearanceMode !== "classic" && candidate.appAppearanceMode !== "zima")) return false;
  if (!candidate.perMode || !isValidSelection(candidate.perMode.classic)) return false;
  if (candidate.perMode.zima !== undefined && !isValidSelection(candidate.perMode.zima)) return false;
  return candidate.appAppearanceMode !== "zima" || candidate.perMode.zima !== undefined;
}

function isValidSelection(value: unknown): value is CanvasStyleSelection {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<CanvasStyleSelection>;
  return isCanvasThemeId(candidate.canvasThemeId) && isCanvasBackgroundId(candidate.canvasBackgroundId);
}

function clonePreferences(preferences: AppearancePreferences): AppearancePreferences {
  return {
    version: 3,
    appAppearanceMode: preferences.appAppearanceMode,
    perMode: {
      classic: cloneSelection(preferences.perMode.classic),
      ...(preferences.perMode.zima ? { zima: cloneSelection(preferences.perMode.zima) } : {})
    }
  };
}

function readJson(storage: AppearanceStorage | null, key: string): unknown {
  try {
    return JSON.parse(storage?.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

function getBrowserStorage(): AppearanceStorage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
