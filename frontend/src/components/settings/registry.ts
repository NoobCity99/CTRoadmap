import type { ComponentType } from "react";
import { AppearanceThemesSettings } from "./sections/AppearanceThemesSettings";
import { PreferencesSettings } from "./sections/PreferencesSettings";
import { DebugLogSettings } from "./sections/DebugLogSettings";
import type { SettingsPanelProps } from "./types";

export interface SettingsSection {
  id: string;
  label: string;
  component: ComponentType<SettingsPanelProps>;
}

// Add a stable ID and section component here. Order, tabs, panels and keyboard
// navigation all follow this list; external links belong in SettingsNav instead.
export const SETTINGS_SECTIONS = [
  { id: "appearance-themes", label: "APPEARANCE/THEMES", component: AppearanceThemesSettings },
  { id: "preferences", label: "PREFERENCES", component: PreferencesSettings },
  { id: "debug-log", label: "DEBUG LOG", component: DebugLogSettings },
] as const satisfies readonly SettingsSection[];
