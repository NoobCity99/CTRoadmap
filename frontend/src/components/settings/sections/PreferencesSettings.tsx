import { useId } from "react";
import type { SettingsPanelProps } from "../types";

export function PreferencesSettings({
  disableInfinitePaletteScroll, isMiniMapHidden, isCanvasDataBadgesHidden,
  isConnectorLabelsHidden, isPlanningModeHidden, planningActive, onDisableInfinitePaletteScrollChange,
  onMiniMapHiddenChange, onCanvasDataBadgesHiddenChange,
  onConnectorLabelsHiddenChange, onPlanningModeHiddenChange
}: SettingsPanelProps) {
  const planningHint = useId();
  return <>
    <div className="settings-section settings-section--compact settings-palette-scroll">
      <div className="settings-section__title">Canvas / Diagrams</div>
      <label className="settings-toggle settings-toggle--compact">
        <input
          type="checkbox"
          checked={disableInfinitePaletteScroll}
          onChange={(event) => onDisableInfinitePaletteScrollChange(event.currentTarget.checked)}
        />
        Deactivate Infinite Scroll for Tile Palette
      </label>
      <label className="settings-toggle settings-toggle--compact">
        <input
          type="checkbox"
          checked={isMiniMapHidden}
          onChange={(event) => onMiniMapHiddenChange(event.currentTarget.checked)}
        />
        Hide Mini Map on Main Canvas
      </label>
      <label className="settings-toggle settings-toggle--compact">
        <input
          type="checkbox"
          checked={isCanvasDataBadgesHidden}
          onChange={(event) => onCanvasDataBadgesHiddenChange(event.currentTarget.checked)}
        />
        Hide Canvas Data Badges
      </label>
      <label className="settings-toggle settings-toggle--compact">
        <input
          type="checkbox"
          checked={isConnectorLabelsHidden}
          onChange={(event) => onConnectorLabelsHiddenChange(event.currentTarget.checked)}
        />
        Hide Connector line labels
      </label>
      <label className="settings-toggle settings-toggle--compact">
        <input
          type="checkbox"
          checked={isPlanningModeHidden}
          disabled={planningActive}
          aria-describedby={planningActive ? planningHint : undefined}
          onChange={(event) => onPlanningModeHiddenChange(event.currentTarget.checked)}
        />
        Hide Planning Mode
      </label>
      {planningActive && <small id={planningHint}>Switch to Live View to hide Planning Mode.</small>}
    </div>
  </>;
}
