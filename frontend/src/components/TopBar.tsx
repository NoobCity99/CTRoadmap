import { AlertTriangle, Check, Clock3, Download, Flame, Loader2, MonitorX, Plus, Save, Settings, Upload } from "lucide-react";
import { useId, useState, type RefObject } from "react";
import type { AppMode, ExportFormat } from "../types/atlas";
import { ExportMenu } from "./ExportMenu";
import { SearchBox } from "./SearchBox";
import { SplitSourceNotice } from "./SplitSourceNotice";
import type { AppAppearanceMode } from "../appearance";
import { useToolbarMenuPosition } from "./useToolbarMenuPosition";

interface TopBarProps {
  appAppearanceMode: AppAppearanceMode;
  isPlanningModeHidden: boolean;
  appMode: AppMode;
  exportMenuOpen: boolean;
  exportMenuRef: RefObject<HTMLDivElement>;
  fileInputRef: RefObject<HTMLInputElement>;
  isExporting: ExportFormat | null;
  resetMenuOpen: boolean;
  resetMenuRef: RefObject<HTMLDivElement>;
  saveState: "saved" | "dirty" | "saving" | "error";
  saveStatusText: string;
  searchInputRef: RefObject<HTMLInputElement>;
  settingsButtonRef: RefObject<HTMLButtonElement>;
  searchTerm: string;
  settingsOpen: boolean;
  onExportMenuToggle: () => void;
  onFileSelected: (file: File) => void;
  onLoadDemo: () => void;
  onDownloadAtlasJson: () => void;
  onResetMenuToggle: () => void;
  onSave: () => void;
  onSearchChange: (value: string) => void;
  onToggleAppMode: () => void;
  onToggleSettings: () => void;
  onToolbarExport: (format: ExportFormat) => void;
  onWipeCanvas: () => void;
}

function Brand({ appAppearanceMode }: Pick<TopBarProps, "appAppearanceMode">) {
  const [swapped, setSwapped] = useState(false);
  const description = "CTRoadmap Homelab Diagram and Documentation";
  const logo = (
    <span className="brand-text-logo" aria-hidden="true">
      <span className="brand-text-logo__title">
        <span className="brand-text-logo__ctr">CT</span>
        <span className="brand-text-logo__roadmap">Roadmap</span>
      </span>
      <span className="brand-text-logo__subtitle">Homelab Diagram &amp; Documentation</span>
    </span>
  );

  if (appAppearanceMode === "classic") {
    return (
      <button type="button" className="brand" aria-label="Swap CTRoadmap logo colors"
        aria-pressed={swapped} onClick={() => setSwapped(value => !value)}>
        {logo}
      </button>
    );
  }
  return <div className="brand" role="img" aria-label={description}>{logo}</div>;
}

function SaveControl({ saveState, saveStatusText, onSave }: Pick<TopBarProps,
  "saveState" | "saveStatusText" | "onSave">) {
  const statusId = useId();
  const saving = saveState === "saving";
  const label = "Save";
  const BadgeIcon = { saved: Check, dirty: Clock3, saving: Loader2, error: AlertTriangle }[saveState];
  const statusProps = {
    id: statusId,
    className: `save-status save-status--icon save-status--${saveState}`,
    "aria-label": saveStatusText
  };
  return (
    <div className="topbar__save">
      <button type="button" className="toolbar-button toolbar-button--icon-only" onClick={onSave} disabled={saving}
        aria-label={label} aria-describedby={statusId}>
        <Save size={18} />
      </button>
      <span {...statusProps} role="img">
        <BadgeIcon className={saving ? "spin" : undefined} size={14} />
      </span>
    </div>
  );
}

export function TopBar({
  appAppearanceMode,
  isPlanningModeHidden,
  appMode,
  exportMenuOpen,
  exportMenuRef,
  fileInputRef,
  isExporting,
  resetMenuOpen,
  resetMenuRef,
  saveState,
  saveStatusText,
  searchInputRef,
  settingsButtonRef,
  searchTerm,
  settingsOpen,
  onExportMenuToggle,
  onFileSelected,
  onLoadDemo,
  onDownloadAtlasJson,
  onResetMenuToggle,
  onSave,
  onSearchChange,
  onToggleAppMode,
  onToggleSettings,
  onToolbarExport,
  onWipeCanvas
}: TopBarProps) {
  const resetPosition = useToolbarMenuPosition();

  return (
    <header className="topbar">
      <div className="topbar__main">
        <Brand appAppearanceMode={appAppearanceMode} />
        <div className="topbar__actions">
          <SaveControl saveState={saveState} saveStatusText={saveStatusText} onSave={onSave} />
          <button className="toolbar-button" onClick={() => fileInputRef.current?.click()} title="Import Atlas"><Upload size={18} /> Import Atlas</button>
          <input ref={fileInputRef} className="hidden-input" type="file" accept="application/json,.json" onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            if (file) onFileSelected(file);
          }} />
          <button className="toolbar-button" onClick={onDownloadAtlasJson} title="Download Atlas"><Download size={18} /> Download Atlas</button>
          <div className="toolbar-menu" ref={resetMenuRef}>
            <button ref={resetPosition.refs.setReference} className="toolbar-button" type="button" aria-haspopup="menu" aria-expanded={resetMenuOpen} onClick={onResetMenuToggle} title="Reset"><MonitorX size={18} /> Reset</button>
            {resetMenuOpen ? (
              <div ref={resetPosition.refs.setFloating} style={resetPosition.floatingStyles} className="toolbar-popover" role="menu" aria-label="Reset">
                <button type="button" role="menuitem" onClick={onLoadDemo}><Upload size={16} /> Load Demo</button>
                <button type="button" role="menuitem" className="toolbar-popover__danger" onClick={onWipeCanvas}><Flame size={16} /> Wipe Canvas</button>
              </div>
            ) : null}
          </div>
          <ExportMenu exportMenuOpen={exportMenuOpen} exportMenuRef={exportMenuRef} isExporting={isExporting} onExport={onToolbarExport} onToggle={onExportMenuToggle} />
          {!isPlanningModeHidden && <button aria-pressed={appMode === "planning"} className={appMode === "planning" ? "toolbar-button toolbar-button--planning toolbar-button--active" : "toolbar-button toolbar-button--planning"} onClick={onToggleAppMode} title="Planning Mode">
            <Plus size={18} /> Planning Mode
          </button>}
        </div>
      </div>
      <div className="topbar__right">
        <SearchBox inputRef={searchInputRef} searchTerm={searchTerm} onSearchChange={onSearchChange} />
        <button ref={settingsButtonRef} className="icon-button" onClick={onToggleSettings} title={settingsOpen ? "Close settings" : "Settings"} aria-label={settingsOpen ? "Close settings" : "Settings"} aria-expanded={settingsOpen}>
          <Settings size={19} />
        </button>
        <SplitSourceNotice returnFocusRef={settingsButtonRef} />
      </div>
    </header>
  );
}
