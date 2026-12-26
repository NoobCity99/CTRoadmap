import type { AppAppearanceMode, CanvasStyleSelection } from "../../appearance";
import type { AppVersion, Atlas, DebugEvent, View } from "../../types/atlas";

export interface SettingsPanelProps {
  atlas: Atlas;
  activeView: View | null;
  appVersion: AppVersion | null;
  backendHealth: string;
  debugEvents: DebugEvent[];
  disableInfinitePaletteScroll: boolean;
  isMiniMapHidden: boolean;
  isCanvasDataBadgesHidden: boolean;
  isConnectorLabelsHidden: boolean;
  isPlanningModeHidden: boolean;
  planningActive: boolean;
  appAppearanceMode: AppAppearanceMode;
  canvasStyle: CanvasStyleSelection;
  onAppAppearanceModeChange: (mode: AppAppearanceMode) => void;
  onClearDebugLog: () => void;
  onClose: () => void;
  onDisableInfinitePaletteScrollChange: (disabled: boolean) => void;
  onMiniMapHiddenChange: (hidden: boolean) => void;
  onCanvasDataBadgesHiddenChange: (hidden: boolean) => void;
  onConnectorLabelsHiddenChange: (hidden: boolean) => void;
  onPlanningModeHiddenChange: (hidden: boolean) => void;
  onExportDebugLog: () => void;
  onCanvasStyleApply: (selection: CanvasStyleSelection) => void;
}
