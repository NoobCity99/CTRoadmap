import { CanvasThemeEditor } from "../../CanvasThemeEditor";
import type { SettingsPanelProps } from "../types";

type Props = Pick<SettingsPanelProps, "appAppearanceMode" | "canvasStyle" | "onAppAppearanceModeChange" | "onCanvasStyleApply">;

export function AppearanceThemesSettings({ appAppearanceMode, canvasStyle, onAppAppearanceModeChange, onCanvasStyleApply }: Props) {
  return <>
        <div className="settings-section app-appearance-settings">
          <div className="app-appearance-options" role="group" aria-label="App Appearance Mode">
            <button
              type="button"
              className={appAppearanceMode === "classic" ? "app-appearance-option app-appearance-option--active" : "app-appearance-option"}
              aria-pressed={appAppearanceMode === "classic"}
              onClick={() => onAppAppearanceModeChange("classic")}
            >
              Classic Mode
            </button>
            <button
              type="button"
              className={appAppearanceMode === "zima" ? "app-appearance-option app-appearance-option--active" : "app-appearance-option"}
              aria-pressed={appAppearanceMode === "zima"}
              onClick={() => onAppAppearanceModeChange("zima")}
            >
              ZIMA Mode
            </button>
          </div>
        </div>

        <CanvasThemeEditor activeStyle={canvasStyle} appAppearanceMode={appAppearanceMode} onApply={onCanvasStyleApply} />

  </>;
}
