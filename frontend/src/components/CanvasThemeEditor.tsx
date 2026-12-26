import { useEffect, useState } from "react";
import {
  CANVAS_BACKGROUNDS,
  CANVAS_THEMES,
  canvasStyleChanged,
  getCanvasBackground,
  getCanvasTheme,
  type AppAppearanceMode,
  type CanvasBackgroundId,
  type CanvasStyleSelection,
  type CanvasThemeId,
} from "../appearance";
import { CanvasStylePreview } from "./CanvasStylePreview";

interface CanvasThemeEditorProps {
  activeStyle: CanvasStyleSelection;
  appAppearanceMode: AppAppearanceMode;
  onApply: (selection: CanvasStyleSelection) => void;
}

export function CanvasThemeEditor({ activeStyle, appAppearanceMode, onApply }: CanvasThemeEditorProps) {
  const [draft, setDraft] = useState<CanvasStyleSelection>(activeStyle);

  useEffect(() => {
    setDraft(activeStyle);
  }, [activeStyle, appAppearanceMode]);

  const changed = canvasStyleChanged(activeStyle, draft);
  const { description } = getCanvasTheme(draft.canvasThemeId);
  const activeTheme = getCanvasTheme(activeStyle.canvasThemeId);
  const activeBackground = getCanvasBackground(activeStyle.canvasBackgroundId);

  return (
    <div className="settings-section canvas-theme-editor">
      <div className="canvas-theme-editor__summary">
        <div>
          <div className="settings-section__title">Customize Canvas</div>
          <span>{activeTheme.label} · {activeBackground.label}</span>
        </div>
      </div>
      <div className="canvas-theme-editor__content">
        <CanvasStylePreview selection={draft} />
        <label className="settings-select-field" htmlFor="canvas-theme-select">
          <span>Canvas Theme</span>
          <select
            id="canvas-theme-select"
            value={draft.canvasThemeId}
            onChange={(event) => {
              const canvasThemeId = event.currentTarget.value as CanvasThemeId;
              setDraft((current) => ({ ...current, canvasThemeId }));
            }}
          >
            {CANVAS_THEMES.map((theme) => <option key={theme.id} value={theme.id}>{theme.label}</option>)}
          </select>
        </label>
        <div className="settings-note">{description}</div>
        <label className="settings-select-field" htmlFor="canvas-background-select">
          <span>Canvas Background</span>
          <select
            id="canvas-background-select"
            value={draft.canvasBackgroundId}
            onChange={(event) => {
              const canvasBackgroundId = event.currentTarget.value as CanvasBackgroundId;
              setDraft((current) => ({ ...current, canvasBackgroundId }));
            }}
          >
            {CANVAS_BACKGROUNDS.map((background) => <option key={background.id} value={background.id}>{background.label}</option>)}
          </select>
        </label>
        <div className="settings-note">{getCanvasBackground(draft.canvasBackgroundId).description}</div>
        <div className={changed ? "canvas-theme-editor__status canvas-theme-editor__status--changed" : "canvas-theme-editor__status"} aria-live="polite">
          {changed ? "Unapplied changes" : "Preview matches the active Canvas Style"}
        </div>
        <div className="canvas-theme-editor__actions">
          <button className="toolbar-button" type="button" onClick={() => setDraft(activeStyle)}>Cancel</button>
          <button className="toolbar-button canvas-theme-editor__apply" type="button" disabled={!changed} onClick={() => onApply(draft)}>
            Apply Canvas Style
          </button>
        </div>
      </div>
    </div>
  );
}
