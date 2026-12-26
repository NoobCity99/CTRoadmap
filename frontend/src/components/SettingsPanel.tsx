import { SettingsModal } from "./settings/SettingsModal";
import { SETTINGS_SECTIONS } from "./settings/registry";
import type { SettingsPanelProps } from "./settings/types";

// Retain the App-facing contract; section components own presentation-only state.
export function SettingsPanel(props: SettingsPanelProps) {
  return <SettingsModal sections={SETTINGS_SECTIONS} settings={props} onClose={props.onClose} />;
}
